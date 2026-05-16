from pydantic import BaseModel

class LoginRequest(BaseModel):
    email: str
    numero_tarjeta: str
    dni: str
    clave: str

class UserResponse(BaseModel):
    id: str
    dni: str
    token: str
