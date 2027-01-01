import requests

url = "http://api.llama.visdethsara.ca/api/generate"

to_language = "English"
from_language = "Chinese"
message_to_translate = "我想继续跟你联系。"

translate = {
  "model": "hf.co/IndexTeam/Index-Translate-9B-GGUF:Q4_K_M",
  "prompt": f"Translate from {from_language} to {to_language}. Output only the translation: {message_to_translate}",
  "think": False,
  "stream": False,
  "options": {
    "temperature": 0
  }
}

response = requests.post(
    url,
    json=translate,
    timeout=120
)

response.raise_for_status()

result = response.json()

print(result["response"])