from fastapi import APIRouter
from app.controllers.user_controller import UserController

router = APIRouter()
user_controller = UserController()

@router.get("/dashboard")
def get_dashboard_data(token: str):
    return user_controller.get_dashboard(token)
