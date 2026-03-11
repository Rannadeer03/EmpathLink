import { motion } from 'framer-motion';
import {
    Clock,
    Edit2,
    Headphones,
    Save,
    Star,
    TrendingUp,
    X,
} from 'lucide-react';
import React, { useState } from 'react';
import { BADGES, CERTIFICATIONS, MOCK_USER, SESSION_HISTORY } from '../mock/data';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: d } }),
};

const EmpathyRing: React.FC<{ score: number }> = ({ score }) => {
    const r = 50;
    const circ = 2 * Math.PI * r;
    const offset = circ - (score / 100) * circ;
    return (
        <div className="relative flex items-center justify-center">
            <svg width="128" height="128" className="-rotate-90">
                <circle cx="64" cy="64" r={r} fill="none" stroke="#e0e7ff" strokeWidth="10" />
                <circle cx="64" cy="64" r={r} fill="none" stroke="url(#pGrad)" strokeWidth="10"
                    strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }} />
                <defs>
                    <linearGradient id="pGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#22C55E" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute text-center">
                <p className="text-2xl font-extrabold text-gray-900">{score}</p>
                <p className="text-[10px] text-gray-400">/100</p>
            </div>
        </div>
    );
};

const UserProfilePage: React.FC = () => {
    const [editing, setEditing] = useState(false);
    const [displayName, setDisplayName] = useState(MOCK_USER.displayName);
    const [language, setLanguage] = useState(MOCK_USER.language);
    const [tempName, setTempName] = useState(displayName);
    const [tempLang, setTempLang] = useState(language);

    const saveEdit = () => {
        setDisplayName(tempName);
        setLanguage(tempLang);
        setEditing(false);
    };

    const cancelEdit = () => {
        setTempName(displayName);
        setTempLang(language);
        setEditing(false);
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
            {/* Profile hero */}
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Cover */}
                <div className="h-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800" />
                <div className="px-6 pb-6 -mt-12 flex flex-col sm:flex-row items-start sm:items-end gap-5">
                    {/* Avatar */}
                    <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center text-white text-xl font-extrabold flex-shrink-0"
                        style={{ background: MOCK_USER.avatarColor }}>
                        {MOCK_USER.initials}
                    </div>
                    <div className="flex-1">
                        {editing ? (
                            <div className="flex flex-col sm:flex-row gap-2 mt-2">
                                <input value={tempName} onChange={e => setTempName(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                                <select value={tempLang} onChange={e => setTempLang(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
                                    {['English', 'Hindi', 'Tamil', 'Spanish', 'French'].map(l => <option key={l}>{l}</option>)}
                                </select>
                                <button onClick={saveEdit} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors">
                                    <Save size={14} /> Save
                                </button>
                                <button onClick={cancelEdit} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 transition-colors">
                                    <X size={14} /> Cancel
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3 mt-3">
                                <div>
                                    <h1 className="text-xl font-extrabold text-gray-900">{displayName}</h1>
                                    <p className="text-sm text-gray-500">{MOCK_USER.email} · {language}</p>
                                </div>
                                <button onClick={() => setEditing(true)}
                                    className="ml-1 flex items-center gap-1 text-xs text-indigo-600 font-semibold hover:underline">
                                    <Edit2 size={12} /> Edit
                                </button>
                            </div>
                        )}
                    </div>
                    {/* Stats */}
                    <div className="flex gap-4 flex-shrink-0">
                        {[
                            { label: 'Sessions', value: MOCK_USER.sessionsAttended, icon: Headphones },
                            { label: 'Streak', value: `${MOCK_USER.streak}d`, icon: TrendingUp },
                            { label: 'Credits', value: MOCK_USER.listeningCredits, icon: Star },
                        ].map(stat => (
                            <div key={stat.label} className="text-center">
                                <stat.icon size={14} className="text-indigo-400 mx-auto mb-0.5" />
                                <p className="text-lg font-extrabold text-gray-900">{stat.value}</p>
                                <p className="text-[10px] text-gray-400">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Empathy score */}
                <motion.div custom={0.1} variants={fadeUp} initial="hidden" animate="visible"
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col items-center gap-3">
                    <h2 className="font-bold text-gray-900 w-full">Empathy Score</h2>
                    <EmpathyRing score={MOCK_USER.empathyScore} />
                    <div className="w-full space-y-2 mt-2">
                        {[
                            { label: 'Listening Quality', pct: 88 },
                            { label: 'Feedback Quality', pct: 76 },
                            { label: 'Respect & Safety', pct: 95 },
                        ].map(bar => (
                            <div key={bar.label}>
                                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                    <span>{bar.label}</span><span className="font-semibold">{bar.pct}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-1.5">
                                    <div className="h-1.5 rounded-full bg-indigo-500" style={{ width: `${bar.pct}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Badges */}
                <motion.div custom={0.2} variants={fadeUp} initial="hidden" animate="visible"
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-bold text-gray-900 mb-4">Badges</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {BADGES.map(b => (
                            <div key={b.id}
                                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl text-center transition-all ${b.earned ? 'bg-indigo-50 hover:bg-indigo-100' : 'bg-gray-50 opacity-40'}`}
                                title={b.description}>
                                <span className="text-2xl">{b.icon}</span>
                                <p className="text-[10px] font-medium text-gray-700 leading-tight">{b.name}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Certifications */}
                <motion.div custom={0.3} variants={fadeUp} initial="hidden" animate="visible"
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-bold text-gray-900 mb-4">Certifications</h2>
                    <div className="space-y-3">
                        {CERTIFICATIONS.map(c => (
                            <div key={c.id} className={`rounded-xl p-4 border ${c.earned ? 'border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50' : 'border-dashed border-gray-200'}`}>
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold ${c.earned ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                        L{c.level}
                                    </div>
                                    <div className="flex-1">
                                        <p className={`text-sm font-bold ${c.earned ? 'text-gray-900' : 'text-gray-400'}`}>{c.title}</p>
                                        <p className="text-xs text-gray-400">{c.earned ? `Earned on ${c.date}` : 'Complete courses to unlock'}</p>
                                    </div>
                                    {c.earned && <Star size={16} className="text-amber-400 fill-amber-400 flex-shrink-0" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Empathy Passport */}
            <motion.div custom={0.35} variants={fadeUp} initial="hidden" animate="visible"
                className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 rounded-2xl p-6 text-white overflow-hidden relative">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)' }} />
                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">🔏</span>
                            <h2 className="font-extrabold text-lg">Empathy Passport</h2>
                            <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold border border-emerald-400/30">VERIFIED</span>
                        </div>
                        <p className="text-indigo-200 text-sm mb-4">Cryptographically signed certificate of your listening ability — portable, peer-verified, and shareable.</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                                { label: 'Level', value: 'L2 Listener' },
                                { label: 'Sessions', value: MOCK_USER.sessionsAttended },
                                { label: 'Peer Verifications', value: 12 },
                                { label: 'Issued', value: 'Mar 8, 2026' },
                            ].map(item => (
                                <div key={item.label} className="bg-white/10 rounded-xl p-3">
                                    <p className="text-lg font-extrabold">{item.value}</p>
                                    <p className="text-[10px] text-indigo-300">{item.label}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="text-[10px] text-indigo-400 font-mono bg-white/5 px-2 py-1 rounded">sig: a3f9...8c2d · issuer: empathlink-facilitator#007</span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                        <button className="bg-white text-indigo-700 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors">
                            Share Passport 🔗
                        </button>
                        <button className="bg-white/10 text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-white/20 transition-colors border border-white/20">
                            Download PDF
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Session history */}
            <motion.div custom={0.4} variants={fadeUp} initial="hidden" animate="visible"
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 sm:px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                    <Clock size={16} className="text-indigo-500" />
                    <h2 className="font-bold text-gray-900">Session History</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-xs text-gray-400 uppercase tracking-wider">
                                <th className="px-5 py-3 text-left font-semibold">Session</th>
                                <th className="px-4 py-3 text-left font-semibold">Date</th>
                                <th className="px-4 py-3 text-left font-semibold">Duration</th>
                                <th className="px-4 py-3 text-left font-semibold">Role</th>
                                <th className="px-4 py-3 text-right font-semibold">Credits</th>
                                <th className="px-5 py-3 text-right font-semibold">Empathy</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {SESSION_HISTORY.map(h => (
                                <tr key={h.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-5 py-3 font-medium text-gray-800">{h.title}</td>
                                    <td className="px-4 py-3 text-gray-400">{h.date}</td>
                                    <td className="px-4 py-3 text-gray-500">{h.duration}</td>
                                    <td className="px-4 py-3">
                                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${h.role === 'Listener' ? 'bg-indigo-50 text-indigo-600'
                                            : h.role === 'Speaker' ? 'bg-emerald-50 text-emerald-600'
                                                : 'bg-purple-50 text-purple-600'}`}>
                                            {h.role}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right font-semibold text-emerald-600">+{h.credits}</td>
                                    <td className="px-5 py-3 text-right font-semibold text-indigo-500">+{h.empathyGained}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default UserProfilePage;
