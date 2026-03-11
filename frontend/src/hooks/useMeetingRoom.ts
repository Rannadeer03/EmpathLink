import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import Peer from 'simple-peer';

interface Participant {
  user_id: string;
  role: string;
  name: string;
  initials: string;
  color: string;
  isSpeaking?: boolean;
}

interface Message {
  id: string;
  sender: string;
  initials: string;
  color: string;
  text: string;
  time: string;
}

interface DeviceInfo {
  deviceId: string;
  label: string;
}

const API_URL = import.meta.env.VITE_API_BASE_URL_RAW || 'http://localhost:8000';

const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
];

export const useMeetingRoom = (meetingId: string | undefined, userId: string | undefined, role: string | undefined) => {
  // 1. ALL STATES AT THE TOP
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [language, setLanguage] = useState('English');
  const [isMicAllowed, setIsMicAllowed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [availableOutputs, setAvailableOutputs] = useState<DeviceInfo[]>([]);
  const [selectedOutputId, setSelectedOutputId] = useState<string>('default');
  
  // 2. ALL REFS
  const socketRef = useRef<Socket | null>(null);
  const peersRef = useRef<Map<string, Peer.Instance>>(new Map());
  const localStreamRef = useRef<MediaStream | null>(null);
  const isInitializingRef = useRef(false);
  const userIdRef = useRef(userId);
  const roleRef = useRef(role);
  const currentMeetingIdRef = useRef(meetingId);

  // 3. PROP SYNC EFFECTS (Always run, top of hook)
  useEffect(() => { userIdRef.current = userId; }, [userId]);
  useEffect(() => { roleRef.current = role; }, [role]);
  useEffect(() => { currentMeetingIdRef.current = meetingId; }, [meetingId]);

  // 4. CALLBACKS
  const enumerateDevices = useCallback(async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const outputs = devices
        .filter(device => device.kind === 'audiooutput')
        .map(device => ({
          deviceId: device.deviceId,
          label: device.label || `Speaker (${device.deviceId.substring(0, 5)})`
        }));
      setAvailableOutputs(outputs);
      console.log("[Audio] Enumerated output devices:", outputs.length);
    } catch (err) {
      console.warn("[Audio] Device enumeration failed:", err);
    }
  }, []);

  const setAudioOutput = useCallback(async (deviceId: string) => {
    setSelectedOutputId(deviceId);
    console.log("[Audio] Changing default output to:", deviceId);
    const audioElements = document.querySelectorAll('audio[id^="audio-"]');
    for (const el of Array.from(audioElements)) {
      const audio = el as any;
      if (audio.setSinkId) {
        try {
          await audio.setSinkId(deviceId);
          console.log(`[Audio] Sink set for ${audio.id}`);
        } catch (err) {
          console.error(`[Audio] Sink error for ${audio.id}:`, err);
        }
      }
    }
  }, []);

  const sendMessage = useCallback((text: string, userInfo: any) => {
    if (socketRef.current && meetingId) {
      socketRef.current.emit('send_message', {
        meeting_id: meetingId,
        user_id: userIdRef.current,
        text,
        initials: userInfo.initials,
        color: userInfo.color,
        sender: userInfo.name,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        id: `m-${Date.now()}`
      });
    }
  }, [meetingId]);

  const toggleMute = useCallback(() => {
    if (localStreamRef.current) {
      const track = localStreamRef.current.getAudioTracks()[0];
      if (track) {
        track.enabled = !track.enabled;
        setIsMuted(!track.enabled);
        console.log(`[Audio] Microphone ${track.enabled ? 'Enabled' : 'Disabled'}`);
      }
    }
  }, []);

  const handleInteraction = useCallback(() => {
    console.log("[Audio] User interaction detection. Resuming audio contexts.");
    setHasInteracted(true);
    document.querySelectorAll('audio').forEach(a => {
        a.play().catch(() => {});
    });
    enumerateDevices();
  }, [enumerateDevices]);

  // 5. THE MAIN INITIALIZATION EFFECT
  useEffect(() => {
    // Conditional logic INSIDE the effect to avoid hook order issues
    if (!meetingId || !userIdRef.current || isInitializingRef.current) {
      console.log("[Setup] Initialization skipped. Ready:", !!meetingId, "Auth:", !!userIdRef.current, "In-Progress:", isInitializingRef.current);
      return;
    }

    let mounted = true;
    isInitializingRef.current = true;
    console.log(`[Setup] Starting session for room: ${meetingId}`);

    const addRemoteAudio = async (sid: string, stream: MediaStream) => {
      console.log(`[Audio] Tracking remote stream for ${sid}. Tracks:`, stream.getTracks().length);
      let audio = document.getElementById(`audio-${sid}`) as any;
      if (!audio) {
        audio = document.createElement('audio');
        audio.id = `audio-${sid}`;
        document.body.appendChild(audio);
      }
      audio.srcObject = stream;
      audio.autoplay = true;
      audio.setAttribute('playsinline', 'true');
      audio.muted = false;
      
      if (selectedOutputId !== 'default' && audio.setSinkId) {
        try { await audio.setSinkId(selectedOutputId); } catch (e) { console.warn("[Audio] Sink failed", e); }
      }
      
      audio.play().catch(e => console.warn(`[Audio] Play blocked for ${sid}:`, e));
    };

    const createPeer = (targetSid: string, callerSid: string, stream: MediaStream) => {
      console.log(`[WebRTC] Creating peer to ${targetSid} with local stream.`);
      const peer = new Peer({ initiator: true, trickle: false, stream, config: { iceServers: ICE_SERVERS } });
      peer.on('signal', (signal) => {
        socketRef.current?.emit('signal', { to: targetSid, from: callerSid, signal, meeting_id: meetingId });
      });
      peer.on('stream', (remoteStream) => addRemoteAudio(targetSid, remoteStream));
      peer.on('error', err => console.error(`[WebRTC] Peer Error (${targetSid}):`, err));
      return peer;
    };

    const addPeer = (incomingSignal: any, callerSid: string, stream: MediaStream) => {
      console.log(`[WebRTC] Responding to peer ${callerSid} with local stream.`);
      const peer = new Peer({ initiator: false, trickle: false, stream, config: { iceServers: ICE_SERVERS } });
      peer.on('signal', (signal) => {
        socketRef.current?.emit('signal', { to: callerSid, signal, meeting_id: meetingId });
      });
      peer.on('stream', (remoteStream) => addRemoteAudio(callerSid, remoteStream));
      peer.on('error', err => console.error(`[WebRTC] Peer Error (${callerSid}):`, err));
      peer.signal(incomingSignal);
      return peer;
    };

    const fetchParticipants = async () => {
      try {
        const res = await fetch(`${API_URL}/api/v1/meetings/${meetingId}/participants`);
        if (res.ok && mounted) {
          const data = await res.json();
          setParticipants(data);
        }
      } catch (e) { console.error("[Room] Meta fetch failed", e); }
    };

    const run = async () => {
      try {
        // REQUEST MIC ACCESS
        console.log("[Audio] Requesting microphone permission...");
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        console.log("[Audio] Microphone stream created successfully. Track ID:", stream.getAudioTracks()[0]?.id);
        
        if (!mounted) {
            stream.getTracks().forEach(t => t.stop());
            return;
        }
        
        localStreamRef.current = stream;
        setIsMicAllowed(true);
        enumerateDevices();

        // CONNECT SOCKET
        const socket = io(API_URL, {
          path: '/socket.io',
          transports: ['websocket'],
          reconnection: true
        });
        socketRef.current = socket;

        socket.on('connect', () => {
          console.log("[Socket] Session established. ID:", socket.id);
          if (mounted) setIsConnected(true);
          socket.emit('join_room', { 
            meeting_id: meetingId, 
            user_id: userIdRef.current, 
            role: roleRef.current 
          });
          fetchParticipants();
        });

        socket.on('participant_joined', (data) => {
          console.log(`[Room] Participant entry: ${data.sid}`);
          if (localStreamRef.current && socket.id) {
            const peer = createPeer(data.sid, socket.id, localStreamRef.current);
            peersRef.current.set(data.sid, peer);
          }
          setParticipants(prev => {
            if (prev.find(p => p.user_id === data.user_id)) return prev;
            return [...prev, {
              user_id: data.user_id,
              role: data.role,
              name: data.name || 'User',
              initials: data.initials || 'U',
              color: data.color || '#6366F1'
            }];
          });
        });

        socket.on('signal', (data) => {
          const peer = peersRef.current.get(data.from);
          if (peer) {
            peer.signal(data.signal);
          } else if (localStreamRef.current && socket.id) {
            const newPeer = addPeer(data.signal, data.from, localStreamRef.current);
            peersRef.current.set(data.from, newPeer);
          }
        });

        socket.on('message', (msg: Message) => {
          if (mounted) setMessages(prev => [...prev, msg]);
        });
        
        socket.on('participant_left', (data) => {
          const peer = peersRef.current.get(data.sid);
          if (peer) {
            peer.destroy();
            peersRef.current.delete(data.sid);
          }
          document.getElementById(`audio-${data.sid}`)?.remove();
          if (mounted) setParticipants(prev => prev.filter(p => p.user_id !== data.user_id));
        });

      } catch (err) {
        console.error("[Setup] Sequence failed:", err);
        if (mounted) setIsMicAllowed(false);
        isInitializingRef.current = false;
      }
    };

    run();

    return () => {
      console.log(`[Setup] Tearing down session for: ${meetingId}`);
      mounted = false;
      isInitializingRef.current = false;
      socketRef.current?.disconnect();
      peersRef.current.forEach(peer => peer.destroy());
      peersRef.current.clear();
      if (localStreamRef.current) {
          localStreamRef.current.getTracks().forEach(t => t.stop());
          localStreamRef.current = null;
      }
      document.querySelectorAll('audio[id^="audio-"]').forEach(a => a.remove());
    };
  }, [meetingId, enumerateDevices]);

  return {
    participants,
    messages,
    isConnected,
    isMuted,
    isMicAllowed,
    language,
    hasInteracted,
    availableOutputs,
    selectedOutputId,
    setAudioOutput,
    toggleMute,
    changeLanguage: setLanguage,
    sendMessage,
    handleInteraction
  };
};
