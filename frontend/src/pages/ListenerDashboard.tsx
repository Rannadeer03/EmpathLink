import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { meetingsAPI } from '../services/api';
import { 
    Play, 
    Headphones, 
    BookOpen, 
    ArrowRight,
    Star,
    MessageSquare,
    Zap,
    Users
} from 'lucide-react';
import { motion } from 'framer-motion';

const ListenerDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [meetings, setMeetings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Mock data for initial UI
    const [stats] = useState({
        credits: 120,
        hoursListened: 12.5,
        empathyScore: 92,
        roomsJoined: 24
    });

    useEffect(() => {
        const fetchMeetings = async () => {
            try {
                const response = await meetingsAPI.getAvailableMeetings();
                setMeetings(response.data);
            } catch (error) {
                console.error('Failed to fetch meetings:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchMeetings();
    }, []);

    return (
        <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
            {/* Hero Section / Certification Status */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white shadow-xl"
            >
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 w-fit text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                            <Star size={12} fill="currentColor" />
                            Listener Status: Level 0
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                            Continue Your Journey
                        </h1>
                        <p className="text-indigo-100/80 max-w-md">
                            Finish your certification to unlock public listening rooms and start earning rewards.
                        </p>
                    </div>
                    <button 
                        onClick={() => navigate('/certify')}
                        className="flex items-center gap-2 px-6 py-4 bg-white text-indigo-600 rounded-2xl font-bold shadow-lg hover:bg-indigo-50 transition-all transform hover:scale-105 active:scale-95 group"
                    >
                        <Play size={18} fill="currentColor" />
                        Start Training
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
                {/* Progress bar */}
                <div className="mt-8 relative h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute h-full left-0 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.5)]" 
                    />
                </div>
                <div className="mt-2 text-xs font-semibold text-indigo-100 flex justify-between">
                    <span>Certification Progress</span>
                    <span>65% Complete</span>
                </div>
                {/* Decorative blobs */}
                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl" />
                <div className="absolute bottom-[-20%] left-[-5%] w-48 h-48 bg-violet-400/20 rounded-full blur-3xl" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Left Column (2/3) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Recommended Rooms */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                <Headphones size={20} className="text-indigo-600" />
                                Available Circles
                            </h2>
                            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group">
                                View all <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                        
                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                            </div>
                        ) : meetings.length === 0 ? (
                            <div className="bg-white border border-dashed border-gray-200 rounded-3xl p-12 text-center space-y-3">
                                <p className="text-gray-500 font-medium">No active circles right now.</p>
                                <p className="text-xs text-gray-400">Wait for a speaker to launch a "Test Meet".</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {meetings.map((meeting) => (
                                    <div key={meeting.id} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider">
                                                {meeting.category || 'Support'}
                                            </span>
                                            <div className="flex items-center gap-1 text-gray-400 text-xs">
                                                <Users size={12} />
                                                Active
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                                            {meeting.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 mb-4">{meeting.description || 'Join this listening circle and connect.'}</p>
                                        <button 
                                            onClick={() => navigate(`/room/${meeting.id}`)}
                                            className="w-full py-2 bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold hover:bg-indigo-600 hover:text-white transition-all underline-offset-4"
                                        >
                                            Join Room
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Learning Path */}
                    <section className="p-6 rounded-3xl bg-indigo-50 border border-indigo-100 flex flex-col md:flex-row gap-6 items-center">
                        <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                            <BookOpen size={32} />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h3 className="font-bold text-indigo-900">Next Lesson: Deep Reflection</h3>
                            <p className="text-sm text-indigo-700/80">Learn how to mirror emotions without mimicking words. (2 mins)</p>
                        </div>
                        <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md hover:bg-indigo-700 transition-colors">
                            Resume Lesson
                        </button>
                    </section>
                </div>

                {/* Sidebar Right Column (1/3) */}
                <div className="space-y-8">
                    {/* Stats Widget */}
                    <section className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                             <Zap size={18} className="text-orange-500" />
                             Your Impact
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
                                <span className="text-[10px] font-bold text-orange-600 uppercase">Credits</span>
                                <div className="text-2xl font-black text-orange-700">{stats.credits}</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-green-50/50 space-y-1">
                                <span className="text-[10px] font-bold text-green-600 uppercase">Avg Empathy</span>
                                <div className="text-2xl font-black text-green-700">{stats.empathyScore}%</div>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Hours Listened</span>
                                <span className="font-bold text-gray-900">{stats.hoursListened}h</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Connections Made</span>
                                <span className="font-bold text-gray-900">{stats.roomsJoined}</span>
                            </div>
                        </div>
                    </section>

                    {/* Practice Bot CTA */}
                    <section className="bg-gray-900 rounded-3xl p-6 text-white overflow-hidden relative group">
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-2">Practice Bot</h3>
                            <p className="text-sm text-gray-400 mb-4">
                                Sharpen your skills with a 5-min roleplay session.
                            </p>
                            <button className="w-full py-3 bg-white text-gray-900 rounded-xl text-sm font-bold hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2">
                                <MessageSquare size={16} />
                                Start Roleplay
                            </button>
                        </div>
                        {/* Decorative icon background */}
                        <MessageSquare size={100} className="absolute bottom-[-20%] right-[-10%] text-white/5 group-hover:rotate-12 transition-transform duration-500" />
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ListenerDashboard;
