from pydantic import BaseModel

class DoctorBase(BaseModel):
    name: str
    specialization: str

class DoctorCreate(DoctorBase):
    pass

class DoctorResponse(BaseModel):
    id: int
    name: str
    specialization: str
    active: bool | None = True

    class Config:
        from_attributes = True

