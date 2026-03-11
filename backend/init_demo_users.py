from app.core.database import supabase_admin
import uuid

DEMO_USERS = [
    {
        "id": "889e554f-3d55-4a74-a7e8-bee1a75b2fc2",
        "username": "Demo Speaker",
        "roles": ["speaker"]
    },
    {
        "id": "174ca548-a69d-4879-8558-7e424769b82d",
        "username": "Demo Listener",
        "roles": ["listener"]
    }
]

def init_demo_users():
    for user in DEMO_USERS:
        # Check if user exists
        res = supabase_admin.table("users").select("id").eq("id", user["id"]).execute()
        if not res.data:
            print(f"Inserting user {user['username']}...")
            supabase_admin.table("users").upsert(user).execute()
            
            # Create basic profile
            profile = {
                "user_id": user["id"],
                "full_name": user["username"],
                "preferred_language": "English",
                "prefer_anonymous": False
            }
            supabase_admin.table("profiles").upsert(profile).execute()
        else:
            print(f"User {user['username']} already exists.")

if __name__ == "__main__":
    init_demo_users()
