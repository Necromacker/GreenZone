#!/bin/bash

# Kill background processes on exit
trap "kill 0" EXIT

echo "Starting Backend RAG Server (Pathway)..."
python -m backend.services.pathway_rag_server &

echo "Starting Backend File Management Server..."
python -m backend.services.file_management_server &

echo "Starting Frontend (Vite)..."
cd frontend && npm run dev

wait
