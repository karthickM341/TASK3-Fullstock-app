from pydantic import BaseModel

class AppointmentCreate(BaseModel):
    doctor_id: int
    patient_id: int
    appointment_date: str

    class Config:
        from_attributes = True