import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        quote: 'EmpathLink helped me feel heard for the first time online. I didn\'t expect an app to make me feel so safe and understood.',
        name: 'Sarah M.',
        role: 'Software Engineer',
        avatar: 'SM',
        avatarBg: 'bg-indigo-500',
        stars: 5,
    },
    {
        quote: 'The structured listening sessions are incredibly powerful. I\'ve become a better listener at work and at home because of this platform.',
        name: 'James R.',
        role: 'School Counselor',
        avatar: 'JR',
        avatarBg: 'bg-green-500',
        stars: 5,
    },
    {
        quote: 'I learned more about empathy here than in any course I\'ve taken. The AI moderation keeps it genuinely safe, which makes all the difference.',
        name: 'Priya K.',
        role: 'Mental Health Advocate',
        avatar: 'PK',
        avatarBg: 'bg-sky-500',
        stars: 5,
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
};

const TestimonialsSection: React.FC = () => {
    return (
        <section id="testimonials" className="py-24 bg-gray-50">
            <div className="section-container">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        💬 Testimonials
                    </motion.span>
                    <motion.h2
                        className="section-heading mt-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                    >
                        What Our{' '}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'linear-gradient(135deg, #4F46E5, #818CF8)' }}
                        >
                            Community Says
                        </span>
                    </motion.h2>
                </div>

                <motion.div
                    className="grid md:grid-cols-3 gap-7"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            variants={cardVariants}
                            className="landing-card flex flex-col"
                            whileHover={{ y: -6 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-5">
                                {Array.from({ length: t.stars }).map((_, si) => (
                                    <Star key={si} size={16} className="text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            {/* Quote mark */}
                            <div className="text-5xl text-indigo-200 font-serif leading-none mb-2 select-none">"</div>

                            {/* Quote */}
                            <p className="text-gray-700 leading-relaxed flex-1 italic">{t.quote}</p>

                            {/* Author */}
                            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                                <div
                                    className={`w-11 h-11 rounded-full ${t.avatarBg} text-white flex items-center justify-center text-sm font-bold shrink-0`}
                                >
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                                    <p className="text-gray-400 text-xs">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
