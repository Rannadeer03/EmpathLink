import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareOff, Flame, BrainCircuit } from 'lucide-react';

const problems = [
    {
        icon: <MessageSquareOff size={28} />,
        iconBg: 'bg-rose-100',
        iconColor: 'text-rose-500',
        title: 'People talk, but no one listens',
        description:
            'Most platforms encourage posting and debating but lack structured listening — everyone speaks, nobody truly hears.',
    },
    {
        icon: <Flame size={28} />,
        iconBg: 'bg-orange-100',
        iconColor: 'text-orange-500',
        title: 'Toxic discussions',
        description:
            'Online spaces often become hostile instead of supportive, making it unsafe to share genuine thoughts and emotions.',
    },
    {
        icon: <BrainCircuit size={28} />,
        iconBg: 'bg-violet-100',
        iconColor: 'text-violet-500',
        title: 'No empathy training',
        description:
            'There is no platform that actually teaches people how to listen and develop emotional intelligence over time.',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const ProblemSection: React.FC = () => {
    return (
        <section id="problem" className="py-24 bg-gray-50">
            <div className="section-container">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        😔 The Problem
                    </motion.span>
                    <motion.h2
                        className="section-heading mt-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                    >
                        The Problem with{' '}
                        <span className="text-rose-500">Online Conversations</span>
                    </motion.h2>
                    <motion.p
                        className="section-subtext mt-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.2 }}
                    >
                        Online communication is broken. Here's why meaningful dialogue rarely happens.
                    </motion.p>
                </div>

                <motion.div
                    className="grid md:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {problems.map((p, i) => (
                        <motion.div key={i} variants={cardVariants} className="landing-card group">
                            <div
                                className={`w-14 h-14 rounded-2xl ${p.iconBg} ${p.iconColor} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}
                            >
                                {p.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{p.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{p.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSection;
