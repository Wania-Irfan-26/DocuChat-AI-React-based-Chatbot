# DocuChat

An AI-powered document assistant. Upload a PDF, TXT, or DOCX file and chat with it using natural language. Answers are grounded in your document's content via retrieval-augmented generation (RAG).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Backend | FastAPI, Uvicorn |
| LLM | GPT-4o-mini (OpenAI) |
| Embeddings | HuggingFace `all-MiniLM-L6-v2` |
| Vector Store | ChromaDB |
| RAG Framework | LangChain |

---

## Project Structure

```
├── api.py                  # FastAPI backend
├── main.py                 # Standalone CLI version
├── requirements.txt        # Python dependencies
├── .env                    # Environment variables (not committed)
├── uploads/                # Uploaded files (auto-created)
└── frontend/               # React frontend
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── ChatView.jsx
    │   │   ├── UploadView.jsx
    │   │   └── ProcessingView.jsx
    │   ├── services/
    │   │   └── ai.js       # API calls to backend
    │   └── context/
    │       └── AppContext.jsx
    └── package.json
```

---

## Setup

### 1. Clone the repo

```bash
git clone <repo-url>
cd <repo-folder>
```

### 2. Backend

Create a virtual environment and install dependencies:

```bash
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
```

Create a `.env` file in the root:

```
OPENAI_API_KEY=your_openai_api_key_here
```

Start the API server:

```bash
uvicorn api:app --reload
```

The backend runs at `http://127.0.0.1:8000`. Visit `/docs` for the interactive Swagger UI.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` (or the port shown in your terminal).

---

## Usage

1. Open the frontend in your browser
2. Upload a PDF, TXT, or DOCX file
3. Click **Process Documents**
4. Ask any question about the document in the chat

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/upload` | Upload a document file |
| `POST` | `/ask` | Ask a question about the uploaded document |
| `POST` | `/reset` | Clear the current session |

---

## Environment Variables

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | Your OpenAI API key |

---

## Features

- Upload PDF, TXT, and DOCX files
- RAG-based question answering grounded in document content
- Dark mode support
- Archive and restore chat sessions
- Notification and profile dropdowns
- Settings panel with theme toggle
- Support / FAQ section
