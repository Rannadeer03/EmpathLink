import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake } from 'lucide-react';

const CTASection: React.FC = () => {
    return (
        <section id="cta" className="py-24 relative overflow-hidden">
            {/* Gradient background */}
            <div
                className="absolute inset-0 -z-10"
                style={{
                    background: 'linear-gradient(135deg, #4F46E5 0%, #6366F1 50%, #818CF8 100%)',
                }}
            />
            {/* Background orbs */}
            <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-white/10 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
            <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-sky-300/20 blur-2xl pointer-events-none" />

            <div className="section-container relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 mb-6 mx-auto"
                >
                    <HeartHandshake size={32} className="text-white" />
                </motion.div>

                <motion.h2
                    className="text-4xl sm:text-5xl font-extrabold text-white leading-tight max-w-3xl mx-auto mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    Start Listening Today
                </motion.h2>

                <motion.p
                    className="text-lg text-indigo-200 max-w-xl mx-auto mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Join a community that values empathy and understanding. Your voice matters — and so does theirs.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <a
                        href="#"
                        id="cta-create-account-btn"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow-xl shadow-indigo-900/30 transition-all duration-200 hover:bg-indigo-50 hover:shadow-2xl active:scale-95"
                    >
                        Create Free Account <ArrowRight size={18} />
                    </a>
                    <a
                        href="#how-it-works"
                        id="cta-join-session-btn"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/50 text-white font-semibold text-sm transition-all duration-200 hover:bg-white/10 hover:border-white active:scale-95"
                    >
                        Join a Listening Session
                    </a>
                </motion.div>

                {/* Stats strip */}
                <motion.div
                    className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto text-white"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                >
                    {[
                        { val: '50K+', label: 'Members' },
                        { val: '200K+', label: 'Sessions' },
                        { val: '4.9★', label: 'Rating' },
                    ].map((s, i) => (
                        <div key={i} className="text-center">
                            <p className="text-2xl font-extrabold">{s.val}</p>
                            <p className="text-indigo-200 text-sm mt-0.5">{s.label}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default CTASection;
