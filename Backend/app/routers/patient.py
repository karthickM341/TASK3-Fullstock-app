from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.schemas.patient import PatientCreate
from app.services import patient_service

router = APIRouter(prefix="/patients")

def get_db():
    db = SessionLocal()
    yield db
    db.close()

@router.get("/")
def get_all(db: Session = Depends(get_db)):
    return patient_service.get_all(db)

@router.post("/")
def create(data: PatientCreate, db: Session = Depends(get_db)):
    return patient_service.create(db, data)