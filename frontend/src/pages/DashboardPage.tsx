import { motion } from 'framer-motion';
import {
    Award, ChevronRight, Clock, Flame, Headphones, Star, Users, Zap,
} from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OnboardingModal from '../components/OnboardingModal';
import {
    BADGES, CERTIFICATIONS, EMPATHY_TRENDS, MOCK_USER, SESSION_HISTORY, UPCOMING_SESSIONS,
} from '../mock/data';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: d } }),
};

const EmpathyGauge: React.FC<{ score: number }> = ({ score }) => {
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    return (
        <div className="flex flex-col items-center">
            <svg width="140" height="140" className="-rotate-90">
                <circle cx="70" cy="70" r={radius} fill="none" stroke="#e0e7ff" strokeWidth="12" />
                <circle cx="70" cy="70" r={radius} fill="none"
                    stroke="url(#empathyGrad)" strokeWidth="12"
                    strokeDasharray={circumference} strokeDashoffset={offset}
                    strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
                <defs>
                    <linearGradient id="empathyGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#22C55E" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="text-center -mt-20">
                <p className="text-3xl font-extrabold text-gray-900">{score}</p>
                <p className="text-xs text-gray-400 font-medium">/ 100</p>
            </div>
        </div>
    );
};

const MiniChart: React.FC = () => {
    const max = Math.max(...EMPATHY_TRENDS.map(d => d.score));
    const min = Math.min(...EMPATHY_TRENDS.map(d => d.score));
    const h = 48; const w = 180;
    const pts = EMPATHY_TRENDS.map((d, i) => {
        const x = (i / (EMPATHY_TRENDS.length - 1)) * w;
        const y = h - ((d.score - min) / (max - min + 1)) * h;
        return `${x},${y}`;
    }).join(' ');
    return (
        <svg width={w} height={h + 4} className="overflow-visible">
            <polyline points={pts} fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {EMPATHY_TRENDS.map((d, i) => {
                const x = (i / (EMPATHY_TRENDS.length - 1)) * w;
                const y = h - ((d.score - min) / (max - min + 1)) * h;
                return <circle key={i} cx={x} cy={y} r={3} fill="#6366F1" />;
            })}
        </svg>
    );
};

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const earnedBadges = BADGES.filter(b => b.earned);
    const [showOnboarding, setShowOnboarding] = useState(
        localStorage.getItem('onboarding_done') !== 'true'
    );

    return (
        <>
            {showOnboarding && <OnboardingModal onClose={() => setShowOnboarding(false)} />}
            <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
                {/* Welcome banner */}
                <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
                    className="rounded-2xl p-6 text-white flex items-center justify-between overflow-hidden relative"
                    style={{ background: 'linear-gradient(135deg, #4F46E5, #6366F1, #818CF8)' }}>
                    <div className="relative z-10">
                        <p className="text-indigo-200 text-sm font-medium">Good morning 👋</p>
                        <h1 className="text-2xl font-extrabold mt-0.5">Welcome back, Alex!</h1>
                        <p className="text-indigo-200 text-sm mt-1">You have <span className="text-white font-semibold">3 sessions</span> today</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 relative z-10">
                        <div className="bg-white/20 rounded-2xl px-5 py-3 text-center backdrop-blur-sm">
                            <p className="text-2xl font-extrabold">{MOCK_USER.streak}</p>
                            <div className="flex items-center gap-1 text-xs text-indigo-200"><Flame size={12} /> day streak</div>
                        </div>
                        <div className="bg-white/20 rounded-2xl px-5 py-3 text-center backdrop-blur-sm">
                            <p className="text-2xl font-extrabold">{MOCK_USER.listeningCredits}</p>
                            <div className="flex items-center gap-1 text-xs text-indigo-200"><Zap size={12} /> credits</div>
                        </div>
                    </div>
                    <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10" />
                    <div className="absolute -right-4 -bottom-12 w-56 h-56 rounded-full bg-white/5" />
                </motion.div>

                {/* Metrics bar */}
                <motion.div custom={0.05} variants={fadeUp} initial="hidden" animate="visible"
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Platform Metrics (Mock)</p>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                        {[
                            { label: 'Listening Completion', value: '87%', good: true },
                            { label: 'Cert Pass Rate (1st try)', value: '68%', good: true },
                            { label: 'Speaker NPS', value: '79', good: true },
                            { label: 'Interruption Attempts', value: '↓ 12%', good: true },
                            { label: 'Token Redemption', value: '82%', good: true },
                        ].map(m => (
                            <div key={m.label} className="text-center">
                                <p className="text-xl font-extrabold text-indigo-600">{m.value}</p>
                                <p className="text-[10px] text-gray-400 mt-0.5">{m.label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Stats row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Listening Credits', value: MOCK_USER.listeningCredits, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
                        { label: 'Sessions Attended', value: MOCK_USER.sessionsAttended, icon: Headphones, color: 'text-indigo-500', bg: 'bg-indigo-50' },
                        { label: 'Badges Earned', value: earnedBadges.length, icon: Award, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                        { label: 'Avg. Session', value: '42 min', icon: Clock, color: 'text-sky-500', bg: 'bg-sky-50' },
                    ].map((stat, i) => (
                        <motion.div key={stat.label} custom={0.1 * i} variants={fadeUp} initial="hidden" animate="visible"
                            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                                <stat.icon size={20} className={stat.color} />
                            </div>
                            <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Main grid */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Empathy score + chart */}
                    <motion.div custom={0.2} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-bold text-gray-900">Empathy Score</h2>
                            <span className="text-xs bg-emerald-50 text-emerald-600 font-semibold px-2 py-1 rounded-full">+5 this week</span>
                        </div>
                        <EmpathyGauge score={MOCK_USER.empathyScore} />
                        <div className="mt-4">
                            <p className="text-xs text-gray-400 mb-2">7-day trend</p>
                            <MiniChart />
                        </div>
                    </motion.div>

                    {/* Upcoming sessions */}
                    <motion.div custom={0.3} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm lg:col-span-2">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-bold text-gray-900">Upcoming Sessions</h2>
                            <button onClick={() => navigate('/room')} className="text-xs text-indigo-600 font-semibold hover:underline flex items-center gap-1">
                                View all <ChevronRight size={14} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {UPCOMING_SESSIONS.map((s) => (
                                <div key={s.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                                            <Users size={16} className="text-indigo-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-900">{s.title}</p>
                                            <p className="text-xs text-gray-400">{s.participants} participants · {s.language} · {s.time}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${s.type === 'Public' ? 'bg-emerald-50 text-emerald-600' : s.type === 'Private' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>{s.type}</span>
                                        <button onClick={() => navigate('/room')}
                                            className="opacity-0 group-hover:opacity-100 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-medium transition-opacity">
                                            Join
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom row */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Badges */}
                    <motion.div custom={0.4} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="font-bold text-gray-900 mb-4">Recent Badges</h2>
                        <div className="grid grid-cols-3 gap-3">
                            {BADGES.map(b => (
                                <div key={b.id} className={`flex flex-col items-center gap-1 p-2 rounded-xl ${b.earned ? 'bg-indigo-50' : 'bg-gray-50 opacity-40'}`} title={b.description}>
                                    <span className="text-2xl">{b.icon}</span>
                                    <p className="text-[10px] text-center font-medium text-gray-700 leading-tight">{b.name}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications */}
                    <motion.div custom={0.5} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="font-bold text-gray-900 mb-4">Certifications</h2>
                        <div className="space-y-3">
                            {CERTIFICATIONS.map(c => (
                                <div key={c.id} className={`flex items-center gap-3 p-3 rounded-xl border ${c.earned ? 'border-indigo-100 bg-indigo-50' : 'border-dashed border-gray-200'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${c.earned ? 'bg-indigo-600' : 'bg-gray-300'}`}>L{c.level}</div>
                                    <div>
                                        <p className={`text-sm font-semibold ${c.earned ? 'text-gray-900' : 'text-gray-400'}`}>{c.title}</p>
                                        <p className="text-xs text-gray-400">{c.earned ? `Earned ${c.date}` : 'Not yet earned'}</p>
                                    </div>
                                    {c.earned && <Star size={14} className="text-amber-400 ml-auto fill-amber-400" />}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Recent activity */}
                    <motion.div custom={0.6} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="font-bold text-gray-900 mb-4">Recent Activity</h2>
                        <div className="space-y-3">
                            {SESSION_HISTORY.slice(0, 4).map(h => (
                                <div key={h.id} className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-800 truncate max-w-[160px]">{h.title}</p>
                                        <p className="text-xs text-gray-400">{h.date} · {h.role}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-semibold text-emerald-600">+{h.credits} cr</p>
                                        <p className="text-xs text-indigo-500">+{h.empathyGained} pts</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

export default DashboardPage;
