const toSelect = document.getElementById('to_lang');
const fromSelect = document.getElementById('from_lang');

const textForm = document.getElementById('textTranslation');
const translateText = document.getElementById('translateText');
const translationField = document.getElementById('translation');
const messageField = document.getElementById('message');

const backendAPI = "https://coder.visdethsara.ca/proxy/8000/api"

async function loadLanguages() {
    try {
        const response = await fetch(`${backendAPI}/get-languages`);

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const data = await response.json();

        const languages = data.languages.sort((a, b) => a.name.localeCompare(b.name));
        
        for (const language of languages) {
            const fromOption = document.createElement('option');
            fromOption.value = language.name;6
            fromOption.textContent = language.name;

            const toOption = fromOption.cloneNode(true);

            toSelect.appendChild(toOption);
            fromSelect.appendChild(fromOption);
        }
    } catch (error) {
        console.error("Failed to load languages:", error);
    }
}

loadLanguages();

async function apiCallPostJson(url, payload) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            }, body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const result = await response.json();
        
        return result;
    } catch (error) {
        console.error("API Call Failed (JSON POST):", error);
        throw error;
    }
}

async function detectLanguage(text) {
    const url = `${backendURL}/api/detect-language`

    const response = await apiCallPostJson(url, { "text": text });

    return response;
} 

// let test1 = await apiCallPostJson("https://llama.visdethsara.ca/api/generate",
//     {
//         "model": "hf.co/IndexTeam/Index-Translate-9B-GGUF:Q4_K_M",
//         "prompt": `Translate from Russian to English. Output only the translation: Стоит ли всё это того?...`,
//         "think": false,
//         "stream": false,
//         "options": {
//             "temperature": 0
//         }
//     });

// let test2 = await apiCallPostJson("https://llama.visdethsara.ca/api/generate",
//     {
//         "model": "hf.co/IndexTeam/Index-Translate-9B-GGUF:Q4_K_M",
//         "prompt": `Translate the following multilingual text into natural English. Use the surrounding context to resolve ambiguity. Preserve slang, emotional intent, names, and code-switching meaning. Do not add information not supported by the text. Output only the translation.

// 昨日Discordで話したけど、那个朋友还没回复.`,
//         "think": false,
//         "stream": false,
//         "options": {
//             "temperature": 0
//         }
//     });

// let test3 = await apiCallPostJson("https://llama.visdethsara.ca/api/generate",
//     {
//         "model": "hf.co/IndexTeam/Index-Translate-9B-GGUF:Q4_K_M",
//         "prompt": `Translate the following multilingual text into English as literally as possible while remaining grammatical. Preserve ambiguity rather than guessing. Output only the translation.

// 昨日Discordで話したけど、那个朋友还没回复。`,
//         "think": false,
//         "stream": false,
//         "options": {
//             "temperature": 0
//         }
//     });

// let test4 = await apiCallPostJson("https://llama.visdethsara.ca/api/generate",
//     {
//         "model": "hf.co/IndexTeam/Index-Translate-9B-GGUF:Q4_K_M",
//         "prompt": `Translate the following multilingual text into natural English. Preserve the meaning, tone, names, and relationships between sentences. Output only the translation.

// 昨日Discordで話したけど、那个朋友还没回复.`,
//         "think": false,
//         "stream": false,
//         "options": {
//             "temperature": 0
//         }
//     });

// let data = await detectLanguage("Стоит ли всё это того?... 私はばか");
// console.log(`Language: ${data.language}`);
// console.log(`Confidence: ${data.confidence}`);
// for (const candidate of data.candidates) {
//     console.log(candidate)
// }
// console.debug(test1["response"]);
// console.debug(test2["response"]);
// console.debug(test3["response"]);
// console.debug(test4["response"]);