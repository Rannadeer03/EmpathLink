from pydantic import BaseModel, Field
from typing import Optional
from uuid import UUID
from datetime import datetime

class MeetingBase(BaseModel):
    title: str = Field(default="Test Meet")
    category: Optional[str] = None
    language: str = "English"
    description: Optional[str] = None

class MeetingCreate(MeetingBase):
    pass

class MeetingResponse(MeetingBase):
    id: UUID
    host_user_id: UUID
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
