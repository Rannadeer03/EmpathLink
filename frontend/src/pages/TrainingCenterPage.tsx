import { AnimatePresence, motion } from 'framer-motion';
import { Award, BookOpen, Bot, CheckCircle, ChevronRight, Send, Trophy, X } from 'lucide-react';
import React, { useState } from 'react';
import { CERTIFICATIONS, COURSES } from '../mock/data';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: d } }),
};

interface Course {
    id: string;
    title: string;
    icon: string;
    color: string;
    progress: number;
    lessons: number;
    duration: string;
    description: string;
    completed: boolean;
    lessons_content: {
        id: string;
        title: string;
        content: string;
        quiz: { question: string; options: string[]; answer: number };
    }[];
}

const ProgressBar: React.FC<{ pct: number; color: string }> = ({ pct, color }) => (
    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
        <div className="h-1.5 rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
    </div>
);

const CourseModal: React.FC<{ course: Course; onClose: () => void }> = ({ course, onClose }) => {
    const [lessonIdx, setLessonIdx] = useState(0);
    const [step, setStep] = useState<'lesson' | 'quiz' | 'done'>('lesson');
    const [selected, setSelected] = useState<number | null>(null);
    const [correct, setCorrect] = useState<boolean | null>(null);
    const lesson = course.lessons_content[lessonIdx];

    const handleAnswer = (i: number) => {
        setSelected(i);
        setCorrect(i === lesson.quiz.answer);
    };

    const nextLesson = () => {
        if (lessonIdx < course.lessons_content.length - 1) {
            setLessonIdx(l => l + 1);
            setStep('lesson');
            setSelected(null);
            setCorrect(null);
        } else {
            setStep('done');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between" style={{ background: `${course.color}15` }}>
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">{course.icon}</span>
                        <div>
                            <h2 className="font-extrabold text-gray-900 text-base">{course.title}</h2>
                            {step !== 'done' && <p className="text-xs text-gray-500">Lesson {lessonIdx + 1} of {course.lessons_content.length}: {lesson.title}</p>}
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1"><X size={18} /></button>
                </div>

                <div className="p-6">
                    {step === 'lesson' && (
                        <>
                            <p className="text-sm text-gray-700 leading-relaxed mb-6">{lesson.content}</p>
                            <button onClick={() => setStep('quiz')} className="btn-primary w-full">
                                Take Quiz <ChevronRight size={16} />
                            </button>
                        </>
                    )}

                    {step === 'quiz' && (
                        <>
                            <p className="text-sm font-semibold text-gray-800 mb-4">🧠 {lesson.quiz.question}</p>
                            <div className="space-y-2 mb-5">
                                {lesson.quiz.options.map((opt, i) => (
                                    <button key={i} onClick={() => handleAnswer(i)} disabled={selected !== null}
                                        className={`w-full text-left text-sm px-4 py-3 rounded-xl border transition-all ${selected === null ? 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                                            : i === lesson.quiz.answer ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold'
                                                : selected === i ? 'border-red-400 bg-red-50 text-red-600'
                                                    : 'border-gray-100 opacity-50'}`}>
                                        {opt}
                                    </button>
                                ))}
                            </div>
                            {selected !== null && (
                                <div>
                                    <p className={`text-sm font-semibold mb-4 ${correct ? 'text-emerald-600' : 'text-amber-600'}`}>
                                        {correct ? '✅ Correct! Well done.' : '💡 Not quite — the correct answer is highlighted.'}
                                    </p>
                                    <button onClick={nextLesson} className="btn-primary w-full">
                                        {lessonIdx < course.lessons_content.length - 1 ? 'Next Lesson' : 'Complete Course'} <ChevronRight size={16} />
                                    </button>
                                </div>
                            )}
                        </>
                    )}

                    {step === 'done' && (
                        <div className="text-center py-4">
                            <Trophy size={48} className="text-amber-400 mx-auto mb-3" />
                            <h2 className="text-xl font-extrabold text-gray-900 mb-1">Course Complete! 🎉</h2>
                            <p className="text-sm text-gray-500 mb-2">You've completed <span className="font-semibold">{course.title}</span></p>
                            <p className="text-sm text-indigo-600 font-semibold mb-6">+50 Listening Credits · +5 Empathy Score</p>
                            <button onClick={onClose} className="btn-primary">Back to Training Center</button>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

// ─── Role-play Bot Modal ─────────────────────────────────────────────
const BOT_PERSONAS = [
    { id: 'upset', label: '😤 Upset', difficulty: 'Medium', color: '#F59E0B', prompt: "I just feel like no one at work actually hears me. It's been weeks of this and I'm done." },
    { id: 'anxious', label: '😰 Anxious', difficulty: 'Easy', color: '#6366F1', prompt: "I don't know… I keep overthinking everything and I just feel paralyzed all the time." },
    { id: 'withdrawn', label: '😶 Withdrawn', difficulty: 'Hard', color: '#6B7280', prompt: "It's fine. I'm fine. Everything is fine." },
    { id: 'angry', label: '😡 Angry', difficulty: 'Hard', color: '#EF4444', prompt: "Nobody listens! Every time I try to say something, people just talk over me. I'm sick of it." },
];

const RolePlayModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [persona, setPersona] = useState(BOT_PERSONAS[0]);
    const [started, setStarted] = useState(false);
    const [msg, setMsg] = useState('');
    const [chat, setChat] = useState<{ role: 'bot' | 'user'; text: string; score?: number }[]>([]);

    const start = () => {
        setStarted(true);
        setChat([{ role: 'bot', text: persona.prompt }]);
    };

    const send = () => {
        if (!msg.trim()) return;
        const score = Math.floor(Math.random() * 30) + 60;
        setChat(prev => [
            ...prev,
            { role: 'user', text: msg, score },
            {
                role: 'bot', text: score > 80
                    ? "Thank you… that actually helps me feel a little heard."
                    : "I appreciate you saying that, but I still feel like you might not fully understand."
            },
        ]);
        setMsg('');
    };

    const avgScore = chat.filter(m => m.score).length
        ? Math.round(chat.filter(m => m.score).reduce((a, m) => a + (m.score ?? 0), 0) / chat.filter(m => m.score).length)
        : null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <Bot size={18} className="text-indigo-600" />
                        <h2 className="font-extrabold text-gray-900">Role-play Bot Practice</h2>
                    </div>
                    <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
                </div>

                {!started ? (
                    <div className="p-5">
                        <p className="text-sm text-gray-500 mb-4">Choose a bot persona to practice with. The AI scores your paraphrasing, validation, and open-question use in real time.</p>
                        <div className="grid grid-cols-2 gap-2 mb-5">
                            {BOT_PERSONAS.map(p => (
                                <button key={p.id} onClick={() => setPersona(p)}
                                    className={`p-3 rounded-xl border-2 text-left transition-all ${persona.id === p.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}>
                                    <p className="text-sm font-bold text-gray-900">{p.label}</p>
                                    <p className="text-xs text-gray-400">Difficulty: {p.difficulty}</p>
                                </button>
                            ))}
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3 mb-4">
                            <p className="text-xs text-gray-400 mb-1 font-semibold">Bot will say:</p>
                            <p className="text-sm text-gray-700 italic">"{persona.prompt}"</p>
                        </div>
                        <button onClick={start} className="btn-primary w-full">Start Practice Session</button>
                    </div>
                ) : (
                    <>
                        {avgScore !== null && (
                            <div className="px-4 py-2 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between">
                                <p className="text-xs text-indigo-600 font-semibold">Avg Empathy Score</p>
                                <p className={`text-sm font-extrabold ${avgScore >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>{avgScore}/100</p>
                            </div>
                        )}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {chat.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                                        {m.text}
                                        {m.score !== undefined && (
                                            <p className={`text-[10px] mt-1 font-bold ${m.score >= 80 ? 'text-indigo-200' : 'text-amber-200'}`}>Empathy: {m.score}/100</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 border-t border-gray-200 flex gap-2">
                            <input className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Respond with empathy…" value={msg} onChange={e => setMsg(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && send()} />
                            <button onClick={send} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-1">
                                <Send size={13} /> Send
                            </button>
                        </div>
                    </>
                )}
            </motion.div>
        </div>
    );
};

const TrainingCenterPage: React.FC = () => {
    const [activeCourse, setActiveCourse] = useState<Course | null>(null);
    const [showBot, setShowBot] = useState(false);

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
            {/* Header */}
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
                <span className="section-label">📚 Training Center</span>
                <h1 className="text-2xl font-extrabold text-gray-900 mt-2">Empathy Training Modules</h1>
                <p className="text-gray-500 text-sm mt-1">Complete courses to earn certifications and boost your empathy score.</p>
            </motion.div>

            {/* Certifications */}
            <motion.div custom={0.1} variants={fadeUp} initial="hidden" animate="visible"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
                <h2 className="font-bold text-lg mb-4">🏅 Your Certifications</h2>
                <div className="grid sm:grid-cols-3 gap-3">
                    {CERTIFICATIONS.map(c => (
                        <div key={c.id} className={`rounded-xl p-4 flex items-center gap-3 ${c.earned ? 'bg-white/20 backdrop-blur-sm' : 'bg-white/10 opacity-60'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-extrabold ${c.earned ? 'bg-amber-400 text-white' : 'bg-white/20 text-indigo-200'}`}>
                                L{c.level}
                            </div>
                            <div>
                                <p className="font-semibold text-sm leading-tight">{c.title}</p>
                                <p className="text-xs text-indigo-200">{c.earned ? `✓ Earned ${c.date}` : 'Locked'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Course grid */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {COURSES.map((course, i) => (
                    <motion.div key={course.id} custom={0.1 * i} variants={fadeUp} initial="hidden" animate="visible"
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer group"
                        onClick={() => setActiveCourse(course as any)}>
                        {/* Top stripe */}
                        <div className="h-2" style={{ background: course.color }} />
                        <div className="p-5">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-3xl">{course.icon}</span>
                                {course.completed && <CheckCircle size={18} className="text-emerald-500" />}
                            </div>
                            <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                            <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">{course.description}</p>
                            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                                <span><BookOpen size={11} className="inline mr-1" />{course.lessons} lessons</span>
                                <span>⏱ {course.duration}</span>
                            </div>
                            <ProgressBar pct={course.progress} color={course.color} />
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-xs font-semibold" style={{ color: course.color }}>{course.progress}% complete</span>
                                <button className="text-xs font-semibold text-indigo-600 group-hover:underline flex items-center gap-0.5">
                                    {course.completed ? 'Review' : course.progress > 0 ? 'Continue' : 'Start'} <ChevronRight size={12} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Overall progress */}
            <motion.div custom={0.5} variants={fadeUp} initial="hidden" animate="visible"
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
                <div>
                    <h2 className="font-bold text-gray-900">Overall Progress</h2>
                    <p className="text-sm text-gray-400 mt-0.5">2 of 4 courses started · 1 completed</p>
                    <ProgressBar pct={45} color="#6366F1" />
                </div>
                <div className="flex items-center gap-3 ml-8">
                    <Award size={32} className="text-amber-400" />
                    <div>
                        <p className="text-2xl font-extrabold text-gray-900">45%</p>
                        <p className="text-xs text-gray-400">toward Level 3</p>
                    </div>
                </div>
            </motion.div>

            {/* Practice with Bot */}
            <motion.div custom={0.55} variants={fadeUp} initial="hidden" animate="visible"
                className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">🤖</div>
                    <div>
                        <h2 className="font-extrabold text-lg">Role-play Bot Practice</h2>
                        <p className="text-indigo-200 text-sm">Safe, repeatable practice with AI bots simulating upset, anxious, or withdrawn speakers. Scored in real time.</p>
                    </div>
                </div>
                <button onClick={() => setShowBot(true)} className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap flex-shrink-0">
                    Start Practice →
                </button>
            </motion.div>

            <AnimatePresence>
                {activeCourse && <CourseModal course={activeCourse} onClose={() => setActiveCourse(null)} />}
                {showBot && <RolePlayModal onClose={() => setShowBot(false)} />}
            </AnimatePresence>
        </div>
    );
};

export default TrainingCenterPage;
