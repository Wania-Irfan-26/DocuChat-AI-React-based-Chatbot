from dotenv import load_dotenv
load_dotenv()

import os, shutil
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

uploaded_file_path = None
os.makedirs("uploads", exist_ok=True)


class QueryRequest(BaseModel):
    question: str


@app.post("/upload")
async def upload(file: UploadFile = File(...)):
    global uploaded_file_path

    if not (file.filename.endswith(".pdf") or file.filename.endswith(".txt") or file.filename.endswith(".docx")):
        raise HTTPException(status_code=400, detail="Only .pdf, .txt, or .docx files supported")

    file_path = f"uploads/{file.filename}"
    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    uploaded_file_path = file_path
    return {"message": f"'{file.filename}' uploaded successfully"}


@app.post("/reset")
async def reset():
    global uploaded_file_path
    uploaded_file_path = None
    return {"message": "Session reset"}


@app.post("/ask")
async def ask(request: QueryRequest):
    global uploaded_file_path

    if not uploaded_file_path:
        raise HTTPException(status_code=400, detail="No document uploaded yet. Use /upload first")

    # Import heavy deps only when needed
    from langchain_community.document_loaders import TextLoader, PyPDFLoader, Docx2txtLoader
    from langchain_text_splitters import RecursiveCharacterTextSplitter
    from langchain_community.embeddings import HuggingFaceEmbeddings
    from langchain_community.vectorstores import Chroma
    from langchain_openai import ChatOpenAI
    from langchain_core.prompts import ChatPromptTemplate
    from langchain_core.output_parsers import StrOutputParser
    from langchain_core.runnables import RunnablePassthrough

    if uploaded_file_path.endswith(".txt"):
        docs = TextLoader(uploaded_file_path).load()
    elif uploaded_file_path.endswith(".docx"):
        docs = Docx2txtLoader(uploaded_file_path).load()
    else:
        docs = PyPDFLoader(uploaded_file_path).load()

    chunks = RecursiveCharacterTextSplitter(chunk_size=100, chunk_overlap=20).split_documents(docs)
    embed = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

    # Use a unique collection name per file so old data never bleeds through
    collection_name = os.path.splitext(os.path.basename(uploaded_file_path))[0].replace(" ", "_")
    retriever = Chroma.from_documents(
        documents=chunks,
        embedding=embed,
        collection_name=collection_name,
        collection_metadata={"hnsw:space": "cosine"},
    ).as_retriever()

    llm = ChatOpenAI(model="gpt-4o-mini", api_key=os.getenv("OPENAI_API_KEY"))
    prompt = ChatPromptTemplate.from_template("""
Answer the question based on the context below.
Context: {context}
Question: {question}
""")

    chain = (
        {"context": retriever, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

    result = chain.invoke(request.question)
    return {"answer": result}
