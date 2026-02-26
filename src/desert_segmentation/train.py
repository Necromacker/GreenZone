import pathway as pw
from pathway.xpacks.llm.question_answering import BaseRAGQuestionAnswerer
from pathway.xpacks.llm.embedders import SentenceTransformerEmbedder
from pathway.xpacks.llm.llms import OpenAIChat  # Pathway uses OpenAI interface for many LLM providers
from backend.core.config import config
import os

def run_server():
    # 1. Setup Data Source
    data_source = pw.io.fs.read(
        config.DATA_DIR,
        format="binary",
        mode="streaming",
        with_metadata=True,
    )

    # 2. Setup Embedder (SentenceTransformers)
    embedder = SentenceTransformerEmbedder(
        model_name=config.EMBEDDING_MODEL
    )

    # 3. Setup LLM (via OpenRouter)
    llm = OpenAIChat(
        api_key=config.OPENROUTER_API_KEY,
        model=config.LLM_MODEL,
        api_base=config.LLM_API_BASE,
        temperature=0.0,
    )

    # 4. Setup RAG Question Answerer
    rag_app = BaseRAGQuestionAnswerer(
        data_source=data_source,
        embedder=embedder,
        llm=llm,
        search_top_k=config.TOP_K,
    )

    # 5. Build and Run
    # Note: BaseRAGQuestionAnswerer automatically sets up endpoints like /v1/pw_ai_answer
    rag_app.build()
    
    print(f"Starting Pathway RAG Server on port 9000...")
    rag_app.run_server(host="0.0.0.0", port=9000)

if __name__ == "__main__":
    run_server()
