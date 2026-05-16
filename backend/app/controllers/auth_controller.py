from fastapi import HTTPException
from app.services.auth_service import AuthService
from app.models.auth_model import LoginRequest, UserResponse

class AuthController:
    def __init__(self):
        self.auth_service = AuthService()

    def login(self, credentials: LoginRequest) -> UserResponse:
        try:
            response = self.auth_service.login_user(credentials)
            return UserResponse(
                id=response.user.id,
                dni=credentials.dni,
                token=response.session.access_token
            )
        except Exception as e:
            raise HTTPException(status_code=401, detail="Credenciales incorrectas")
