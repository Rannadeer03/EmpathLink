from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.endpoints import auth, listener, speaker, meetings
from app.api.endpoints.sockets import sio
import socketio

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# Set all CORS enabled origins
if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(listener.router, prefix=f"{settings.API_V1_STR}/listener", tags=["listener"])
app.include_router(speaker.router, prefix=f"{settings.API_V1_STR}/speaker", tags=["speaker"])
app.include_router(meetings.router, prefix=f"{settings.API_V1_STR}/meetings", tags=["meetings"])

@app.get("/")
async def root():
    return {"message": "Welcome to EmpathLink API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Combine FastAPI and Socket.io at the very end
app = socketio.ASGIApp(sio, app)
