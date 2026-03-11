# EmpathLink: Real-Time Emotional Sharing Platform

## 🌟 Project Overview
EmpathLink is a high-performance, real-time audio platform designed for empathy training and emotional support circles. The platform facilitates direct human connection by removing AI interference and focusing on pure, low-latency audio communication.

## 🛠️ Technical Stack & Reasoning

### **Frontend: React + Vite + TypeScript**
*   **Why React?**: React's component-based architecture allowed us to build a **Highly Dynamic Meeting UI** that updates in real-time as participants join or leave. We used **Functional Components with Hooks** for a clean, optimized lifecycle.
*   **Performance**: Vite was chosen for near-instant hot module replacement (HMR), ensuring a rapid development cycle.
*   **Stability**: TypeScript was used to ensure **Type Safety** across the WebRTC signaling flow and Socket.io events, drastically reducing runtime errors.

### **Communication: WebRTC (Mesh Architecture)**
*   **Why WebRTC?**: To achieve **Ultra-Low Latency** audio. Unlike traditional streaming, WebRTC provides Peer-to-Peer (P2P) connectivity, meaning audio travels directly between users without hitting a server bottleneck.
*   **Peer Discovery**: We used **Simple-Peer** to abstract complex WebRTC handshakes, ensuring reliable audio transmission across diverse network conditions (using STUN servers).

### **Signaling: Socket.io + FastAPI**
*   **Why Socket.io?**: WebRTC alone cannot find other peers. Socket.io serves as our **Real-Time Signaling Layer**, exchanging "offers" and "answers" between participants instantly.
*   **Backend**: FastAPI handles the HTTP overhead with extreme efficiency, while a custom Python Socket.io server manages the state of active rooms.

### **Database & Auth: Supabase**
*   **Why Supabase?**: For its high-speed PostgreSQL backbone and built-in **Real-Time Row Level Security (RLS)**. This ensures that only authorized participants can access specific meeting room data.

---

## 🚀 Pitching Points (Defending the Tech)

### **1. Why only React/WebRTC?**
> "We prioritized **Direct Human Interaction**. By using a pure WebRTC implementation over React, we've eliminated the 'AI-latency gap'. Our platform ensures that emotional nuances—tone, breath, and silence—are transmitted without the 2-3 second delay typical of HLS or RTMP streaming."

### **2. How do you handle scalability?**
> "Our Mesh architecture is optimized for small, intimate 'Empathy Circles'. For larger groups, the signaling layer (Socket.io) is distributed, and because the audio data is P2P, the server load remains remarkably low, even as the number of concurrent rooms grows."

### **3. Why is the code so 'Hook-Heavy'?**
> "Audio management in the browser is volatile. We implemented a **Strict Hook Ordering System** and **Stable Dependency Guards** in React to ensure that the microphone and signaling connections survive the complex lifecycle of a modern web application without crashing or causing infinite loops."

---

## 📂 Key File Structure
*   `src/hooks/useMeetingRoom.ts`: The "Brain" of the communication layer. Manages WebRTC peers, local streams, and Socket.io.
*   `src/pages/ListeningRoomPage.tsx`: The minimalist, distraction-free UI designed for focused listening.
*   `backend/app/api/endpoints/sockets.py`: The signaling relay that connects global participants.

---

## 📊 Technical Highlights
*   **Safe-Autoplay Bypass**: Implemented a mandatory user interaction overlay to comply with browser audio policies.
*   **Dynamic Audio Output**: Supports real-time switching between speakers and headphones via `setSinkId`.
*   **Visual Health Indicators**: Real-time monitoring of signaling and microphone status.
