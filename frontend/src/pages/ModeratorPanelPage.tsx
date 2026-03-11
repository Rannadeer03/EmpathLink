import { motion } from 'framer-motion';
import {
    Activity,
    AlertTriangle, CheckCircle,
    Eye,
    Flag,
    Pause, Play,
    Shield,
    TrendingUp,
    Users,
} from 'lucide-react';
import React, { useState } from 'react';
import {
    ACTIVE_SESSIONS_ADMIN, EMPATHY_TRENDS,
    FLAGGED_ITEMS,
} from '../mock/data';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: d } }),
};

const MiniBarChart: React.FC = () => {
    const max = Math.max(...EMPATHY_TRENDS.map(d => d.score));
    return (
        <div className="flex items-end gap-1.5 h-16">
            {EMPATHY_TRENDS.map((d, i) => {
                const h = (d.score / max) * 100;
                return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <motion.div
                            initial={{ height: 0 }} animate={{ height: `${h}%` }}
                            transition={{ duration: 0.6, delay: i * 0.08 }}
                            className="w-full rounded-t-sm bg-indigo-500 opacity-80"
                        />
                        <span className="text-[10px] text-gray-400">{d.day.charAt(0)}</span>
                    </div>
                );
            })}
        </div>
    );
};

const ModeratorPanelPage: React.FC = () => {
    const [flagged, setFlagged] = useState(FLAGGED_ITEMS);
    const [sessions, setSessions] = useState(ACTIVE_SESSIONS_ADMIN);

    const resolve = (id: string) =>
        setFlagged(prev => prev.map(f => f.id === id ? { ...f, status: 'resolved' } : f));

    const togglePause = (id: string) =>
        setSessions(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'active' ? 'paused' : 'active' } : s));

    const pendingCount = flagged.filter(f => f.status === 'pending').length;

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
            {/* Header */}
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                        <Shield size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-gray-900">Moderator Panel</h1>
                        <p className="text-sm text-gray-400">Monitor sessions, handle flags, and ensure community safety</p>
                    </div>
                </div>
            </motion.div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Active Sessions', value: sessions.filter(s => s.status === 'active').length, icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: 'Users Online', value: 142, icon: Users, color: 'text-indigo-500', bg: 'bg-indigo-50' },
                    { label: 'Pending Flags', value: pendingCount, icon: Flag, color: 'text-red-500', bg: 'bg-red-50' },
                    { label: 'Resolved Today', value: 8, icon: CheckCircle, color: 'text-sky-500', bg: 'bg-sky-50' },
                ].map((s, i) => (
                    <motion.div key={s.label} custom={0.08 * i} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                        <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                            <s.icon size={20} className={s.color} />
                        </div>
                        <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Flagged content */}
                <motion.div custom={0.2} variants={fadeUp} initial="hidden" animate="visible"
                    className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
                        <AlertTriangle size={16} className="text-red-500" />
                        <h2 className="font-bold text-gray-900">Flagged Content</h2>
                        {pendingCount > 0 && (
                            <span className="ml-auto text-xs bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">{pendingCount} pending</span>
                        )}
                    </div>
                    <div className="divide-y divide-gray-50">
                        {flagged.map(f => (
                            <div key={f.id} className={`flex items-start justify-between px-5 py-4 gap-4 ${f.status === 'resolved' ? 'opacity-50' : ''}`}>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${f.severity === 'High' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                                            {f.severity}
                                        </span>
                                        <span className="text-xs text-gray-400">{f.type}</span>
                                    </div>
                                    <p className="text-sm font-semibold text-gray-900 truncate">{f.session}</p>
                                    <p className="text-xs text-gray-400">User: {f.user} · {f.time}</p>
                                </div>
                                {f.status === 'pending' ? (
                                    <div className="flex gap-1.5 flex-shrink-0">
                                        <button onClick={() => resolve(f.id)} className="text-xs px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 font-semibold hover:bg-emerald-100 transition-colors">Resolve</button>
                                        <button className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition-colors">Mute</button>
                                        <button className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 transition-colors">Remove</button>
                                    </div>
                                ) : (
                                    <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1 flex-shrink-0"><CheckCircle size={12} /> Resolved</span>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Empathy trend + sessions */}
                <div className="space-y-5">
                    <motion.div custom={0.3} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp size={16} className="text-indigo-500" />
                            <h2 className="font-bold text-gray-900 text-sm">Platform Empathy Trend</h2>
                        </div>
                        <MiniBarChart />
                        <p className="text-xs text-gray-400 mt-2 text-center">Overall platform average (7-day)</p>
                    </motion.div>

                    <motion.div custom={0.4} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100">
                            <h2 className="font-bold text-gray-900 text-sm">Active Sessions</h2>
                        </div>
                        <div className="divide-y divide-gray-50">
                            {sessions.map(s => (
                                <div key={s.id} className="px-4 py-3 flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-gray-800 truncate">{s.title}</p>
                                        <p className="text-xs text-gray-400">{s.participants} users · {s.duration}</p>
                                        {s.flagged > 0 && <span className="text-[10px] text-red-500 font-semibold">⚑ {s.flagged} flag</span>}
                                    </div>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                        <span className={`w-2 h-2 rounded-full ${s.status === 'active' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                                        <button
                                            onClick={() => togglePause(s.id)}
                                            className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                                            title={s.status === 'active' ? 'Pause' : 'Resume'}
                                        >
                                            {s.status === 'active' ? <Pause size={12} className="text-gray-600" /> : <Play size={12} className="text-gray-600" />}
                                        </button>
                                        <button className="w-7 h-7 rounded-lg bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center transition-colors" title="View">
                                            <Eye size={12} className="text-indigo-600" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ModeratorPanelPage;
