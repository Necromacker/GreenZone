import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
    LLM_MODEL = os.getenv("LLM_MODEL", "deepseek/deepseek-chat-v3.1")
    LLM_API_BASE = os.getenv("LLM_API_BASE", "https://openrouter.ai/api/v1")
    
    DATA_DIR = os.getenv("DATA_DIR", "./data_room")
    
    EMBEDDER_TYPE = os.getenv("EMBEDDER_TYPE", "sentence-transformers")
    EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
    
    CHUNK_SIZE = int(os.getenv("CHUNK_SIZE", "1000"))
    TOP_K = int(os.getenv("TOP_K", "5"))

config = Config()
