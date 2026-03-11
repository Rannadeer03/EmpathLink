from pydantic import BaseModel, Field
from typing import List, Optional
from uuid import UUID
from datetime import datetime
from enum import Enum

class SessionStatus(str, Enum):
    SCHEDULED = "scheduled"
    LIVE = "live"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class SessionBase(BaseModel):
    title: str = Field(..., min_length=3, max_length=100)
    category: Optional[str] = None
    language: str = "en"
    is_private: bool = False
    requires_certified: bool = False
    scheduled_at: datetime
    duration_minutes: int = 60
    max_participants: int = 10
    config: dict = {}

class SessionCreate(SessionBase):
    pass

class SessionUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[SessionStatus] = None
    config: Optional[dict] = None

class SessionResponse(SessionBase):
    id: UUID
    host_user_id: UUID
    status: SessionStatus
    created_at: datetime

    class Config:
        from_attributes = True

class SessionAnalytics(BaseModel):
    session_id: UUID
    interruptions_count: int
    avg_empathy_score: float
    attendance: int
    transcript_summary: Optional[str] = None

class PracticeReport(BaseModel):
    user_id: UUID
    topic: str
    score: int
    feedback: str
    created_at: datetime
