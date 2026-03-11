import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, Shield, BookOpen, EyeOff } from 'lucide-react';

const features = [
    { icon: <Users size={20} />, label: 'Guided listening circles' },
    { icon: <Shield size={20} />, label: 'AI-powered moderation' },
    { icon: <BookOpen size={20} />, label: 'Empathy training modules' },
    { icon: <EyeOff size={20} />, label: 'Safe anonymous sharing' },
];

const MockCard: React.FC = () => (
    <div className="relative">
        {/* Background decoration */}
        <div
            className="absolute inset-0 rounded-3xl"
            style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)' }}
        />
        <div className="relative rounded-3xl p-8 space-y-4">
            {/* Session card */}
            <motion.div
                className="bg-white rounded-2xl p-5 shadow-lg border border-indigo-100"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-lg">🎧</div>
                    <div>
                        <p className="font-bold text-gray-800 text-sm">Active Listening Circle</p>
                        <p className="text-xs text-gray-400">Session in progress · 4 participants</p>
                    </div>
                    <div className="ml-auto w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                </div>
                <div className="flex gap-2">
                    {['😊', '💭', '❤️', '🙏'].map((e, i) => (
                        <motion.div
                            key={i}
                            className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center text-sm border border-gray-100"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                        >
                            {e}
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Empathy score card */}
            <motion.div
                className="bg-white rounded-2xl p-5 shadow-lg border border-green-100"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
            >
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Empathy Score</p>
                <div className="flex items-end gap-2 mb-3">
                    <span className="text-3xl font-extrabold text-gray-900">87</span>
                    <span className="text-sm text-green-500 font-semibold mb-1">+12 this week</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #4F46E5, #22C55E)' }}
                        initial={{ width: 0 }}
                        whileInView={{ width: '87%' }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7, duration: 1, ease: 'easeOut' }}
                    />
                </div>
            </motion.div>

            {/* AI badge */}
            <motion.div
                className="bg-white rounded-2xl p-4 shadow-lg border border-sky-100 flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65, duration: 0.6 }}
            >
                <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-xl">🤖</div>
                <div>
                    <p className="font-bold text-gray-800 text-sm">AI Moderator</p>
                    <p className="text-xs text-green-500 font-medium">✓ Conversation is healthy</p>
                </div>
            </motion.div>
        </div>
    </div>
);

const SolutionSection: React.FC = () => {
    return (
        <section id="solution" className="py-24 bg-white">
            <div className="section-container">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <span className="section-label">✨ The Solution</span>
                        <h2 className="section-heading mt-2 mb-6">
                            Introducing{' '}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{ backgroundImage: 'linear-gradient(135deg, #4F46E5, #818CF8)' }}
                            >
                                EmpathLink
                            </span>
                        </h2>
                        <p className="section-subtext mb-10">
                            A platform designed to make conversations meaningful through structured listening and
                            empathy training. We're rebuilding online communication from the ground up.
                        </p>
                        <ul className="space-y-4">
                            {features.map((f, i) => (
                                <motion.li
                                    key={i}
                                    className="flex items-center gap-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                                        {f.icon}
                                    </div>
                                    <span className="font-semibold text-gray-800">{f.label}</span>
                                    <CheckCircle2 size={18} className="text-green-500 ml-auto shrink-0" />
                                </motion.li>
                            ))}
                        </ul>

                        <motion.div
                            className="mt-10"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                        >
                            <a href="#how-it-works" id="solution-learn-more-btn" className="btn-primary">
                                Learn How It Works
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Illustration */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <MockCard />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SolutionSection;
