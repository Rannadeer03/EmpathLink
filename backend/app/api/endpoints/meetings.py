from fastapi import APIRouter, HTTPException, status
from app.schemas.meeting import MeetingCreate, MeetingResponse
from app.core.database import supabase_admin
from typing import List, Dict, Any
import uuid

router = APIRouter()

@router.post("/", response_model=MeetingResponse, status_code=status.HTTP_201_CREATED)
async def create_meeting(request: MeetingCreate, user_id: str):
    """
    Creates a new real-time meeting.
    """
    try:
        meeting_data = request.dict()
        meeting_data["id"] = str(uuid.uuid4())
        meeting_data["host_user_id"] = user_id
        meeting_data["status"] = "active"
        meeting_data["title"] = "Test Meet" # Override title as requested

        res = supabase_admin.table("meetings").insert(meeting_data).execute()
        
        if not res.data:
            raise HTTPException(status_code=500, detail="Failed to create meeting")
            
        return res.data[0]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating meeting: {str(e)}"
        )

@router.get("/available", response_model=List[MeetingResponse])
async def get_available_meetings():
    """
    Returns all active meetings for listeners to join.
    """
    try:
        query = supabase_admin.table("meetings").select("*").eq("status", "active").execute()
        return query.data if query.data else []
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{meeting_id}/participants")
async def get_meeting_participants(meeting_id: str):
    """
    Returns participants for a specific meeting.
    """
    try:
        # Join with profiles to get display names
        res = supabase_admin.table("meeting_participants").select(
            "user_id, role, users(username)"
        ).eq("meeting_id", meeting_id).execute()
        
        # Format for frontend
        participants = []
        for p in res.data:
            participants.append({
                "user_id": p["user_id"],
                "role": p["role"],
                "name": p.get("users", {}).get("username", "Unknown"),
                "initials": (p.get("users", {}).get("username") or "U")[0:2].upper(),
                "color": "#6366F1"
            })
        return participants
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{meeting_id}/queue")
async def get_meeting_queue(meeting_id: str):
    """
    Returns the current speaking queue.
    """
    try:
        res = supabase_admin.table("meeting_queue").select(
            "user_id, status, users(username)"
        ).eq("meeting_id", meeting_id).eq("status", "waiting").order("requested_at").execute()
        
        queue = []
        for q in res.data:
            queue.append({
                "user_id": q["user_id"],
                "status": q["status"],
                "name": q.get("users", {}).get("username", "Unknown"),
                "initials": (q.get("users", {}).get("username") or "U")[0:2].upper(),
                "color": "#94A3B8"
            })
        return queue
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
