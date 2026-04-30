from fastapi import APIRouter
from app.schemas.login import Login
from app.utils.jwt import create_token

router = APIRouter()

@router.post("/login")
def login():
    token = create_token({"user":"admin"})
    return {"access_token": token}
