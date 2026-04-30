from fastapi import APIRouter,Depends
from sqlalchemy.orm import Session

from app.routers.doctor import get_db
from app.schemas.appointment import AppointmentCreate
from app.services import appointment_service

router = APIRouter()

appointments = []

@router.post("/")
def create(data: AppointmentCreate, db: Session = Depends(get_db)):
    return appointment_service.create(db, data)


@router.get("/appointments/")
def get_appointments():
    return appointments


@router.put("/appointments/{appointment_id}/cancel")
def cancel_appointment(appointment_id: int):
    return {"message": f"Appointment {appointment_id} cancelled"}
