import { AnimatePresence, motion } from 'framer-motion';
import { Award, BookOpen, ChevronRight, Headphones, Zap } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const steps = [
    {
        icon: '🎧',
        title: 'Welcome — learn to listen first',
        body: 'Complete 10 minutes of training and one practice circle to earn your first speaking token. Listening is a skill. We measure it.',
        cta: 'Got it',
    },
    {
        icon: '📚',
        title: 'Adaptive Training Path',
        body: 'Take short topic quizzes. Fail a topic? We target exactly that gap with a micro-lesson and role-play bot practice — before you enter a real room.',
        cta: 'Sounds good',
    },
    {
        icon: '🤖',
        title: 'Practice with Role-play Bots',
        body: 'Safe, repeatable practice with AI bots simulating upset, anxious, or withdrawn speakers. The AI scores your paraphrasing, validation, and open questions in real time.',
        cta: 'Tell me more',
    },
    {
        icon: '🏅',
        title: 'Earn your Empathy Passport',
        body: 'After passing training and a live demo session, you receive a signed Empathy Passport — a portable certificate you can share with employers, universities, and communities.',
        cta: "Let's start",
    },
];

interface OnboardingModalProps {
    onClose: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
    const [step, setStep] = useState(0);
    const navigate = useNavigate();

    const isLast = step === steps.length - 1;
    const current = steps[step];

    const handleNext = () => {
        if (isLast) {
            localStorage.setItem('onboarding_done', 'true');
            onClose();
            navigate('/certify', { replace: true });
        } else {
            setStep(s => s + 1);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
                >
                    {/* Top gradient bar */}
                    <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />

                    <div className="p-8 text-center">
                        <div className="text-5xl mb-5">{current.icon}</div>
                        <h2 className="text-xl font-extrabold text-gray-900 mb-3">{current.title}</h2>
                        <p className="text-sm text-gray-500 leading-relaxed mb-8">{current.body}</p>

                        {/* Feature pills */}
                        {step === 0 && (
                            <div className="flex flex-wrap justify-center gap-2 mb-6">
                                {[
                                    { icon: Headphones, label: 'Verified Listening' },
                                    { icon: BookOpen, label: 'Adaptive Training' },
                                    { icon: Zap, label: 'AI Coach' },
                                    { icon: Award, label: 'Empathy Passport' },
                                ].map(({ icon: Icon, label }) => (
                                    <span key={label} className="flex items-center gap-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full">
                                        <Icon size={11} /> {label}
                                    </span>
                                ))}
                            </div>
                        )}

                        <button onClick={handleNext} className="btn-primary w-full text-base py-3">
                            {current.cta} {isLast ? '🚀' : <ChevronRight size={16} />}
                        </button>

                        {/* Step dots */}
                        <div className="flex justify-center gap-2 mt-5">
                            {steps.map((_, i) => (
                                <button key={i} onClick={() => setStep(i)}
                                    className={`rounded-full transition-all duration-200 ${i === step ? 'w-6 h-2 bg-indigo-600' : 'w-2 h-2 bg-gray-200 hover:bg-gray-300'}`} />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default OnboardingModal;
