import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, BookOpen, Award } from 'lucide-react';

const features = [
    {
        icon: <Users size={28} />,
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600',
        accentLine: 'from-indigo-400 to-indigo-600',
        title: 'Guided Listening Circles',
        description:
            'Structured conversations that prioritize listening. Small groups, clear roles, and a facilitator to keep things meaningful.',
    },
    {
        icon: <Shield size={28} />,
        iconBg: 'bg-green-100',
        iconColor: 'text-green-600',
        accentLine: 'from-green-400 to-green-600',
        title: 'AI Moderation',
        description:
            'Our AI detects toxic language and emotional distress in real time, protecting emotional safety for every participant.',
    },
    {
        icon: <BookOpen size={28} />,
        iconBg: 'bg-sky-100',
        iconColor: 'text-sky-600',
        accentLine: 'from-sky-400 to-sky-600',
        title: 'Empathy Training',
        description:
            'Learn active listening techniques, emotional vocabulary, and nonviolent communication through structured modules.',
    },
    {
        icon: <Award size={28} />,
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-600',
        accentLine: 'from-purple-400 to-purple-600',
        title: 'Empathy Certification',
        description:
            'Earn badges and certificates that verify your communication skills — recognized by mental health professionals.',
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.13 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const FeaturesSection: React.FC = () => {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="section-container">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        ⚡ Key Features
                    </motion.span>
                    <motion.h2
                        className="section-heading mt-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                    >
                        Everything You Need to{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'linear-gradient(135deg, #4F46E5, #818CF8)' }}
                        >
                            Build Empathy
                        </span>
                    </motion.h2>
                    <motion.p
                        className="section-subtext mt-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.2 }}
                    >
                        Built with care and backed by research in emotional intelligence and communication science.
                    </motion.p>
                </div>

                <motion.div
                    className="grid sm:grid-cols-2 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {features.map((f, i) => (
                        <motion.div key={i} variants={cardVariants} className="landing-card group relative overflow-hidden">
                            {/* Accent top bar */}
                            <div
                                className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r ${f.accentLine} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                            />

                            <div
                                className={`w-14 h-14 rounded-2xl ${f.iconBg} ${f.iconColor} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                            >
                                {f.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{f.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturesSection;
