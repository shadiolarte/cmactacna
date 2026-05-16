from fastapi import APIRouter
from app.controllers.auth_controller import AuthController
from app.models.auth_model import LoginRequest, UserResponse

router = APIRouter()
auth_controller = AuthController()

@router.post("/login", response_model=UserResponse)
def login(credentials: LoginRequest):
    return auth_controller.login(credentials)
