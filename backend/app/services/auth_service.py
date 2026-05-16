from app.repositories.auth_repository import AuthRepository
from app.models.auth_model import LoginRequest

class AuthService:
    def __init__(self):
        self.auth_repository = AuthRepository()

    def login_user(self, credentials: LoginRequest):
        response = self.auth_repository.login(credentials.email, credentials.clave)
        return response
