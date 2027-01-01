const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');
const clearChat = document.getElementById('clearChat');
const chatTitle = document.getElementById('chatTitle');

const backendAPI = "/api";

let history = [];

function appendMessage(role, content) {
    const empty = chatMessages.querySelector('.chat-empty');
    if (empty) empty.remove();

    const message = document.createElement('div');
    message.className = `chat-message ${role}`;
    message.textContent = content;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return message;
}

async function sendMessage(event) {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return;

    appendMessage('user', message);
    history.push({ role: 'user', content: message });
    chatInput.value = '';
    chatInput.style.height = '48px';
    chatSend.disabled = true;

    const loading = appendMessage('assistant', 'Thinking...');

    try {
        const response = await fetch(`${backendAPI}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message,
                history: history.slice(0, -1),
            }),
        });

        if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            throw new Error(result.detail || `HTTP Error: ${response.status}`);
        }

        const result = await response.json();
        const reply = result.response || '';
        loading.textContent = reply;
        history.push({ role: 'assistant', content: reply });
        if (chatTitle) {
            chatTitle.textContent = `${result.model || 'Unknown model'} · ${result.provider || 'Ollama'}`;
        }
    } catch (error) {
        loading.className = 'chat-message error';
        loading.textContent = error.message;
    } finally {
        chatSend.disabled = false;
        chatInput.focus();
    }
}

chatForm.addEventListener('submit', sendMessage);
chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        chatForm.requestSubmit();
    }
});
chatInput.addEventListener('input', () => {
    chatInput.style.height = '48px';
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 140)}px`;
});
clearChat.addEventListener('click', () => {
    history = [];
    chatMessages.replaceChildren();
    const empty = document.createElement('div');
    empty.className = 'chat-empty';
    empty.innerHTML = '<p>Ask a question or start a conversation.</p>';
    chatMessages.appendChild(empty);
    chatInput.focus();
});
