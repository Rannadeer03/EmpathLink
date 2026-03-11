import socketio
from app.core.database import supabase_admin
import logging

logger = logging.getLogger(__name__)

# Create a Socket.IO server
# async_mode='asgi' is used for FastAPI integration
sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')

@sio.event
async def connect(sid, environ):
    logger.info(f"Socket connected: {sid}")

@sio.event
async def disconnect(sid):
    logger.info(f"Socket disconnected: {sid}")

@sio.event
async def join_room(sid, data):
    """
    Data: { "meeting_id": "...", "user_id": "...", "role": "..." }
    """
    meeting_id = data.get("meeting_id")
    user_id = data.get("user_id")
    role = data.get("role")
    
    if not meeting_id or not user_id:
        return {"status": "error", "message": "Missing meeting_id or user_id"}
        
    logger.info(f"User {user_id} joining room {meeting_id}")
    
    # Add to room
    await sio.enter_room(sid, meeting_id)
    
    # Save to database
    try:
        supabase_admin.table("meeting_participants").upsert({
            "meeting_id": meeting_id,
            "user_id": user_id,
            "role": role
        }).execute()
        
        # Notify room of new participant
        await sio.emit("participant_joined", {
            "user_id": user_id,
            "role": role,
            "sid": sid,
            "name": data.get("name", "User"),
            "initials": data.get("initials", "U"),
            "color": data.get("color", "#6366F1")
        }, room=meeting_id, skip_sid=sid)
        
        return {"status": "ok"}
    except Exception as e:
        logger.error(f"Error joining participant: {str(e)}")
        return {"status": "error", "message": str(e)}

@sio.event
async def send_message(sid, data):
    """
    Data: { "meeting_id": "...", "user_id": "...", "text": "...", "initials": "...", "color": "..." }
    """
    meeting_id = data.get("meeting_id")
    if not meeting_id:
        return
        
    logger.info(f"Message in {meeting_id}: {data.get('text')}")
    
    # Broadcast to everyone in the room
    await sio.emit("message", data, room=meeting_id)

@sio.event
async def signal(sid, data):
    """
    WebRTC Signaling: { "to": "...", "signal": "...", "from": "..." }
    """
    meeting_id = data.get("meeting_id")
    to_sid = data.get("to")
    
    if not meeting_id or not to_sid:
        return
        
    logger.info(f"[RTC] Relaying signal from {sid} to {to_sid} (Type: {data.get('signal', {}).get('type', 'unknown')})")
    await sio.emit("signal", {
        "from": sid,
        "signal": data.get("signal")
    }, to=to_sid)

@sio.event
async def raise_hand(sid, data):
    """
    Data: { "meeting_id": "...", "user_id": "..." }
    """
    meeting_id = data.get("meeting_id")
    user_id = data.get("user_id")
    
    if not meeting_id or not user_id:
        return
        
    try:
        # Add to database queue
        supabase_admin.table("meeting_queue").upsert({
            "meeting_id": meeting_id,
            "user_id": user_id,
            "status": "waiting"
        }).execute()
        
        # Broadcast queue update
        await sio.emit("queue_updated", {"user_id": user_id}, room=meeting_id)
    except Exception as e:
        logger.error(f"Error raising hand: {str(e)}")
