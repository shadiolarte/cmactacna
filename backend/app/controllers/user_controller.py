from fastapi import HTTPException
from app.services.user_service import UserService

class UserController:
    def __init__(self):
        self.user_service = UserService()

    def get_dashboard(self, token: str):
        try:
            return self.user_service.get_dashboard_data(token)
        except Exception as e:
            raise HTTPException(status_code=401, detail=str(e))
