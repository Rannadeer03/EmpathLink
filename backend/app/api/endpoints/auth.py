from fastapi import APIRouter, HTTPException, Depends, status
from app.schemas.auth import RegisterRequest, RegisterResponse, ErrorResponse
from app.core.database import supabase_admin
import uuid

router = APIRouter()

@router.post("/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED)
async def register_user(request: RegisterRequest):
    # 1. Check if display_name is unique
    try:
        query = supabase_admin.table("users").select("id").eq("username", request.display_name).execute()
        if query.data:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="display_name already exists"
            )
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error checking display name: {str(e)}"
        )

    # 2. Create user in users table (Mocking Auth integration for now as per spec)
    # In a real app, this would be handled after Supabase Auth signup
    try:
        user_id = str(uuid.uuid4())
        user_data = {
            "id": user_id,
            "username": request.display_name,
            "roles": [request.role.value]
        }
        
        supabase_admin.table("users").insert(user_data).execute()
        
        # 3. Create/Update Profile
        profile_data = {
            "user_id": user_id,
            "full_name": request.full_name if not request.prefer_anonymous else "Anonymous",
            "gender": request.gender.value if request.gender else None,
            "pronouns": request.pronouns,
            "mobile_number": request.mobile_number,
            "mobile_verified": False,
            "join_reasons": request.join_reasons,
            "short_reason": request.short_reason,
            "spoken_languages": request.spoken_languages,
            "consent_analytics": request.consent_analytics,
            "prefer_anonymous": request.prefer_anonymous,
            "preferred_language": request.language.value
        }
        
        supabase_admin.table("profiles").insert(profile_data).execute()
        
        # 4. Determine next step
        next_step = "/onboarding/training" if request.role == "listener" else "/onboarding/demo"
        
        return RegisterResponse(
            user_id=user_id,
            mobile_verification_required=bool(request.mobile_number),
            next_step=next_step
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating user profile: {str(e)}"
        )
