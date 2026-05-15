# DocuChat

An AI-powered document assistant built with React and FastAPI. Upload a PDF, TXT, or DOCX file and have a natural conversation about its contents using retrieval-augmented generation (RAG).

---

## Live Demo

Frontend: https://docu-chat-ai-react-based-chatbot.vercel.app

Backend API: https://docuchat-ai-react-based-chatbot.onrender.com/docs

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Backend | FastAPI, Uvicorn |
| LLM | GPT-4o-mini (OpenAI) |
| Embeddings | OpenAI Embeddings |
| Vector Store | ChromaDB |
| RAG Framework | LangChain |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

---

## Features

- Upload PDF, TXT, and DOCX files
- RAG-based question answering grounded in document content
- Dark mode support
- Archive and restore chat sessions
- Notification and profile dropdowns
- Settings panel with theme toggle
- Support and FAQ section
- Fully responsive layout

---

## Project Structure

```
├── Backend/
│   ├── api.py               # FastAPI application
│   ├── main.py              # Standalone CLI version
│   ├── requirements.txt     # Python dependencies
│   ├── Procfile             # Render start command
│   ├── .python-version      # Python version pin
│   ├── .env                 # Environment variables (not committed)
│   └── .env.example         # Environment variable reference
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── config.js        # API base URL config
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatView.jsx
│   │   │   ├── UploadView.jsx
│   │   │   └── ProcessingView.jsx
│   │   ├── services/
│   │   │   └── ai.js        # API calls to backend
│   │   └── context/
│   │       └── AppContext.jsx
│   ├── .env                 # Frontend environment variables (not committed)
│   ├── .env.example         # Frontend environment variable reference
│   └── package.json
├── .gitignore
└── README.md
```

---

## Local Setup

### Prerequisites

- Python 3.11
- Node.js 18 or higher
- An OpenAI API key

### Backend

```bash
cd Backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the `Backend` folder:

```
OPENAI_API_KEY=your_openai_api_key_here
```

Start the server:

```bash
uvicorn api:app --reload
```

Backend runs at http://127.0.0.1:8000. Visit http://127.0.0.1:8000/docs for the API reference.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file inside the `frontend` folder:

```
VITE_API_URL=http://127.0.0.1:8000
```

Frontend runs at http://localhost:5173.

---

## Deployment

### Backend on Render

- Root Directory: `Backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn api:app --host 0.0.0.0 --port $PORT`
- Environment Variable: `OPENAI_API_KEY`

### Frontend on Vercel

- Root Directory: `frontend`
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_URL` set to your Render backend URL

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /upload | Upload a document file |
| POST | /ask | Ask a question about the uploaded document |
| POST | /reset | Clear the current session |

---

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| OPENAI_API_KEY | Your OpenAI API key |

### Frontend

| Variable | Description |
|---|---|
| VITE_API_URL | Backend API base URL |
