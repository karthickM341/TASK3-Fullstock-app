from fastapi import APIRouter, UploadFile, File
import shutil
import os

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/patients/{patient_id}/upload")
def upload_file(patient_id: int, file: UploadFile = File(...)):
    file_path = f"{UPLOAD_DIR}/{file.filename}"
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {"message": "File uploaded", "filename": file.filename}


@router.get("/patients/{patient_id}/files")
def list_files(patient_id: int):
    return os.listdir(UPLOAD_DIR)


@router.get("/patients/{patient_id}/files/{file_name}/download")
def download_file(patient_id: int, file_name: str):
    return {"file": file_name}