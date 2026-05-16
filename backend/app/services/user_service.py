from app.repositories.user_repository import UserRepository

class UserService:
    def __init__(self):
        self.user_repository = UserRepository()

    def get_dashboard_data(self, token: str):
        user_response = self.user_repository.get_user_by_token(token)
        if not user_response:
            raise ValueError("Invalid token")
            
        user_id = user_response.user.id
        email = user_response.user.email
        
        accounts_response = self.user_repository.get_user_accounts(user_id)
        savings_response = self.user_repository.get_user_savings_accounts(user_id)
        
        return {
            "user": {
                "id": user_id,
                "email": email,
                "name": email.split('@')[0] if email else "Usuario"
            },
            "cuentas": accounts_response.data,
            "cuentas_ahorro": savings_response.data
        }
