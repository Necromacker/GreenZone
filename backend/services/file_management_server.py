from fastapi import FastAPI, UploadFile, File, HTTPException
import os
import shutil
from backend.core.config import config
from typing import List

app = FastAPI(title="File Management Server")

@app.post("/v1/upload")
async def upload_files(files: List[UploadFile] = File(...)):
    uploaded_files = []
    for file in files:
        file_path = os.path.join(config.DATA_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        uploaded_files.append({"filename": file.filename, "status": "success"})
    return {"uploaded": uploaded_files}

@app.post("/v1/delete")
async def delete_file(filename: str):
    file_path = os.path.join(config.DATA_DIR, filename)
    if os.path.exists(file_path):
        os.remove(file_path)
        return {"message": f"File {filename} deleted successfully"}
    raise HTTPException(status_code=404, detail="File not found")

@app.post("/v1/files")
async def list_files():
    files = []
    if os.path.exists(config.DATA_DIR):
        for filename in os.listdir(config.DATA_DIR):
            files.append(filename)
    return {"files": files}

@app.get("/health")
async def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=9001) # Pathway runs on 9000, we use 9001 for management
