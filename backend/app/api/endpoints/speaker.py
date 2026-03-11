from fastapi import APIRouter, HTTPException, Depends, status
from app.schemas.dashboard import SessionCreate, SessionResponse, SessionAnalytics
from app.core.database import supabase_admin
from typing import List, Dict, Any
import uuid

router = APIRouter()

@router.post("/sessions", response_model=SessionResponse, status_code=status.HTTP_201_CREATED)
async def create_session(request: SessionCreate, user_id: str):
    """
    Creates a new listening circle session.
    """
    try:
        session_data = request.dict()
        session_data["id"] = str(uuid.uuid4())
        session_data["host_user_id"] = user_id
        session_data["status"] = "scheduled"
        # Convert scheduled_at to ISO string for Supabase
        session_data["scheduled_at"] = session_data["scheduled_at"].isoformat()

        res = supabase_admin.table("sessions").insert(session_data).execute()
        
        if not res.data:
            raise HTTPException(status_code=500, detail="Failed to create session")
            
        return res.data[0]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating session: {str(e)}"
        )

@router.get("/sessions/my", response_model=List[SessionResponse])
async def get_my_sessions(user_id: str):
    """
    Returns sessions hosted by the current user.
    """
    try:
        query = supabase_admin.table("sessions").select("*").eq("host_user_id", user_id).execute()
        return query.data if query.data else []
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/sessions/{session_id}/analytics", response_model=SessionAnalytics)
async def get_session_analytics(session_id: str):
    """
    Fetches analytics for a specific session.
    """
    try:
        query = supabase_admin.table("session_analytics").select("*").eq("session_id", session_id).single().execute()
        if not query.data:
            # Return mock analytics if not found for demo
            return {
                "session_id": session_id,
                "interruptions_count": 2,
                "avg_empathy_score": 8.5,
                "attendance": 12,
                "transcript_summary": "Active discussion on student stress and peer support. Positive validation overall."
            }
        return query.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/home", response_model=Dict[str, Any])
async def get_speaker_dashboard(user_id: str):
    """
    Returns aggregate data for the speaker dashboard.
    """
    try:
        # 1. Fetch upcoming hosted sessions
        sessions_query = supabase_admin.table("sessions").select("*").eq("host_user_id", user_id).eq("status", "scheduled").execute()
        upcoming_sessions = sessions_query.data if sessions_query.data else []

        # 2. Fetch past session analytics (summary)
        # Mocking summary stats for now
        return {
            "upcoming_sessions": upcoming_sessions,
            "stats": {
                "total_sessions": len(upcoming_sessions) + 5, # Mock 5 past
                "avg_empathy_rating": 8.2,
                "total_listeners_helped": 142
            },
            "recommended_training": {
                "title": "Conflict De-escalation",
                "duration": "15 min",
                "type": "Module"
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
