from fastapi import APIRouter, HTTPException, Depends, status
from app.schemas.dashboard import SessionResponse, PracticeReport
from app.core.database import supabase_admin
from typing import List, Dict, Any
import uuid

router = APIRouter()

@router.get("/home", response_model=Dict[str, Any])
async def get_listener_dashboard(user_id: str):
    """
    Returns aggregate data for the listener dashboard.
    For the hackathon/demo, we'll return some mock-enhanced data based on DB.
    """
    try:
        # 1. Fetch user data (certification, credits)
        user_query = supabase_admin.table("users").select("credits_balance", "certified_levels").eq("id", user_id).single().execute()
        user_data = user_query.data if user_query.data else {"credits_balance": 0, "certified_levels": []}

        # 2. Fetch upcoming sessions for recommended rooms
        sessions_query = supabase_admin.table("sessions").select("*").eq("status", "scheduled").limit(5).execute()
        recommended_rooms = sessions_query.data if sessions_query.data else []

        # 3. Fetch recent practice reports
        practice_query = supabase_admin.table("practice_reports").select("*").eq("user_id", user_id).order("created_at", desc=True).limit(3).execute()
        practice_history = practice_query.data if practice_query.data else []

        certified_levels = user_data.get("certified_levels")
        if not isinstance(certified_levels, list):
            certified_levels = []
            
        is_certified = "level_1" in certified_levels

        # 4. Construct response
        return {
            "certification": {
                "is_certified": is_certified,
                "progress_percent": 65 if not is_certified else 100,
                "current_level": "Level 0" if not is_certified else "Level 1"
            },
            "credits_balance": user_data.get("credits_balance", 0),
            "recommended_rooms": recommended_rooms,
            "practice_history": practice_history,
            "next_lesson": {
                "title": "Paraphrase Practice",
                "duration": "45s",
                "type": "audio"
            }
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching dashboard data: {str(e)}"
        )

@router.post("/practice/run", response_model=Dict[str, Any])
async def run_practice_bot(user_id: str, topic: str):
    """
    Mock endpoint for a 5-min practice session.
    In a real app, this would trigger an AI role-play.
    """
    # Simply generate a mock report
    report = {
        "user_id": user_id,
        "topic": topic,
        "score": 85,
        "feedback": "Great job validating feelings! Try to focus more on open-ended questions."
    }
    
    try:
        supabase_admin.table("practice_reports").insert(report).execute()
        # Award credits for practicing
        supabase_admin.rpc("increment_credits", {"user_id": user_id, "amount": 10}).execute()
        
        return {
            "status": "success",
            "report": report,
            "credits_earned": 10
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
