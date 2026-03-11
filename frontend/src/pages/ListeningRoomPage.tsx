import { AnimatePresence, motion } from 'framer-motion';
import {
    MessageSquare,
    MicOff,
    Send,
    Users,
    Zap,
    Volume2,
    Settings,
    Activity,
    Wifi
} from 'lucide-react';
import React, { useCallback, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useMeetingRoom } from '../hooks/useMeetingRoom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';


const ListeningRoomPage: React.FC = () => {
    // 1. ALL HOOKS AT THE TOP
    const { id } = useParams<{ id: string }>();
    const user = useSelector((state: RootState) => state.auth.user);
    
    // Primary custom hook
    const { 
        participants, 
        messages: roomMessages, 
        isMuted,
        isMicAllowed,
        hasInteracted,
        isConnected,
        language,
        availableOutputs,
        selectedOutputId,
        setAudioOutput,
        toggleMute,
        changeLanguage,
        sendMessage: sendSocketMessage,
        handleInteraction
    } = useMeetingRoom(id, user?.id, user?.role);
    
    // Local state hooks
    const [chatMsg, setChatMsg] = useState('');
    const [showSettings, setShowSettings] = useState(false);

    // 2. DIAGNOSTIC LOGS
    useEffect(() => {
        console.log(`[Page] ListeningRoomPage mounted. Room ID: ${id}, User: ${user?.display_name}`);
        return () => console.log(`[Page] ListeningRoomPage unmounted. Room ID: ${id}`);
    }, [id, user]);

    // 3. CALLBACKS
    const safeToggleMute = useCallback(() => {
        if (!hasInteracted) handleInteraction();
        toggleMute();
    }, [hasInteracted, handleInteraction, toggleMute]);

    const sendMessage = useCallback(() => {
        if (!chatMsg.trim()) return;
        sendSocketMessage(chatMsg, {
            name: user?.display_name || 'User',
            initials: (user?.display_name || 'U').substring(0, 2).toUpperCase(),
            color: '#6366F1'
        });
        setChatMsg('');
    }, [chatMsg, sendSocketMessage, user]);

    return (
        <div className="h-full flex flex-col lg:flex-row gap-0 overflow-hidden bg-gray-50">
            {/* Main area */}
            <div className="flex-1 flex flex-col overflow-y-auto">
                {/* Room header */}
                <div className="px-6 py-6 border-b border-gray-200 bg-white flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
                            <Users size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-gray-900">Meeting Room</h1>
                            <div className="flex items-center gap-3">
                                <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
                                    {isConnected ? 'Signaling Active' : 'Connecting...'}
                                </p>
                                <span className="text-gray-200">|</span>
                                <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${isMicAllowed ? 'bg-indigo-500' : 'bg-red-500'}`} />
                                    {isMicAllowed ? 'Mic Ready' : 'Mic Blocked'}
                                </p>
                                {participants.length > 0 && (
                                    <>
                                        <span className="text-gray-200">|</span>
                                        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                                            <Wifi size={10} className="text-emerald-500" />
                                            {participants.length} Others
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <select 
                            value={language}
                            onChange={(e) => changeLanguage(e.target.value)}
                            className="text-xs font-bold border-none bg-gray-100 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer"
                        >
                            <option value="English">Speaking: English</option>
                            <option value="Hindi">Speaking: Hindi</option>
                            <option value="Spanish">Speaking: Spanish</option>
                            <option value="Multilingual">Speaking: Multilingual</option>
                        </select>
                        
                        <button 
                            onClick={() => setShowSettings(!showSettings)}
                            className={`p-2.5 rounded-xl transition-all ${showSettings ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                        >
                            <Settings size={18} />
                        </button>
                    </div>
                </div>

                {/* Main Visualizer Area */}
                <div className="flex-1 flex items-center justify-center p-8 relative">
                    {/* Settings Overlay */}
                    <AnimatePresence>
                        {showSettings && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                className="absolute top-4 right-8 z-10 w-72 bg-white rounded-3xl shadow-2xl border border-gray-100 p-6"
                            >
                                <h3 className="text-sm font-black text-gray-900 mb-4 uppercase tracking-wider flex items-center gap-2">
                                    <Volume2 size={16} className="text-indigo-600" />
                                    Speaker Select
                                </h3>
                                
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">Audio Output</label>
                                        <select 
                                            value={selectedOutputId}
                                            onChange={(e) => setAudioOutput(e.target.value)}
                                            className="w-full text-xs font-bold bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500"
                                        >
                                            <option value="default">Default Speaker</option>
                                            {availableOutputs.map(device => (
                                                <option key={device.deviceId} value={device.deviceId}>
                                                    {device.label}
                                                </option>
                                            ))}
                                        </select>
                                        <p className="text-[9px] text-gray-400 mt-2 italic font-medium leading-tight">
                                            * Choose where you want to hear other participants.
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-gray-50">
                                        <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase">
                                            <span>Network Health</span>
                                            <div className="flex gap-0.5">
                                                <div className={`w-1 h-3 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-gray-200'}`} />
                                                <div className={`w-1 h-3 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-gray-200'}`} />
                                                <div className={`w-1 h-4 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-gray-200'}`} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                        {participants.map(p => (
                            <div key={p.user_id} className="flex flex-col items-center gap-4">
                                <div className="relative group">
                                    <div 
                                        className={`w-24 h-24 rounded-[32px] flex items-center justify-center text-white font-black text-2xl shadow-xl transition-all duration-300 ${p.isSpeaking ? 'scale-110 ring-4 ring-emerald-400 ring-offset-4' : 'hover:scale-105'}`}
                                        style={{ background: p.color || '#6366F1' }}
                                    >
                                        {p.initials}
                                        {p.isSpeaking && (
                                            <div className="absolute -bottom-2 bg-emerald-500 text-white text-[10px] px-3 py-1 rounded-full font-black shadow-lg animate-bounce">
                                                SPEAKING
                                            </div>
                                        )}
                                    </div>
                                    {p.user_id === user?.id && isMuted && (
                                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-2xl bg-red-500 text-white flex items-center justify-center shadow-lg">
                                            <MicOff size={16} />
                                        </div>
                                    )}
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-bold text-gray-900">{p.name || 'Anonymous'}</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{p.role}</p>
                                </div>
                            </div>
                        ))}
                        
                        {participants.length === 0 && (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white/50 rounded-[40px] border-2 border-dashed border-gray-200">
                                <Activity size={40} className="text-gray-300 mb-4 animate-pulse" />
                                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Waiting for participants...</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Controls */}
                <div className="p-8 border-t border-gray-100 bg-white flex justify-center">
                    <div className="bg-gray-900 rounded-[32px] p-2 flex items-center gap-2 shadow-2xl">
                        <button 
                            onClick={safeToggleMute}
                            disabled={!isMicAllowed}
                            className={`flex items-center gap-3 px-8 py-4 rounded-[24px] font-black text-sm transition-all ${!isMicAllowed ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : isMuted ? 'bg-red-500 text-white' : 'bg-white text-gray-900 hover:bg-gray-100'}`}
                        >
                            {isMuted ? <MicOff size={20} /> : <Zap size={20} fill="currentColor" />}
                            {isMuted ? 'UNMUTE MIC' : 'MUTE MIC'}
                        </button>
                        
                        <div className="h-8 w-px bg-white/10 mx-2" />
                        
                        <button 
                            onClick={() => window.history.back()}
                            className="px-8 py-4 bg-transparent text-white/50 hover:text-white font-black text-sm transition-all"
                        >
                            LEAVE ROOM
                        </button>
                    </div>
                </div>
            </div>

            {/* Chat sidebar */}
            <div className="lg:w-80 flex flex-col bg-white border-l border-gray-100 flex-shrink-0">
                <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                            <MessageSquare size={16} />
                        </div>
                        <span className="text-sm font-black text-gray-900 uppercase tracking-wider">Chat</span>
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <AnimatePresence initial={false}>
                        {roomMessages.map((m, idx) => (
                            <motion.div 
                                key={m.id || idx} 
                                initial={{ opacity: 0, x: 20 }} 
                                animate={{ opacity: 1, x: 0 }} 
                                className="flex flex-col gap-1.5"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-lg flex items-center justify-center text-white text-[8px] font-black" style={{ background: m.color || '#6366F1' }}>
                                        {m.initials}
                                    </div>
                                    <span className="text-[10px] font-black text-gray-400 uppercase">{m.sender}</span>
                                    <span className="text-[8px] text-gray-300 font-bold ml-auto">{m.time}</span>
                                </div>
                                <div className="bg-gray-50 rounded-2xl rounded-tl-none p-3 text-sm text-gray-700 font-medium">
                                    {m.text}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                    <div className="relative">
                        <input 
                            className="w-full text-sm bg-white border-none rounded-2xl pl-4 pr-12 py-4 shadow-sm focus:ring-2 focus:ring-indigo-500 font-medium"
                            placeholder="Type a message..."
                            value={chatMsg} 
                            onChange={e => setChatMsg(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && sendMessage()} 
                        />
                        <button 
                            onClick={sendMessage}
                            className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Final Interaction Overlay */}
            {!hasInteracted && isConnected && (
                <div 
                    className="fixed inset-0 z-50 bg-gray-900/90 backdrop-blur-md flex items-center justify-center p-6"
                    onClick={handleInteraction}
                >
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-[40px] p-12 text-center max-w-sm shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-20 h-20 rounded-3xl bg-indigo-600 flex items-center justify-center text-white mx-auto mb-8 shadow-xl shadow-indigo-100">
                            <Zap size={40} fill="white" />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 mb-4">Ready to Connect?</h2>
                        <p className="text-gray-500 font-medium mb-8 leading-relaxed">
                            To hear others in the room, please click the button below to activate audio.
                        </p>
                        <button 
                            className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-100 transition-all active:scale-95"
                            onClick={handleInteraction}
                        >
                            JOIN AUDIO
                        </button>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ListeningRoomPage;
