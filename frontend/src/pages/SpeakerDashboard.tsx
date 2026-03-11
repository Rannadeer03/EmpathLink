import React, { useState } from 'react';
import { 
    Plus, 
    Calendar, 
    BarChart3, 
    Shield, 
    MoreVertical, 
    Play, 
    Settings,
    Users,
    MessageCircle,
    Globe,
    AlertCircle,
    ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import SessionCreateWizard from '../components/speaker/SessionCreateWizard';
import { useAppSelector } from '../hooks';
import { meetingsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const SpeakerDashboard: React.FC = () => {
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [meetings, setMeetings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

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

    const handleCreateSession = async (data: any) => {
        if (!user?.id) return;
        
        try {
            console.log('Creating real meeting:', data);
            const response = await meetingsAPI.createMeeting(user.id, data);
            const meeting = response.data;
            setIsWizardOpen(false);
            navigate(`/room/${meeting.id}`);
        } catch (error) {
            console.error('Failed to create meeting:', error);
            alert('Failed to create meeting. Please try again.');
        }
    };

    return (
        <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
            {/* Wizard Portal */}
            {isWizardOpen && (
                <SessionCreateWizard 
                    onClose={() => setIsWizardOpen(false)} 
                    onComplete={handleCreateSession}
                />
            )}

            {/* Action Bar / Hero */}
            <div className="flex flex-col md:flex-row gap-6">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => setIsWizardOpen(true)}
                    className="flex-1 rounded-3xl bg-indigo-600 p-8 text-white shadow-xl flex flex-col justify-between group cursor-pointer"
                >
                    <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                            <Plus size={24} strokeWidth={3} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">Create a Session</h2>
                            <p className="text-indigo-100/70 text-sm">Host a new listening circle and start making an impact.</p>
                        </div>
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-sm font-bold group-hover:translate-x-2 transition-transform">
                        Launch Creation Wizard <ArrowRight size={16} />
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex-1 rounded-3xl bg-white border border-gray-100 p-8 shadow-sm flex flex-col justify-between"
                >
                    <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <BarChart3 size={24} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">7.8/10</h2>
                            <p className="text-gray-500 text-sm">Average Empathy Rating from your last 5 sessions.</p>
                        </div>
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-sm font-bold text-indigo-600 cursor-pointer hover:underline">
                        View Detailed Analytics <ArrowRight size={16} />
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upcoming Sessions List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <Calendar size={20} className="text-indigo-600" />
                            Upcoming Circles
                        </h2>
                        <button className="text-sm font-semibold text-indigo-600 hover:underline">View History</button>
                    </div>
                    
                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                            </div>
                        ) : meetings.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-8 text-center text-gray-500 text-sm">
                                No meetings found. Create one to get started!
                            </div>
                        ) : (
                            meetings.map((session) => (
                                <div key={session.id} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center justify-between hover:shadow-md transition-shadow">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                                            <MessageCircle size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{session.title}</h3>
                                            <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                                                <span className="flex items-center gap-1"><Users size={12}/> Active</span>
                                                <span className="flex items-center gap-1"><Globe size={12}/> {session.language || 'English'}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button 
                                            onClick={() => navigate(`/room/${session.id}`)}
                                            className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all"
                                        >
                                            <Play size={18} fill="currentColor" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-gray-900">
                                            <MoreVertical size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Quick Tools Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-3 cursor-pointer hover:bg-white hover:shadow-sm transition-all">
                            <Shield size={20} className="text-green-600" />
                            <h4 className="font-bold text-sm text-gray-900">Safety Settings</h4>
                            <p className="text-[10px] text-gray-500">Auto-mute & Phrase flags</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-3 cursor-pointer hover:bg-white hover:shadow-sm transition-all">
                            <Users size={20} className="text-indigo-600" />
                            <h4 className="font-bold text-sm text-gray-900">Community</h4>
                            <p className="text-[10px] text-gray-500">Engagement & Feedback</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-3 cursor-pointer hover:bg-white hover:shadow-sm transition-all">
                            <Settings size={20} className="text-gray-600" />
                            <h4 className="font-bold text-sm text-gray-900">Preferences</h4>
                            <p className="text-[10px] text-gray-500">Audio & Transcription</p>
                        </div>
                    </div>
                </div>

                {/* Sidebar Right */}
                <div className="space-y-8">
                    {/* Facilitator Status */}
                    <section className="bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                        <div className="relative z-10 flex flex-col gap-4">
                            <div className="px-3 py-1 rounded-full bg-white/20 w-fit text-[10px] font-bold uppercase tracking-wider">
                                Pro Facilitator
                            </div>
                            <h3 className="text-lg font-bold">You're making a difference!</h3>
                            <p className="text-sm text-indigo-200">
                                Your recent sessions helped 42 new students find their voice.
                            </p>
                            <button className="mt-2 w-full py-3 bg-white text-indigo-900 rounded-xl text-sm font-bold shadow-md hover:bg-indigo-50 transition-all">
                                Check Achievements
                            </button>
                        </div>
                        <Users size={120} className="absolute bottom-[-10%] right-[-10%] text-white/5" />
                    </section>

                    {/* Support & Resources */}
                    <section className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                             <AlertCircle size={18} className="text-red-500" />
                             Support Tools
                        </h2>
                        <div className="space-y-2">
                            <button className="w-full p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold text-left hover:bg-red-100 transition-colors">
                                Crisis Hotline Lookup
                            </button>
                            <button className="w-full p-3 rounded-xl bg-gray-50 text-gray-700 text-xs font-bold text-left hover:bg-gray-200 transition-colors">
                                Facilitation Best Practices
                            </button>
                            <button className="w-full p-3 rounded-xl bg-gray-50 text-gray-700 text-xs font-bold text-left hover:bg-gray-200 transition-colors">
                                Host Onboarding Guide
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default SpeakerDashboard;
