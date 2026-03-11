from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from enum import Enum

class UserRole(str, Enum):
    LISTENER = "listener"
    SPEAKER = "speaker"

class Gender(str, Enum):
    FEMALE = "female"
    MALE = "male"
    NON_BINARY = "non_binary"
    PREFER_NOT_SAY = "prefer_not_say"

class LanguageCode(str, Enum):
    EN = "en"
    HI = "hi"
    TA = "ta"
    ES = "es"

class RegisterRequest(BaseModel):
    role: UserRole
    language: LanguageCode
    full_name: str = Field(..., min_length=2, max_length=80)
    display_name: str = Field(..., min_length=3, max_length=24)
    gender: Optional[Gender] = None
    pronouns: Optional[str] = None
    mobile_number: Optional[str] = Field(None, pattern=r"^\+\d{10,15}$")
    spoken_languages: List[str] = Field(..., min_items=1)
    join_reasons: List[str]
    short_reason: str = Field(..., min_length=15, max_length=250)
    consent_terms: bool = True
    consent_analytics: bool = False
    prefer_anonymous: bool = False

class RegisterResponse(BaseModel):
    status: str = "ok"
    user_id: str
    mobile_verification_required: bool
    next_step: str

class ErrorResponse(BaseModel):
    status: str = "error"
    message: str
