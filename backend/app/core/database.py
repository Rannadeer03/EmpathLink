from supabase import create_client, Client
from supabase.lib.client_options import ClientOptions
from .config import settings

def get_supabase() -> Client:
    return create_client(
        settings.SUPABASE_URL, 
        settings.SUPABASE_KEY,
        options=ClientOptions(postgrest_client_timeout=10)
    )

def get_supabase_admin() -> Client:
    key = settings.SUPABASE_SERVICE_ROLE_KEY or settings.SUPABASE_KEY
    return create_client(
        settings.SUPABASE_URL, 
        key,
        options=ClientOptions(postgrest_client_timeout=10)
    )

# For FastAPI, it's better to use the client directly in the routes or 
# use the async client if we want better performance, 
# but let's try to fix the current sync client first by adding a timeout.

supabase: Client = get_supabase()
supabase_admin: Client = get_supabase_admin()
