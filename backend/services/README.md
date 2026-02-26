# Backend Services

This directory contains the core services of the Document Q&A System.

## Services

- `pathway_rag_server.py`: The main RAG (Retrieval-Augmented Generation) server that utilizes Pathway for real-time indexing and FAISS for vector search. It exposes high-level AI endpoints.
- `file_management_server.py`: A FastAPI server that handles file operations such as uploading, deleting, and listing documents in the `data_room/`.

## Setup

Ensure you have installed the requirements from the root directory:
```bash
pip install -r requirements.txt
```

Run services individually or via the `start.sh` script in the root.
