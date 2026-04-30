from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.doctor import DoctorCreate
from app.services import doctor_service
from app.utils.auth import verify_token

router = APIRouter(prefix="/doctors")

@router.get("/")
def get_all(db: Session = Depends(get_db),user:dict = Depends(verify_token)):
    return doctor_service.get_all(db)

@router.post("/")
def create(data: DoctorCreate, db: Session = Depends(get_db)):
    return doctor_service.create(db, data)