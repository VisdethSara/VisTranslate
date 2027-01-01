
const fromSelect = document.getElementById('from_lang');
const toSelect = document.getElementById('to_lang');

async function loadLanguages() {
    try {
        const response = await fetch('./backend/translate_languages.json');

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const languages = data.languages.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        for (const language of languages) {
            const fromOption = document.createElement('option');
            fromOption.value = language.name;
            fromOption.textContent = language.name;

            const toOption = fromOption.cloneNode(true);

            fromSelect.appendChild(fromOption);
            toSelect.appendChild(toOption);
        }

        // Default languages
        fromSelect.value = "Chinese";
        toSelect.value = "English";

    } catch (error) {
        console.error("Failed to load languages:", error);
    }
}

loadLanguages();

async function postData(from_language, to_language, message_to_translate) {
    const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    const url = isLocal
        ? 'http://localhost:8000/api/translate'
        : 'https://coder.visdethsara.ca/proxy/8000/api/translate';

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from_lang: from_language,
                to_lang: to_language,
                message: message_to_translate
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        return result.response;

    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}


const form = document.getElementById('textTranslation');
const translationField = document.getElementById('translation');
const messageField = document.getElementById('message');

let debounceTimer;
let latestRequest = 0;

async function translate() {
    clearTimeout(debounceTimer);

    if (!form.checkValidity()) return;

    const formData = new FormData(form);

    const from_language = formData.get('from_lang');
    const to_language = formData.get('to_lang');
    const message_to_translate = formData.get('message');

    if (!message_to_translate.trim()) {
        translationField.value = '';
        return;
    }

    const requestId = ++latestRequest;
    translationField.value = 'Translating...';

    try {
        const translation = await postData(
            from_language,
            to_language,
            message_to_translate
        );

        if (requestId === latestRequest) {
            translationField.value = translation;
        }
    } catch (error) {
        if (requestId === latestRequest) {
            translationField.value =
                'Translation failed: ' + error.message;
        }
    }
}

function scheduleTranslation() {
    clearTimeout(debounceTimer);

    // Invalidate older requests immediately
    latestRequest++;

    if (!messageField.value.trim()) {
        translationField.value = '';
        return;
    }

    translationField.value = 'Waiting to translate...';

    debounceTimer = setTimeout(translate, 1500);
}

// Translate automatically after typing stops.
messageField.addEventListener('input', scheduleTranslation);

// Translate when languages change.
fromSelect.addEventListener('change', scheduleTranslation);
toSelect.addEventListener('change', scheduleTranslation);

// Keep manual submit functionality.
form.addEventListener('submit', function(event) {
    event.preventDefault();
    latestRequest++;
    translate();
});
