from app.core.config import supabase

class UserRepository:
    def get_user_by_token(self, token: str):
        return supabase.auth.get_user(token)

    def get_user_accounts(self, user_id: str):
        return supabase.table("cuentas").select("*").eq("user_id", user_id).execute()

    def get_user_savings_accounts(self, user_id: str):
        return supabase.table("cuentas_ahorro").select("*").eq("user_id", user_id).execute()
