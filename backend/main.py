import json
import os
from pathlib import Path
from typing import List

import fasttext
import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

OLLAMA_URL = os.getenv(
    "OLLAMA_URL", "http://localhost:11434"
).rstrip("/")

TRANSLATE_MODEL = os.getenv(
    "TRANSLATE_MODEL",
    "hf.co/IndexTeam/Index-Translate-9B-GGUF:Q4_K_M"
)

CHAT_MODEL = os.getenv(
    "CHAT_MODEL", "qwen3.6:35b"
)

MODEL_PATH = Path(__file__).resolve().parent / "models" / "lid.176.bin"
model = fasttext.load_model(str(MODEL_PATH))

class DetectionRequest(BaseModel):
    text: str


class TranslationRequest(BaseModel):
    from_lang: str
    to_lang: str
    message: str


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []


def generate(prompt: str) -> str:
    try:
        response = requests.post(
            f"{OLLAMA_URL}/api/generate",
            json={
                "model": TRANSLATE_MODEL,
                "prompt": prompt,
                "think": False,
                "stream": False,
                "options": {"temperature": 0},
            },
            timeout=120,
        )
        response.raise_for_status()
        return response.json()["response"].strip()
    except (requests.RequestException, KeyError, ValueError) as error:
        raise HTTPException(
            status_code=502,
            detail=f"Translation model is unavailable: {error}",
        ) from error

@app.post("/api/detect-language")
def detect_language(request: DetectionRequest):
    text = " ".join(request.text.split())

    if not text:
        return {"language": None, "confidence": 0}

    labels, scores = model.predict(text, k=3)

    return {
        "language": labels[0].replace("__label__", ""),
        "confidence": float(scores[0]),
        "candidates": [
            {
                "language": label.replace("__label__", ""),
                "confidence": float(score)
            }
            for label, score in zip(labels, scores)
        ]
    }

@app.get("/api/get-languages")
def get_languages():
    file_path = Path(__file__).resolve().parent / "translate_languages.json"

    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


@app.post("/api/translate")
def translate_text(request: TranslationRequest):
    if not request.message.strip():
        return {"response": ""}

    prompt = (
        f"Translate from {request.from_lang} to {request.to_lang}. "
        f"Output only the translation: {request.message}"
    )
    return {"response": generate(prompt)}


@app.post("/api/chat")
def chat(request: ChatRequest):
    if not request.message.strip():
        return {"response": ""}

    messages = [
        {
            "role": "system",
            "content": (
                "You are the Qwen 3.6 35B AI assistant served locally through "
                "Ollama. Do not claim to be ChatGPT or developed by OpenAI. "
                "If asked about your identity or model, state these facts "
                "accurately. Be helpful and concise."
            ),
        }
    ]
    for item in request.history[-10:]:
        if item.role in ("user", "assistant") and item.content.strip():
            messages.append({
                "role": item.role,
                "content": item.content.strip(),
            })
    messages.append({"role": "user", "content": request.message.strip()})

    try:
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={
                "model": CHAT_MODEL,
                "messages": messages,
                "think": False,
                "stream": False,
                "options": {"temperature": 0.7},
            },
            timeout=120,
        )
        response.raise_for_status()
        return {
            "response": response.json()["message"]["content"].strip(),
            "model": CHAT_MODEL,
            "provider": "Ollama",
        }
    except (requests.RequestException, KeyError, ValueError) as error:
        raise HTTPException(
            status_code=502,
            detail=f"Chat model is unavailable: {error}",
        ) from error
