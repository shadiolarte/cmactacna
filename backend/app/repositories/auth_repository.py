from app.core.config import supabase

class AuthRepository:
    def login(self, email: str, clave: str):
        response = supabase.auth.sign_in_with_password({
            "email": email,
            "password": clave
        })
        return response
