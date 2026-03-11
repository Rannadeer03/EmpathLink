import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: 'easeOut', delay },
    }),
};

// Floating illustration: abstract listening circle of avatars
const HeroIllustration: React.FC = () => (
    <motion.div
        className="relative w-full max-w-md mx-auto"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
        {/* Central circle */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400/30 to-purple-400/20 blur-2xl" />
            {/* Main card */}
            <div className="absolute inset-4 rounded-3xl bg-white shadow-2xl shadow-indigo-200 border border-indigo-100 flex flex-col items-center justify-center gap-3 p-6">
                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center">
                    <Users size={28} className="text-indigo-600" />
                </div>
                <p className="text-center text-sm font-semibold text-gray-700">Listening Circle</p>
                <p className="text-center text-xs text-gray-400">5 members · Live session</p>
                <div className="flex -space-x-2 mt-1">
                    {['A', 'B', 'C', 'D'].map((l, i) => (
                        <div
                            key={i}
                            className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: ['#6366F1', '#22C55E', '#38BDF8', '#F472B6'][i] }}
                        >
                            {l}
                        </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">+1</div>
                </div>
                {/* Speaking indicator */}
                <div className="flex items-center gap-1.5 mt-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                            key={i}
                            className="w-1.5 bg-indigo-500 rounded-full"
                            animate={{ height: [6, 16 + i * 3, 6] }}
                            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
                        />
                    ))}
                    <span className="text-[10px] text-gray-400 ml-1">Speaking…</span>
                </div>
            </div>

            {/* Floating badges */}
            <motion.div
                className="absolute -top-4 -right-2 bg-white rounded-xl shadow-lg border border-green-100 px-3 py-2 flex items-center gap-2"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-gray-700">AI Moderated</span>
            </motion.div>

            <motion.div
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-indigo-100 px-3 py-2"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
                <p className="text-[10px] text-gray-400 font-medium">Empathy Score</p>
                <p className="text-sm font-bold text-indigo-600">94 / 100 🎯</p>
            </motion.div>
        </div>
    </motion.div>
);

const HeroSection: React.FC = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/login');
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center pt-16 overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 40%, #F0F9FF 100%)',
            }}
        >
            {/* Background orbs */}
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-indigo-300/20 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-purple-300/20 blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-sky-300/10 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="section-container py-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text content */}
                    <div>
                        <motion.div custom={0} variants={fadeUp as any} initial="hidden" animate="visible">
                            <span className="section-label">🎧 Empathy Training Platform</span>
                        </motion.div>

                        <motion.h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mt-2 mb-6"
                            custom={0.1}
                            variants={fadeUp as any}
                            initial="hidden"
                            animate="visible"
                        >
                            You can't speak until{' '}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{ backgroundImage: 'linear-gradient(135deg, #4F46E5, #818CF8)' }}
                            >
                                you prove
                            </span>{' '}you can{' '}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{ backgroundImage: 'linear-gradient(135deg, #22C55E, #38BDF8)' }}
                            >
                                listen.
                            </span>
                        </motion.h1>

                        {/* Judge killer line */}
                        <motion.div
                            className="flex items-start gap-3 mb-5 bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3"
                            custom={0.18}
                            variants={fadeUp as any}
                            initial="hidden"
                            animate="visible"
                        >
                            <span className="text-indigo-400 text-xl mt-0.5">"</span>
                            <p className="text-sm font-semibold text-indigo-800 leading-relaxed">
                                Every social platform trains people to speak.
                                EmpathLink is the first that trains people to <span className="text-indigo-600 font-extrabold">listen</span> — measured, trained, and certified.
                            </p>
                        </motion.div>

                        <motion.p
                            className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-6 max-w-xl"
                            custom={0.25}
                            variants={fadeUp as any}
                            initial="hidden"
                            animate="visible"
                        >
                            An AI certification system where users must pass a live listening exam before they can speak in a real room — adaptive training, role-play bots, and a signed Empathy Passport.
                        </motion.p>
                        <motion.div
                            className="flex flex-wrap gap-2 mb-8"
                            custom={0.35}
                            variants={fadeUp as any}
                            initial="hidden"
                            animate="visible"
                        >
                            {['🎧 Adaptive Certification', '🤖 AI Role-play Bots', '🌍 Multilingual', '🔏 Empathy Passport'].map(tag => (
                                <span key={tag} className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full border border-indigo-100">{tag}</span>
                            ))}
                        </motion.div>

                        <motion.div
                            className="flex flex-col sm:flex-row gap-4"
                            custom={0.4}
                            variants={fadeUp as any}
                            initial="hidden"
                            animate="visible"
                        >
                            <button
                                type="button"
                                id="hero-start-listening-btn"
                                onClick={handleLogin}
                                className="btn-primary text-base px-8 py-4"
                            >
                                Start Listening <ArrowRight size={18} />
                            </button>
                            <button
                                type="button"
                                id="hero-join-circle-btn"
                                onClick={handleLogin}
                                className="btn-outline text-base px-8 py-4"
                            >
                                Join a Circle
                            </button>
                        </motion.div>

                        {/* Social proof */}
                        <motion.div
                            className="mt-10 flex items-center gap-4"
                            custom={0.55}
                            variants={fadeUp as any}
                            initial="hidden"
                            animate="visible"
                        >
                            <div className="flex -space-x-2">
                                {['#6366F1', '#22C55E', '#38BDF8', '#F472B6', '#FB923C'].map((color, i) => (
                                    <div
                                        key={i}
                                        className="w-9 h-9 rounded-full border-2 border-white"
                                        style={{ background: color }}
                                    />
                                ))}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-800">10,000+ listeners</p>
                                <p className="text-xs text-gray-400">joined in the last 30 days</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Illustration */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                    >
                        <HeroIllustration />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
