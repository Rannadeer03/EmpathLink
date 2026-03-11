import React from 'react';
import { motion } from 'framer-motion';
import { LogIn, Mic, Headphones, TrendingUp } from 'lucide-react';

const steps = [
    {
        num: '01',
        icon: <LogIn size={26} />,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600',
        title: 'Join a Listening Circle',
        description: 'Enter a safe, AI-moderated session with a small group of people ready to listen and share.',
    },
    {
        num: '02',
        icon: <Mic size={26} />,
        iconBg: 'bg-green-100',
        iconColor: 'text-green-600',
        title: 'Share Your Thoughts',
        description: 'Each participant gets a structured speaking turn — no interruptions, no judgment.',
    },
    {
        num: '03',
        icon: <Headphones size={26} />,
        iconBg: 'bg-sky-100',
        iconColor: 'text-sky-600',
        title: 'Practice Active Listening',
        description: 'Participants respond with empathy and support, learning to truly hear others.',
    },
    {
        num: '04',
        icon: <TrendingUp size={26} />,
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-600',
        title: 'Learn and Grow',
        description: 'Gain measurable empathy skills through guided training modules and reflective feedback.',
    },
];

const HowItWorksSection: React.FC = () => {
    return (
        <section id="how-it-works" className="py-24 bg-gray-50">
            <div className="section-container">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        🔄 How It Works
                    </motion.span>
                    <motion.h2
                        className="section-heading mt-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                    >
                        Four Simple Steps to{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'linear-gradient(135deg, #4F46E5, #38BDF8)' }}
                        >
                            Deeper Connection
                        </span>
                    </motion.h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className="landing-card relative group overflow-hidden"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.12 }}
                        >
                            {/* Step number watermark */}
                            <span className="absolute -top-3 -right-2 text-7xl font-black text-gray-100 group-hover:text-indigo-50 transition-colors select-none">
                                {step.num}
                            </span>

                            <div
                                className={`relative w-14 h-14 rounded-2xl ${step.iconBg} ${step.iconColor} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                            >
                                {step.icon}
                            </div>

                            <div className="relative">
                                <p className="text-xs font-bold text-indigo-400 tracking-widest mb-2">STEP {step.num}</p>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                            </div>

                            {/* Connector line (hidden on last) */}
                            {i < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-14 -right-3 w-6 border-t-2 border-dashed border-indigo-200 z-10" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
