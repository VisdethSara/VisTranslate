# VisTranslate

[![Latest Release](https://img.shields.io/github/v/release/VisdethSara/VisTranslate)](https://github.com/VisdethSara/VisTranslate/releases/latest)
[![License](https://img.shields.io/github/license/VisdethSara/VisTranslate)](LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/VisdethSara/VisTranslate)](https://github.com/VisdethSara/VisTranslate/commits/main)

A self-hosted AI-powered translation and chat web application focused on privacy, local inference, and independence from commercial translation services.

Built with Python, FastAPI, HTML, CSS, and JavaScript, using Ollama for model inference and fastText for language identification.

**Development status:** Early development.

[Releases](https://github.com/VisdethSara/VisTranslate/releases) · [Report an Issue](https://github.com/VisdethSara/VisTranslate/issues)

## Features

### Translation

- **AI-powered translation** — translation through locally hosted language models using Ollama.
- **Automatic language detection** — source language identification using fastText.
- **Multilingual support** — configurable source and target languages.

### Chat

- **AI chat interface** — interact with language models through a browser-based interface.

### Self-hosting

- **Local inference** — supports locally hosted Ollama instances.
- **Lightweight frontend** — built using HTML, CSS, and JavaScript.
- **REST API** — Python backend built using FastAPI.

## Screenshots

<!-- Add screenshots of the translation and chat interfaces here. -->

## Architecture

```mermaid
flowchart TD
    A[Web Interface] <-->|HTTP / JSON| B[FastAPI Backend]
    B <-->|Language Identification| C[fastText]
    B <-->|Inference API| D[Ollama]
    D <--> E[Language Model]
```

- **Frontend:** HTML, CSS, and JavaScript
- **Backend:** Python and FastAPI
- **Language identification:** fastText
- **Model inference:** Ollama

## Installation

### Requirements

- Python
- An accessible Ollama instance
- A compatible language model
- fastText language identification model

### Setup

Clone the repository:

```bash
git clone https://github.com/VisdethSara/VisTranslate.git
cd VisTranslate
```

Install the backend dependencies:

```bash
python -m pip install -r requirements.txt
```

Download `lid.176.bin` from the [fastText language identification documentation](https://fasttext.cc/docs/en/language-identification.html) and place it in `backend/models/`.

### Configuration

<!-- Document Ollama endpoint, model selection, and backend configuration. -->

### Running

<!-- Document verified frontend and backend startup commands. -->

## Updating

Review the [release notes](https://github.com/VisdethSara/VisTranslate/releases) before updating.

For source installations tracking the main branch:

```bash
git pull --ff-only
python -m pip install -r requirements.txt
```

Restart the application after updating. Follow any additional migration instructions provided in the release notes.

## Development

## Project Structure

| Path | Description |
|---|---|
| `backend/` | Python backend and inference services |
| `backend/models/` | Local language identification models |
| `backend/main.py` | FastAPI application |
| `backend/TestAPI.py` | API testing utility |
| `backend/translate_languages.json` | Supported language definitions |
| `frontend/` | Web interface |
| `frontend/assets/` | Static frontend assets |
| `frontend/css/` | Interface styling |
| `frontend/js/api.js` | Shared API communication |
| `frontend/js/chat.js` | Chat interface logic |
| `frontend/js/translate.js` | Translation interface logic |
| `frontend/js/script.js` | Legacy JavaScript implementation |
| `requirements.txt` | Python dependencies |
| `LICENSE` | Application license |
| `THIRD_PARTY_NOTICES.md` | Third-party licensing information |

### Testing

<!-- Document available tests and execution commands. -->

## Roadmap

- [ ] Simplified application configuration
- [ ] Automated model downloads
- [ ] Docker deployment
- [ ] Expanded model compatibility
- [ ] Automated testing

## Security

VisTranslate is designed for self-hosted inference. Privacy and security depend on the selected inference endpoint and deployment configuration.

## Contributing

Bug reports, feature requests, and pull requests are welcome.

## Credits

- [Ollama](https://github.com/ollama/ollama) — language model inference
- [fastText](https://github.com/facebookresearch/fastText) — language identification
- [FastAPI](https://github.com/fastapi/fastapi) — backend API framework
- [Index-Translate](https://huggingface.co/IndexTeam) — translation model

## License

VisTranslate is licensed under the GNU Affero General Public
License v3.0 (AGPL-3.0-only).

See [LICENSE](LICENSE) for details and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
for third-party licensing information.
