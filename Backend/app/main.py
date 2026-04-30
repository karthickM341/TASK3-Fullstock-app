from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware 
from app.database import Base, engine
from app.routers import doctor, patient, appointment, auth, upload
from app.routers import patient
from app.routers import appointment
from app.routers import auth

app = FastAPI()
title = "Hospital Management"
version = "1.0.0"
app.add_middleware(
    CORSMiddleware,
    allow_origins = ["*"],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)
Base.metadata.create_all(bind=engine)
app.include_router(doctor.router)
app.include_router(patient.router)
app.include_router(appointment.router)
app.include_router(auth.router)
app.include_router(upload.router)

@app.get("/")
def root():
    return {"message":"FastAPI Backend Running"}