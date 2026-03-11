import { AnimatePresence, motion } from 'framer-motion';
import {
    AlertTriangle,
    Award,
    CheckCircle,
    ChevronRight,
    Mic, MicOff,
    RefreshCw,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ─── Types ──────────────────────────────────────────────────────────────
type Phase =
    | 'welcome'
    | 'videos'
    | 'quiz'
    | 'remediation'
    | 'demo'
    | 'generating'
    | 'assessment'
    | 'result'
    | 'certificate';

// ─── Data ────────────────────────────────────────────────────────────────
const MICRO_VIDEOS = [
    { id: 'v1', topic: 'active_listening', title: 'What active listening looks like', emoji: '👂', duration: '1:20', color: '#6366F1' },
    { id: 'v2', topic: 'validation', title: 'How to validate feelings', emoji: '💚', duration: '1:05', color: '#22C55E' },
    { id: 'v3', topic: 'turn_rules', title: 'Turn rules & patience', emoji: '⏱️', duration: '0:55', color: '#F59E0B' },
    { id: 'v4', topic: 'feedback', title: 'How to give helpful feedback', emoji: '💬', duration: '1:15', color: '#8B5CF6' },
];

const QUIZ_QUESTIONS = [
    { id: 'q1', topic: 'active_listening', question: 'While someone is speaking, the best response is:', options: ['Give advice immediately', 'Interrupt to clarify your view', 'Paraphrase what they said', 'Check your phone quietly'], answer: 2 },
    { id: 'q2', topic: 'validation', question: 'Which phrase shows genuine validation?', options: ['"At least things could be worse."', '"That sounds really hard — I hear you."', '"You should try not to think about it."', '"I had the same problem once."'], answer: 1 },
    { id: 'q3', topic: 'turn_rules', question: 'When is it appropriate to speak?', options: ['Whenever you have a relevant point', 'Only during your assigned speaking turn', 'Whenever the speaker pauses', 'After 30 seconds of silence'], answer: 1 },
    { id: 'q4', topic: 'feedback', question: 'Quality feedback after a speaker includes:', options: ['Advice on what they should do', "A paraphrase of what they said + an empathetic sentence", 'Sharing your own similar experience', 'Agreement with everything said'], answer: 1 },
    { id: 'q5', topic: 'active_listening', question: 'In one sentence, what is active listening? (25–120 chars)', options: [], answer: -1, isShortAnswer: true },
];

const AI_AGENTS = [
    { id: 'A1', name: 'Sana', persona: 'Worried grad student', emoji: '😟', color: '#6366F1', duration: 90, text: "I've been working on my thesis for three years now, and lately my supervisor barely notices my progress. It feels like I'm shouting into a void. The deadlines keep moving and I just... I don't know how much longer I can keep going like this." },
    { id: 'A2', name: 'Vikram', persona: 'Short-tempered', emoji: '😠', color: '#EF4444', duration: 60, text: "Look, I'll be honest — nobody at work actually listens. They pretend to, then do whatever they wanted anyway. It's exhausting. Why do we even have these meetings if no one cares?" },
    { id: 'A3', name: 'Anita', persona: 'Optimistic counselor', emoji: '🌱', color: '#22C55E', duration: 75, text: "I think it's really important we recognise how much courage it takes just to show up and share. What I'm hearing is that people feel unseen — and that's valid. Small steps forward still count, even when everything feels slow." },
    { id: 'A4', name: 'Omar', persona: 'Withdrawn', emoji: '😶', color: '#6B7280', duration: 50, text: "It's... fine. Things happen. I don't really have much to add. I just show up. Sometimes that's enough." },
    { id: 'A5', name: 'Maya', persona: 'Anxious, rambling', emoji: '😰', color: '#F59E0B', duration: 100, text: "Oh gosh, where do I even start — I was thinking about this last night, and it's like, sometimes I feel okay and then suddenly I don't, and my brain just jumps to all these worst-case scenarios, and I know I'm probably overthinking it but I can't stop and it's just... yeah." },
];

const ASSESSMENT_QUESTIONS = [
    { id: 'aq1', question: "What was Sana's main worry?", options: ['Her job', 'Her thesis progress and feeling unnoticed', 'Moving cities', 'Financial debt'], answer: 1 },
    { id: 'aq2', question: "Which speaker seemed the most withdrawn?", options: ['Sana', 'Vikram', 'Anita', 'Omar'], answer: 3 },
    { id: 'aq3', question: "What emotion did Maya primarily express?", options: ['Anger', 'Anxiety and overwhelm', 'Optimism', 'Sadness'], answer: 1 },
    { id: 'aq4', question: "Anita's message was mainly about:", options: ['Complaining about meetings', 'Recognising courage and validating feelings', 'Giving productivity tips', 'Discussing therapy'], answer: 1 },
    { id: 'aq5', question: "Vikram's frustration was directed at:", options: ['His family', 'Feeling unheard in meetings at work', 'Poor internet', 'Too much workload'], answer: 1 },
];

// ─── Sub-components ──────────────────────────────────────────────────────

const BreathingCircle: React.FC = () => (
    <div className="relative flex items-center justify-center w-40 h-40 mx-auto">
        {[0, 1, 2].map(i => (
            <motion.div key={i} className="absolute rounded-full border border-indigo-300"
                initial={{ scale: 0.7, opacity: 0.5 }}
                animate={{ scale: [0.7, 1.2 + i * 0.15, 0.7], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.6 }}
                style={{ width: `${80 + i * 30}px`, height: `${80 + i * 30}px` }}
            />
        ))}
        <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
            <span className="text-3xl">🎧</span>
        </div>
    </div>
);

const ProgressStep: React.FC<{ phases: string[]; current: string }> = ({ phases, current }) => {
    const idx = phases.indexOf(current);
    return (
        <div className="flex items-center gap-1 mb-6 flex-wrap justify-center">
            {phases.map((p, i) => (
                <React.Fragment key={p}>
                    <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i < idx ? 'bg-emerald-500' : i === idx ? 'bg-indigo-600 scale-125' : 'bg-gray-200'}`} />
                    {i < phases.length - 1 && <div className={`h-0.5 w-4 transition-all duration-300 ${i < idx ? 'bg-emerald-400' : 'bg-gray-200'}`} />}
                </React.Fragment>
            ))}
        </div>
    );
};

// ─── Phase Components ─────────────────────────────────────────────────────

const WelcomePhase: React.FC<{ onNext: () => void }> = ({ onNext }) => (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-lg mx-auto px-4 py-10">
        <BreathingCircle />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <h1 className="text-3xl font-extrabold text-gray-900 mt-8 mb-3 leading-tight">
                Learn to listen —<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">your voice matters, but first: practice.</span>
            </h1>
            <p className="text-gray-500 mb-6">Complete a 10-minute guided training + AI demo session to earn your Certified Listener badge and unlock real rooms.</p>
            <div className="flex flex-wrap justify-center gap-2 mb-8 text-xs">
                {['📹 4 micro-videos', '🧠 Adaptive quiz', '🤖 AI demo meeting', '🏅 Certification'].map(t => (
                    <span key={t} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-semibold border border-indigo-100">{t}</span>
                ))}
            </div>
            <motion.button onClick={onNext} className="btn-primary text-base px-10 py-4 w-full sm:w-auto"
                animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>
                Start training — ~10 min 🚀
            </motion.button>
        </motion.div>
    </motion.div>
);

const VideosPhase: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const [watched, setWatched] = useState<Set<string>>(new Set());
    const [playing, setPlaying] = useState<string | null>(null);
    const [timers, setTimers] = useState<Record<string, number>>({});

    const play = (id: string) => {
        setPlaying(id);
        let t = 0;
        const MAX = 8; // fast demo: 8s simulates the video
        const interval = setInterval(() => {
            t++;
            setTimers(prev => ({ ...prev, [id]: Math.round((t / MAX) * 100) }));
            if (t >= MAX) {
                clearInterval(interval);
                setWatched(prev => new Set([...prev, id]));
                setPlaying(null);
            }
        }, 300);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto px-4">
            <div className="text-center mb-6">
                <span className="section-label">📹 Training Videos</span>
                <h2 className="text-2xl font-extrabold text-gray-900 mt-2">Watch all 4 modules</h2>
                <p className="text-gray-400 text-sm mt-1">Each video is 60–80 seconds. A quiz follows after.</p>
            </div>
            <div className="space-y-3 mb-6">
                {MICRO_VIDEOS.map((v, i) => {
                    const done = watched.has(v.id);
                    const isPlaying = playing === v.id;
                    const pct = timers[v.id] ?? 0;
                    return (
                        <motion.div key={v.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                            className={`rounded-2xl border p-4 flex items-center gap-4 transition-all ${done ? 'border-emerald-200 bg-emerald-50' : 'border-gray-200 bg-white hover:border-indigo-200'}`}>
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: `${v.color}20` }}>{v.emoji}</div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 text-sm">{v.title}</p>
                                <p className="text-xs text-gray-400">{v.duration} · {done ? '✅ Watched' : isPlaying ? 'Playing...' : 'Not watched'}</p>
                                {isPlaying && (
                                    <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                                        <div className="h-1.5 rounded-full transition-all duration-300" style={{ width: `${pct}%`, background: v.color }} />
                                    </div>
                                )}
                            </div>
                            {done ? (
                                <CheckCircle size={20} className="text-emerald-500 flex-shrink-0" />
                            ) : (
                                <button onClick={() => !isPlaying && play(v.id)} disabled={isPlaying}
                                    className="text-xs font-semibold px-4 py-2 rounded-lg text-white flex-shrink-0 disabled:opacity-60 transition-colors"
                                    style={{ background: v.color }}>
                                    {isPlaying ? 'Watching…' : 'Watch'}
                                </button>
                            )}
                        </motion.div>
                    );
                })}
            </div>
            {watched.size === MICRO_VIDEOS.length && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="text-center bg-emerald-50 rounded-2xl p-5 border border-emerald-200">
                    <p className="text-emerald-700 font-semibold mb-3">🎉 All videos complete — quick check next.</p>
                    <button onClick={onNext} className="btn-primary">Start Quiz <ChevronRight size={16} /></button>
                </motion.div>
            )}
        </motion.div>
    );
};

const QuizPhase: React.FC<{ onPass: () => void; onFail: (topics: string[]) => void }> = ({ onPass, onFail }) => {
    const [idx, setIdx] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number | string>>({});
    const [shortAnswer, setShortAnswer] = useState('');
    const [selected, setSelected] = useState<number | null>(null);
    const [revealed, setRevealed] = useState(false);
    const current = QUIZ_QUESTIONS[idx];

    const confirm = () => {
        if (current.isShortAnswer) {
            setAnswers(prev => ({ ...prev, [current.id]: shortAnswer }));
        } else {
            setAnswers(prev => ({ ...prev, [current.id]: selected! }));
        }
        setRevealed(true);
    };

    const next = () => {
        if (idx < QUIZ_QUESTIONS.length - 1) {
            setIdx(i => i + 1);
            setSelected(null);
            setRevealed(false);
            setShortAnswer('');
        } else {
            // score
            const failed: string[] = [];
            QUIZ_QUESTIONS.forEach(q => {
                if (!q.isShortAnswer && answers[q.id] !== q.answer) failed.push(q.topic);
            });
            const uniqueFailed = [...new Set(failed)];
            if (uniqueFailed.length === 0) onPass();
            else onFail(uniqueFailed);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4">
            <div className="text-center mb-6">
                <span className="section-label">🧠 Knowledge Check</span>
                <h2 className="text-xl font-extrabold text-gray-900 mt-2">Quick check — show us you got it.</h2>
                <p className="text-xs text-gray-400 mt-1">Question {idx + 1} of {QUIZ_QUESTIONS.length}</p>
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3">
                    <div className="h-1.5 rounded-full bg-indigo-500 transition-all duration-500" style={{ width: `${((idx + 1) / QUIZ_QUESTIONS.length) * 100}%` }} />
                </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <p className="font-semibold text-gray-900 mb-5 text-base">{current.question}</p>
                {current.isShortAnswer ? (
                    <textarea className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        rows={3} placeholder="Type your answer here… (25–120 characters)"
                        value={shortAnswer} onChange={e => setShortAnswer(e.target.value)}
                        maxLength={120} />
                ) : (
                    <div className="space-y-2">
                        {current.options.map((opt, i) => (
                            <button key={i} onClick={() => !revealed && setSelected(i)} disabled={revealed}
                                className={`w-full text-left text-sm px-4 py-3 rounded-xl border transition-all ${revealed
                                    ? i === current.answer ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold'
                                        : selected === i ? 'border-red-400 bg-red-50 text-red-700'
                                            : 'border-gray-100 text-gray-400'
                                    : selected === i ? 'border-indigo-400 bg-indigo-50'
                                        : 'border-gray-200 hover:border-indigo-200 hover:bg-indigo-50'
                                    }`}>{opt}</button>
                        ))}
                    </div>
                )}
                {revealed && !current.isShortAnswer && (
                    <p className={`mt-3 text-sm font-semibold ${answers[current.id] === current.answer ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {answers[current.id] === current.answer ? '✅ Correct!' : '💡 Not quite — correct answer highlighted.'}
                    </p>
                )}
                <div className="mt-5 flex gap-2">
                    {!revealed ? (
                        <button onClick={confirm} disabled={current.isShortAnswer ? shortAnswer.length < 25 : selected === null}
                            className="btn-primary w-full disabled:opacity-50">Confirm Answer</button>
                    ) : (
                        <button onClick={next} className="btn-primary w-full">
                            {idx < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'See Results'} <ChevronRight size={16} />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const RemediationPhase: React.FC<{ failedTopics: string[]; onNext: () => void }> = ({ failedTopics, onNext }) => {
    const [done, setDone] = useState(false);
    const VIDEO_MAP: Record<string, typeof MICRO_VIDEOS[0]> = Object.fromEntries(MICRO_VIDEOS.map(v => [v.topic, v]));
    const lessons = failedTopics.map(t => VIDEO_MAP[t]).filter(Boolean);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4">
            <div className="text-center mb-6">
                <span className="text-4xl mb-3 block">💡</span>
                <h2 className="text-xl font-extrabold text-gray-900">Let's practise the part you missed</h2>
                <p className="text-gray-400 text-sm mt-1">Short refreshers on: <span className="font-semibold text-gray-700">{failedTopics.join(', ').replace(/_/g, ' ')}</span></p>
            </div>
            <div className="space-y-3 mb-6">
                {lessons.map(v => (
                    <div key={v.id} className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
                        <span className="text-2xl">{v.emoji}</span>
                        <div>
                            <p className="font-semibold text-gray-900 text-sm">{v.title}</p>
                            <p className="text-xs text-amber-700">45-second refresher + role-play bot exercise</p>
                        </div>
                    </div>
                ))}
            </div>
            {!done ? (
                <button onClick={() => setDone(true)} className="btn-primary w-full">
                    <RefreshCw size={16} /> Complete Refresher
                </button>
            ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                    <CheckCircle size={40} className="text-emerald-500 mx-auto mb-3" />
                    <p className="font-semibold text-gray-800 mb-4">Refresher complete! Ready for the demo meeting.</p>
                    <button onClick={onNext} className="btn-primary">Join Demo Meeting <ChevronRight size={16} /></button>
                </motion.div>
            )}
        </motion.div>
    );
};

// Keyword set for verifying user's spoken summary
const MEETING_KEYWORDS = [
    'sana', 'vikram', 'anita', 'omar', 'maya',
    'thesis', 'stress', 'stressed', 'anxious', 'anxiety', 'worried', 'worry',
    'frustrated', 'frustration', 'struggling', 'overwhelmed', 'quiet', 'withdrawn',
    'pressure', 'academic', 'meetings', 'counselor', 'progress', 'supervisor',
    'heard', 'listened', 'understand', 'feeling', 'emotions', 'distressed',
];

const VOICE_SETTINGS: Record<string, { pitch: number; rate: number; volume: number }> = {
    A1: { pitch: 1.2, rate: 0.85, volume: 0.9 },
    A2: { pitch: 0.85, rate: 1.15, volume: 1.0 },
    A3: { pitch: 1.1, rate: 0.95, volume: 0.95 },
    A4: { pitch: 0.9, rate: 0.75, volume: 0.75 },
    A5: { pitch: 1.25, rate: 1.2, volume: 0.9 },
};

function speakUtterance(text: string, id: string, muted: boolean, onDone: () => void): SpeechSynthesisUtterance {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const s = VOICE_SETTINGS[id] ?? { pitch: 1, rate: 1, volume: 1 };
    utter.pitch = s.pitch;
    utter.rate = s.rate;
    utter.volume = muted ? 0 : s.volume;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('samantha')) ||
        voices.find(v => v.lang.startsWith('en') && !v.name.includes('Google')) ||
        voices.find(v => v.lang.startsWith('en')) || null;
    if (preferred) utter.voice = preferred;
    utter.onend = onDone;
    if (!muted) window.speechSynthesis.speak(utter);
    else setTimeout(onDone, 800); // if muted, advance quickly
    return utter;
}

const DemoPhase: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const [meetPhase, setMeetPhase] = useState<'intro' | 'agents' | 'user_turn' | 'verifying' | 'verify_fail' | 'done'>('intro');
    const [agentIdx, setAgentIdx] = useState(0);
    const [completed, setCompleted] = useState<Set<number>>(new Set());
    const [interruptCount, setInterruptCount] = useState(0);
    const [showToast, setShowToast] = useState(false);
    const [muted, setMuted] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [interimTranscript, setInterimTranscript] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [verifyResult, setVerifyResult] = useState<{ passed: boolean; matched: string[]; score: number } | null>(null);
    const [sessionId] = useState(Math.floor(Math.random() * 900) + 100);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognitionRef = React.useRef<any>(null);
    const mutedRef = React.useRef(muted);
    mutedRef.current = muted;

    // ── Audio monitoring (VAD) ─────────────────────────────────────────
    const audioCtxRef = React.useRef<AudioContext | null>(null);
    const analyserRef = React.useRef<AnalyserNode | null>(null);
    const micStreamRef = React.useRef<MediaStream | null>(null);
    const vadIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
    const speakingTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const [micVolume, setMicVolume] = useState(0); // 0-100 live level
    const interruptCountRef = React.useRef(0); // ref to avoid stale closures in interval

    const agent = meetPhase === 'agents' ? AI_AGENTS[agentIdx] : null;

    // ── TTS: speak agent[idx] then advance ──────────────────────────────
    const speakAgent = React.useCallback((idx: number) => {
        if (idx >= AI_AGENTS.length) {
            setTimeout(() => setMeetPhase('user_turn'), 800);
            return;
        }
        setAgentIdx(idx);
        speakUtterance(AI_AGENTS[idx].text, AI_AGENTS[idx].id, mutedRef.current, () => {
            setCompleted(prev => new Set([...prev, idx]));
            setTimeout(() => speakAgent(idx + 1), 600);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const startMeeting = () => {
        setMeetPhase('agents');
        // Small delay so voices list loads
        setTimeout(() => speakAgent(0), 300);
    };

    // Stop TTS and recognition on unmount
    useEffect(() => {
        return () => {
            window.speechSynthesis.cancel();
            recognitionRef.current?.stop();
            stopAudioMonitoring();
        };
    }, []);

    // Stop TTS when user turn begins; stop audio monitoring too
    useEffect(() => {
        if (meetPhase === 'user_turn' || meetPhase === 'done') {
            window.speechSynthesis.cancel();
            stopAudioMonitoring();
        }
        if (meetPhase === 'agents') {
            startAudioMonitoring();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [meetPhase]);

    // ── Audio Monitoring (VAD) ──────────────────────────────────────────
    const stopAudioMonitoring = () => {
        if (vadIntervalRef.current) clearInterval(vadIntervalRef.current);
        if (speakingTimerRef.current) clearTimeout(speakingTimerRef.current);
        micStreamRef.current?.getTracks().forEach(t => t.stop());
        audioCtxRef.current?.close();
        audioCtxRef.current = null;
        analyserRef.current = null;
        micStreamRef.current = null;
        setMicVolume(0);
    };

    const startAudioMonitoring = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
            micStreamRef.current = stream;
            const ctx = new AudioContext();
            audioCtxRef.current = ctx;
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 256;
            analyserRef.current = analyser;
            const source = ctx.createMediaStreamSource(stream);
            source.connect(analyser);
            const dataArr = new Uint8Array(analyser.frequencyBinCount);

            // Poll every 80ms
            let speechStart: number | null = null;
            const THRESHOLD = 22;        // RMS level 0-128 that counts as speech
            const MIN_SPEECH_MS = 450;   // must sustain > 450ms to count as interruption
            const DEBOUNCE_MS = 4000;    // 4s cooldown between interruptions
            let lastInterruptAt = 0;

            vadIntervalRef.current = setInterval(() => {
                if (!analyserRef.current) return;
                analyserRef.current.getByteTimeDomainData(dataArr);
                // Compute RMS
                let sum = 0;
                for (let i = 0; i < dataArr.length; i++) {
                    const v = (dataArr[i] - 128);
                    sum += v * v;
                }
                const rms = Math.sqrt(sum / dataArr.length);
                const vol = Math.round(Math.min(100, (rms / 128) * 100 * 3.5));
                setMicVolume(vol);

                const now = Date.now();
                if (rms > THRESHOLD) {
                    if (speechStart === null) speechStart = now;
                    if (now - speechStart > MIN_SPEECH_MS && now - lastInterruptAt > DEBOUNCE_MS) {
                        lastInterruptAt = now;
                        speechStart = null;
                        interruptCountRef.current += 1;
                        setInterruptCount(interruptCountRef.current);
                        setShowToast(true);
                        setTimeout(() => setShowToast(false), 3500);
                    }
                } else {
                    speechStart = null;
                }
            }, 80);
        } catch {
            // Mic permission denied — silently skip monitoring
        }
    };


    // ── Speech Recognition ──────────────────────────────────────────────
    const startListening = () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SR) { alert('Speech Recognition not supported in this browser. Please use Chrome or Edge.'); return; }
        const r = new SR();
        r.continuous = true;
        r.interimResults = true;
        r.lang = 'en-US';
        r.onresult = (e: any) => {
            let fin = '', inter = '';
            for (let i = e.resultIndex; i < e.results.length; i++) {
                if (e.results[i].isFinal) fin += e.results[i][0].transcript + ' ';
                else inter += e.results[i][0].transcript;
            }
            if (fin) setTranscript(prev => prev + fin);
            setInterimTranscript(inter);
        };
        r.onend = () => setIsListening(false);
        r.onerror = () => setIsListening(false);
        recognitionRef.current = r;
        r.start();
        setIsListening(true);
    };

    const stopListening = () => {
        recognitionRef.current?.stop();
        setIsListening(false);
    };

    const verifyTranscript = () => {
        const lower = (transcript + ' ' + interimTranscript).toLowerCase();
        const matched = MEETING_KEYWORDS.filter(k => lower.includes(k));
        const score = Math.min(100, Math.round((matched.length / 5) * 100));
        const passed = matched.length >= 3;
        setVerifyResult({ passed, matched, score });
        setMeetPhase('verifying');
    };

    const handleInterrupt = () => {
        // kept as internal handler (called only programmatically)
        setInterruptCount(c => c + 1);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3500);
    };
    void handleInterrupt; // suppress unused warning — used via VAD

    const toggleMute = () => {
        if (!muted) window.speechSynthesis.cancel();
        setMuted(m => !m);
    };

    return (
        <div className="max-w-3xl mx-auto px-4">
            {/* Interrupt toast */}
            <AnimatePresence>
                {showToast && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-amber-600 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2">
                        <AlertTriangle size={16} /> Please wait for your turn — interruptions are recorded.
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="text-center mb-4">
                <span className="section-label">🎙️ AI Practice Circle</span>
                <h2 className="text-xl font-extrabold text-gray-900 mt-1">Demo Meeting — Session #{sessionId}</h2>
            </div>

            <AnimatePresence mode="wait">

                {/* ── INTRO ── */}
                {meetPhase === 'intro' && (
                    <motion.div key="intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="text-center py-10">
                        <div className="text-5xl mb-4">🎧</div>
                        <h3 className="text-lg font-extrabold text-gray-900 mb-2">Ready to listen?</h3>
                        <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
                            5 AI speakers will share real stories. Listen carefully — your mic will activate after they finish so you can summarise what you heard.
                        </p>
                        <div className="grid grid-cols-5 gap-2 mb-6 max-w-xs mx-auto">
                            {AI_AGENTS.map(a => (
                                <div key={a.id} className="flex flex-col items-center gap-1">
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg" style={{ background: a.color + '22' }}>{a.emoji}</div>
                                    <p className="text-[9px] text-gray-500 font-medium text-center">{a.name}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <button onClick={toggleMute}
                                className={`text-xs px-4 py-2 rounded-full font-semibold border transition-colors ${muted ? 'bg-gray-100 text-gray-500 border-gray-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                                {muted ? '🔇 Audio Off' : '🔊 Audio On'}
                            </button>
                        </div>
                        <button onClick={startMeeting} className="btn-primary px-10 py-3">
                            Start Meeting <ChevronRight size={16} />
                        </button>
                    </motion.div>
                )}

                {/* ── AGENTS SPEAKING ── */}
                {meetPhase === 'agents' && agent && (
                    <motion.div key="agents" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        {/* Agent grid */}
                        <div className="grid grid-cols-6 gap-2 mb-4">
                            {AI_AGENTS.map((a, i) => {
                                const speaking = i === agentIdx;
                                const done = completed.has(i);
                                return (
                                    <div key={a.id} className="flex flex-col items-center gap-1">
                                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow relative transition-all duration-300 ${speaking ? 'scale-115' : 'opacity-50'}`}
                                            style={{ background: a.color, outline: speaking ? `3px solid ${a.color}` : 'none', outlineOffset: '3px' }}>
                                            {a.emoji}
                                            {speaking && (
                                                <span className="absolute -bottom-2 text-[7px] bg-emerald-400 text-white px-1 py-0.5 rounded-full font-bold">LIVE</span>
                                            )}
                                            {done && (
                                                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
                                                    <CheckCircle size={9} className="text-white" />
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[9px] text-gray-500 font-medium text-center">{a.name}</p>
                                    </div>
                                );
                            })}
                            {/* You tile */}
                            <div className="flex flex-col items-center gap-1">
                                <div className="w-11 h-11 rounded-2xl bg-gray-100 flex items-center justify-center relative">
                                    <MicOff size={16} className="text-gray-400" />
                                    <span className="absolute -bottom-2 text-[7px] bg-indigo-500 text-white px-1 py-0.5 rounded-full font-bold">YOU</span>
                                </div>
                                <p className="text-[9px] text-gray-500 font-medium text-center">You</p>
                            </div>
                        </div>

                        {/* Speaking card */}
                        <AnimatePresence mode="wait">
                            <motion.div key={agentIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-3">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-3xl">{agent.emoji}</span>
                                    <div className="flex-1">
                                        <p className="font-extrabold text-gray-900">Speaking now: {agent.name}</p>
                                        <p className="text-xs text-gray-400">{agent.persona}</p>
                                    </div>
                                    {/* Speaking waveform animation */}
                                    <div className="flex items-end gap-0.5 h-6">
                                        {[0, 1, 2, 3].map(i => (
                                            <motion.div key={i} className="w-1 rounded-full"
                                                style={{ background: agent.color }}
                                                animate={{ height: ['4px', `${12 + i * 4}px`, '4px'] }}
                                                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }} />
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-4 border-l-4" style={{ borderColor: agent.color }}>
                                    <p className="text-sm text-gray-700 leading-relaxed italic">"{agent.text}"</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Audio Monitoring Panel */}
                        <div className={`rounded-2xl p-3 border transition-colors ${micVolume > 25
                            ? 'bg-red-50 border-red-200'
                            : 'bg-indigo-50 border-indigo-100'
                            }`}>
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <span className="relative flex h-2.5 w-2.5">
                                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${micVolume > 25 ? 'bg-red-400' : 'bg-emerald-400'
                                            }`} />
                                        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${micVolume > 25 ? 'bg-red-500' : 'bg-emerald-500'
                                            }`} />
                                    </span>
                                    <p className={`text-xs font-bold ${micVolume > 25 ? 'text-red-700' : 'text-gray-800'
                                        }`}>
                                        {micVolume > 25 ? '⚠️ Voice detected!' : '🎙️ AI Listening Monitor'}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <p className="text-[10px] text-gray-400 font-medium">Stay silent while others speak</p>
                                    <button onClick={toggleMute} className={`text-[10px] px-2.5 py-1 rounded-full font-bold border ${muted ? 'bg-gray-100 text-gray-400 border-gray-200' : 'bg-indigo-100 text-indigo-700 border-indigo-200'
                                        }`}>
                                        {muted ? '🔇' : '🔊'}
                                    </button>
                                </div>
                            </div>
                            {/* Live volume bar */}
                            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                <div
                                    className={`h-2 rounded-full transition-all duration-75 ${micVolume > 50 ? 'bg-red-500' : micVolume > 25 ? 'bg-amber-400' : 'bg-emerald-400'
                                        }`}
                                    style={{ width: `${micVolume}%` }}
                                />
                            </div>
                            <div className="flex justify-between text-[9px] text-gray-400 mt-1">
                                <span>Silent</span>
                                <span>Speaking threshold</span>
                                <span>Loud</span>
                            </div>
                        </div>
                        {interruptCount > 0 && (
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="text-xs text-red-500 font-semibold text-center mt-1.5">
                                ⚑ {interruptCount} interruption{interruptCount > 1 ? 's' : ''} auto-detected · −{interruptCount * 20} pts
                            </motion.p>
                        )}
                    </motion.div>
                )}

                {/* ── USER TURN (mic active) ── */}
                {meetPhase === 'user_turn' && (
                    <motion.div key="user_turn" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                        className="max-w-lg mx-auto">
                        <div className="text-center mb-5">
                            <motion.div className={`w-16 h-16 rounded-2xl ${isListening ? 'bg-red-500' : 'bg-indigo-600'} flex items-center justify-center mx-auto mb-3 transition-colors`}
                                animate={isListening ? { scale: [1, 1.08, 1] } : {}} transition={{ duration: 1, repeat: Infinity }}>
                                <Mic size={28} className="text-white" />
                            </motion.div>
                            <h3 className="text-lg font-extrabold text-gray-900">Your Turn to Speak</h3>
                            <p className="text-sm text-gray-500 mt-1">Press the mic, speak your summary, then submit.</p>
                        </div>

                        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 mb-4">
                            <p className="text-xs font-bold text-indigo-700 mb-1">Prompt</p>
                            <p className="text-sm text-indigo-800 italic">"In 2–3 sentences — what did you hear? Who seemed most distressed, and why?"</p>
                        </div>

                        {/* Live transcript box */}
                        <div className={`min-h-[90px] rounded-xl border p-3 mb-3 text-sm transition-colors ${isListening ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'}`}>
                            {transcript || interimTranscript
                                ? <><span className="text-gray-800">{transcript}</span><span className="text-gray-400">{interimTranscript}</span></>
                                : <p className="text-gray-400 text-xs">{isListening ? '🎤 Listening… speak now' : 'Press the mic button to start speaking'}</p>
                            }
                        </div>

                        <div className="flex gap-2 mb-3">
                            {!isListening ? (
                                <button onClick={startListening}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-colors">
                                    <Mic size={16} /> Start Speaking
                                </button>
                            ) : (
                                <button onClick={stopListening}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-colors">
                                    <MicOff size={16} /> Stop Recording
                                </button>
                            )}
                            <button onClick={() => setTranscript('')}
                                className="px-4 py-3 rounded-xl border border-gray-200 text-gray-500 text-sm font-semibold hover:bg-gray-50 transition-colors">
                                Clear
                            </button>
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                            <span>{(transcript + interimTranscript).split(' ').filter(Boolean).length} words</span>
                            <span>{(transcript + interimTranscript).length >= 30 ? '✅ Ready to verify' : 'Speak at least a few sentences'}</span>
                        </div>

                        <button onClick={verifyTranscript}
                            disabled={(transcript + interimTranscript).length < 30 || isListening}
                            className="btn-primary w-full disabled:opacity-50">
                            Verify My Summary <ChevronRight size={16} />
                        </button>
                    </motion.div>
                )}

                {/* ── VERIFICATION RESULT ── */}
                {meetPhase === 'verifying' && verifyResult && (
                    <motion.div key="verifying" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                        className="max-w-lg mx-auto">
                        <div className="text-center mb-5">
                            <div className="text-4xl mb-2">{verifyResult.passed ? '✅' : '⚠️'}</div>
                            <h3 className="text-lg font-extrabold text-gray-900">
                                {verifyResult.passed ? 'Summary verified!' : 'Not quite — try again'}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {verifyResult.passed
                                    ? 'You demonstrated active listening. Moving to comprehension questions.'
                                    : 'Your summary didn\'t mention enough key details from the meeting.'}
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
                            <div className="flex items-center justify-between mb-3">
                                <p className="font-bold text-gray-900">Listening Score</p>
                                <p className={`text-2xl font-extrabold ${verifyResult.passed ? 'text-emerald-600' : 'text-amber-600'}`}>
                                    {verifyResult.score}/100
                                </p>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                                <div className="h-2 rounded-full transition-all duration-700"
                                    style={{ width: `${verifyResult.score}%`, background: verifyResult.passed ? '#22C55E' : '#F59E0B' }} />
                            </div>
                            <p className="text-xs font-semibold text-gray-500 mb-2">Keywords you mentioned:</p>
                            <div className="flex flex-wrap gap-1.5">
                                {verifyResult.matched.length > 0
                                    ? verifyResult.matched.map(k => (
                                        <span key={k} className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-1 rounded-full font-semibold">{k}</span>
                                    ))
                                    : <span className="text-xs text-gray-400">None detected — try mentioning speaker names and emotions</span>
                                }
                            </div>
                            {!verifyResult.passed && (
                                <p className="text-xs text-amber-700 mt-3 bg-amber-50 rounded-lg p-2">
                                    💡 Tip: mention the speakers by name (Sana, Vikram, etc.) and describe what they were feeling.
                                </p>
                            )}
                        </div>

                        {verifyResult.passed ? (
                            <button onClick={() => { setMeetPhase('done'); setTimeout(onNext, 1800); }}
                                className="btn-primary w-full">
                                Proceed to Comprehension Questions <ChevronRight size={16} />
                            </button>
                        ) : (
                            <button onClick={() => { setTranscript(''); setInterimTranscript(''); setVerifyResult(null); setMeetPhase('user_turn'); }}
                                className="w-full py-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold text-sm hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2">
                                <RefreshCw size={14} /> Try Again
                            </button>
                        )}
                    </motion.div>
                )}

                {/* ── GENERATING REPORT ── */}
                {meetPhase === 'done' && (
                    <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="text-center py-16">
                        <div className="relative w-20 h-20 mx-auto mb-6">
                            <motion.div className="absolute inset-0 rounded-full border-4 border-indigo-200"
                                animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                                style={{ borderTopColor: '#6366F1' }} />
                            <div className="absolute inset-2 rounded-full bg-indigo-50 flex items-center justify-center">
                                <span className="text-2xl">📊</span>
                            </div>
                        </div>
                        <h3 className="text-lg font-extrabold text-gray-900 mb-2">Session complete</h3>
                        <p className="text-sm text-gray-500">Generating your listening report…</p>
                        <div className="flex justify-center gap-1 mt-4">
                            {[0, 1, 2].map(i => (
                                <motion.div key={i} className="w-2 h-2 rounded-full bg-indigo-400"
                                    animate={{ y: [0, -8, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }} />
                            ))}
                        </div>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
};







const AssessmentPhase: React.FC<{ onResult: (score: number, interrupts: number) => void }> = ({ onResult }) => {
    const [idx, setIdx] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [selected, setSelected] = useState<number | null>(null);
    const [revealed, setRevealed] = useState(false);
    const current = ASSESSMENT_QUESTIONS[idx];

    const confirm = () => {
        setAnswers(prev => ({ ...prev, [current.id]: selected! }));
        setRevealed(true);
    };

    const next = () => {
        if (idx < ASSESSMENT_QUESTIONS.length - 1) {
            setIdx(i => i + 1);
            setSelected(null);
            setRevealed(false);
        } else {
            const correct = Object.entries(answers).filter(([id, ans]) => {
                const q = ASSESSMENT_QUESTIONS.find(q => q.id === id);
                return q && ans === q.answer;
            }).length;
            const score = Math.round((correct / ASSESSMENT_QUESTIONS.length) * 100);
            onResult(score, 0);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4">
            <div className="text-center mb-6">
                <span className="section-label">📋 Comprehension Check</span>
                <h2 className="text-xl font-extrabold text-gray-900 mt-2">Session complete — here's your reflection.</h2>
                <p className="text-xs text-gray-400 mt-1">Question {idx + 1} of {ASSESSMENT_QUESTIONS.length}</p>
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3">
                    <div className="h-1.5 rounded-full bg-purple-500 transition-all duration-500" style={{ width: `${((idx + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }} />
                </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <p className="font-semibold text-gray-900 mb-4">{current.question}</p>
                <div className="space-y-2">
                    {current.options.map((opt, i) => (
                        <button key={i} onClick={() => !revealed && setSelected(i)} disabled={revealed}
                            className={`w-full text-left text-sm px-4 py-3 rounded-xl border transition-all ${revealed
                                ? i === current.answer ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold'
                                    : selected === i ? 'border-red-400 bg-red-50 text-red-600'
                                        : 'border-gray-100 text-gray-400'
                                : selected === i ? 'border-indigo-400 bg-indigo-50'
                                    : 'border-gray-200 hover:border-indigo-200'
                                }`}>{opt}</button>
                    ))}
                </div>
                {revealed && (
                    <p className={`mt-3 text-sm font-semibold ${answers[current.id] === current.answer ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {answers[current.id] === current.answer ? '✅ Correct!' : '💡 Correct answer highlighted.'}
                    </p>
                )}
                <div className="mt-4">
                    {!revealed ? (
                        <button onClick={confirm} disabled={selected === null} className="btn-primary w-full disabled:opacity-50">Confirm</button>
                    ) : (
                        <button onClick={next} className="btn-primary w-full">
                            {idx < ASSESSMENT_QUESTIONS.length - 1 ? 'Next' : 'See My Results'} <ChevronRight size={16} />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const ResultPhase: React.FC<{ score: number; interrupts: number; onPass: () => void; onRetry: () => void }> = ({ score, interrupts, onPass, onRetry }) => {
    const reflectiveScore = Math.floor(Math.random() * 20) + 72;
    const penalty = interrupts * 20;
    const finalScore = Math.max(0, Math.round((score * 0.5 + reflectiveScore * 0.5) - penalty));
    const passed = finalScore >= 70;

    const metrics = [
        { label: 'Comprehension', value: score, suffix: '/100', color: score >= 70 ? 'text-emerald-600' : 'text-amber-600' },
        { label: 'Reflective Feedback', value: reflectiveScore, suffix: '/100', color: reflectiveScore >= 70 ? 'text-emerald-600' : 'text-amber-600' },
        { label: 'Interruption Penalty', value: -penalty, suffix: ' pts', color: penalty > 0 ? 'text-red-500' : 'text-gray-400' },
        { label: 'Final Score', value: finalScore, suffix: '/100', color: finalScore >= 70 ? 'text-indigo-600' : 'text-red-600' },
    ];

    const insights = [
        `Patience: ${interrupts === 0 ? '10/10 ✅' : `${10 - interrupts * 3}/10`}`,
        `Comprehension: ${score >= 70 ? '✅ Pass' : '⚠️ Needs work'}`,
        `Reflective Feedback: ${reflectiveScore >= 70 ? '✅ Good' : '⚠️ Practise paraphrasing'}`,
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4">
            <div className="text-center mb-6">
                <div className="text-5xl mb-3">{passed ? '🎉' : '💪'}</div>
                <h2 className="text-2xl font-extrabold text-gray-900">{passed ? 'You passed!' : 'Almost there!'}</h2>
                <p className="text-gray-500 text-sm mt-1">{passed ? 'Certification is ready.' : 'Complete the refresher and try once more.'}</p>
            </div>

            {/* Score breakdown */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
                <h3 className="font-bold text-gray-900 mb-4">Your micro-report</h3>
                <div className="space-y-2 mb-4">
                    {metrics.map(m => (
                        <div key={m.label} className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">{m.label}</span>
                            <span className={`font-bold ${m.color}`}>{m.value > 0 ? '+' : ''}{m.value}{m.suffix}</span>
                        </div>
                    ))}
                </div>
                <div className="pt-3 border-t border-gray-100 space-y-1">
                    {insights.map((ins, i) => (
                        <p key={i} className="text-xs text-gray-600">{ins}</p>
                    ))}
                </div>
            </div>

            {/* Micro-lesson recommendation */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 mb-5">
                <p className="text-xs font-bold text-indigo-700 mb-1">⚡ Recommended micro-lesson</p>
                <p className="text-xs text-gray-600">
                    {passed
                        ? 'Try paraphrasing with emotion: "It sounds like you are feeling [emotion] because [reason]."'
                        : 'Focus on repeating back what was said before responding with your own perspective.'}
                </p>
            </div>

            <div className="flex gap-3">
                {passed ? (
                    <button onClick={onPass} className="btn-primary flex-1 text-center">Get Certified 🏅 <ChevronRight size={16} /></button>
                ) : (
                    <>
                        <button onClick={onRetry} className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                            <RefreshCw size={14} /> Retry Demo
                        </button>
                        <button onClick={onPass} className="btn-primary flex-1 text-center">Continue Anyway</button>
                    </>
                )}
            </div>
        </motion.div>
    );
};

const CertificatePhase: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        localStorage.setItem('certified', 'true');
    }, []);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg mx-auto px-4 text-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, type: 'spring' }}
                className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-900 rounded-3xl p-8 text-white mb-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)' }} />
                <div className="relative z-10">
                    <Award size={56} className="text-amber-300 mx-auto mb-4" />
                    <h2 className="text-2xl font-extrabold mb-1">Certified Listener — Level 1</h2>
                    <p className="text-indigo-200 text-sm mb-6">Share or Save to Empathy Passport</p>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {[
                            { label: 'Sessions', value: '1 demo' },
                            { label: 'Score', value: '82/100' },
                            { label: 'Issued', value: 'Mar 2026' },
                        ].map(i => (
                            <div key={i.label} className="bg-white/10 rounded-xl p-3">
                                <p className="text-lg font-extrabold">{i.value}</p>
                                <p className="text-[10px] text-indigo-300">{i.label}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] text-indigo-400 font-mono">sig: b7e4...1f9a · issuer: empathlink-facilitator#001</p>
                </div>
            </motion.div>

            <div className="flex flex-col gap-3">
                <button onClick={() => navigate('/profile')} className="btn-primary w-full text-base py-3">
                    View Empathy Passport 🔏
                </button>
                <button onClick={() => navigate('/room')} className="w-full py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors">
                    Join a Real Room 🎧
                </button>
                <button onClick={() => navigate('/dashboard')} className="text-xs text-indigo-600 underline mt-1">
                    Back to Dashboard
                </button>
            </div>
        </motion.div>
    );
};

// ─── Main Wizard ─────────────────────────────────────────────────────────
const VISIBLE_PHASES: Phase[] = ['welcome', 'videos', 'quiz', 'demo', 'assessment', 'result', 'certificate'];

const CertificationFlowPage: React.FC = () => {
    const [phase, setPhase] = useState<Phase>('welcome');
    const [failedTopics, setFailedTopics] = useState<string[]>([]);
    const [assessScore, setAssessScore] = useState(0);
    const [interrupts, setInterrupts] = useState(0);

    const go = (p: Phase) => setPhase(p);

    // Skip to next phase in sequence
    const PHASE_ORDER: Phase[] = ['welcome', 'videos', 'quiz', 'demo', 'assessment', 'result', 'certificate'];
    const skipToNext = () => {
        const cur = phase === 'remediation' ? 'quiz' : phase === 'generating' ? 'demo' : phase;
        const idx = PHASE_ORDER.indexOf(cur);
        if (idx !== -1 && idx < PHASE_ORDER.length - 1) go(PHASE_ORDER[idx + 1]);
    };
    const canSkip = phase !== 'certificate';

    return (
        <div className="min-h-full flex flex-col py-8">
            <div className="max-w-3xl mx-auto w-full px-4 mb-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Adaptive Listening Certification</h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-400 font-medium capitalize">{phase.replace('_', ' ')}</span>
                        {canSkip && (
                            <button onClick={skipToNext}
                                className="text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300 px-3 py-1 rounded-full font-semibold transition-colors">
                                Skip →
                            </button>
                        )}
                    </div>
                </div>
                <ProgressStep phases={VISIBLE_PHASES} current={phase === 'remediation' || phase === 'generating' ? 'demo' : phase} />
            </div>

            <div className="flex-1">
                <AnimatePresence mode="wait">
                    {phase === 'welcome' && <WelcomePhase key="welcome" onNext={() => go('videos')} />}
                    {phase === 'videos' && <VideosPhase key="videos" onNext={() => go('quiz')} />}
                    {phase === 'quiz' && (
                        <QuizPhase key="quiz"
                            onPass={() => go('demo')}
                            onFail={topics => { setFailedTopics(topics); go('remediation'); }} />
                    )}
                    {phase === 'remediation' && <RemediationPhase key="remediation" failedTopics={failedTopics} onNext={() => go('quiz')} />}
                    {phase === 'demo' && <DemoPhase key="demo" onNext={() => go('assessment')} />}
                    {phase === 'assessment' && (
                        <AssessmentPhase key="assessment" onResult={(score, ints) => { setAssessScore(score); setInterrupts(ints); go('result'); }} />
                    )}
                    {phase === 'result' && (
                        <ResultPhase key="result" score={assessScore} interrupts={interrupts}
                            onPass={() => go('certificate')} onRetry={() => go('demo')} />
                    )}
                    {phase === 'certificate' && <CertificatePhase key="certificate" />}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CertificationFlowPage;
