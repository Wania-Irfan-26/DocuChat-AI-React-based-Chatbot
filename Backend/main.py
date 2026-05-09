from dotenv import load_dotenv
import os

load_dotenv()

from langchain_community.document_loaders import TextLoader, PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough


# -------------------------
# Load document function
# -------------------------
def load_documents(file_path):

    if file_path.endswith(".txt"):
        loader = TextLoader(file_path)

    elif file_path.endswith(".pdf"):
        loader = PyPDFLoader(file_path)

    else:
        raise ValueError("Unsupported file type")

    return loader.load()


# -------------------------
# MAIN PIPELINE
# -------------------------
def pipeline(user_query, file_path=None):

    # Safety check (IMPORTANT)
    if not file_path:
        return "No document uploaded yet."

    # Load document
    data_from_doc = load_documents(file_path)

    # Split into chunks
    chunks = RecursiveCharacterTextSplitter(
        chunk_size=100,
        chunk_overlap=20
    )

    chunked_data = chunks.split_documents(data_from_doc)

    # Embeddings
    embed = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    # Vector DB
    vector_db_storage = Chroma.from_documents(
        documents=chunked_data,
        embedding=embed
    )

    # Retriever
    retrieved_data = vector_db_storage.as_retriever()

    # LLM (OpenAI GPT-4o-mini)
    my_llm = ChatOpenAI(
        model="gpt-4o-mini",
        api_key=os.getenv("OPENAI_API_KEY")
    )

    # Prompt
    prompt = ChatPromptTemplate.from_template("""
    Answer the question based on the context below.

    Context:
    {context}

    Question:
    {question}
    """)

    # Chain
    chain = (
        {"context": retrieved_data, "question": RunnablePassthrough()}
        | prompt
        | my_llm
        | StrOutputParser()
    )

    # Run chain
    result = chain.invoke(user_query)

    return result