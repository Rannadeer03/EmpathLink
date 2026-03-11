import React, { useState } from 'react';
import { 
    X, 
    ArrowRight, 
    ArrowLeft, 
    Check, 
    Calendar, 
    Clock, 
    Users, 
    Globe, 
    Lock, 
    Unlock,
    Shield,
    Zap,
    MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WizardProps {
    onClose: () => void;
    onComplete: (data: any) => void;
}

const SessionCreateWizard: React.FC<WizardProps> = ({ onClose, onComplete }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Support',
        language: 'English',
        description: '',
        maxParticipants: 10,
        isPublic: true,
        scheduledAt: '',
        duration: 60,
        requiredCertLevel: 0
    });

    const categories = ['Support', 'Career', 'Relationship', 'Health', 'Education', 'Other'];
    const languages = ['English', 'Hindi', 'Spanish', 'French', 'German', 'Multilingual'];

    const nextStep = () => setStep(s => Math.min(s + 1, 5));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const handleSubmit = () => {
        onComplete(formData);
    };

    const steps = [
        { id: 1, title: 'Basics' },
        { id: 2, title: 'Session Rules' },
        { id: 3, title: 'Timing' },
        { id: 4, title: 'Gating' },
        { id: 5, title: 'Review' }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white rounded-[32px] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-black text-gray-900">Create Listening Circle</h2>
                        <div className="flex gap-1 mt-1">
                            {steps.map((s) => (
                                <div 
                                    key={s.id} 
                                    className={`h-1 rounded-full transition-all duration-300 ${step >= s.id ? 'w-8 bg-indigo-600' : 'w-4 bg-gray-200'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-900"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div 
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Circle Title</label>
                                    <input 
                                        type="text" 
                                        placeholder="e.g., Sunday Morning Reflection"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                                        value={formData.title}
                                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Category</label>
                                        <select 
                                            className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium appearance-none"
                                            value={formData.category}
                                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                                        >
                                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Primary Language</label>
                                        <select 
                                            className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium appearance-none"
                                            value={formData.language}
                                            onChange={(e) => setFormData({...formData, language: e.target.value})}
                                        >
                                            {languages.map(l => <option key={l} value={l}>{l}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Description (Optional)</label>
                                    <textarea 
                                        rows={3}
                                        placeholder="What should participants expect?"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                                        value={formData.description}
                                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div 
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="flex items-center justify-between p-6 rounded-3xl bg-gray-50 bg-gradient-to-br hover:from-indigo-50 hover:to-white transition-all cursor-pointer group border-2 border-transparent hover:border-indigo-100" onClick={() => setFormData({...formData, isPublic: !formData.isPublic})}>
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-2xl ${formData.isPublic ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                            {formData.isPublic ? <Globe size={24} /> : <Lock size={24} />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{formData.isPublic ? 'Public Session' : 'Private Session'}</h4>
                                            <p className="text-xs text-gray-500">{formData.isPublic ? 'Visible on home dashboard' : 'Requires a direct link to join'}</p>
                                        </div>
                                    </div>
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${formData.isPublic ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'}`}>
                                        {formData.isPublic && <Check size={14} className="text-white" />}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                        <Users size={16} /> Max Participants: {formData.maxParticipants}
                                    </label>
                                    <input 
                                        type="range" min="2" max="50" step="1"
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                        value={formData.maxParticipants}
                                        onChange={(e) => setFormData({...formData, maxParticipants: parseInt(e.target.value)})}
                                    />
                                    <div className="flex justify-between text-[10px] font-black text-gray-400">
                                        <span>2 USERS</span>
                                        <span>50 USERS</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div 
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2"><Calendar size={16}/> Date & Time</label>
                                    <input 
                                        type="datetime-local" 
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                                        value={formData.scheduledAt}
                                        onChange={(e) => setFormData({...formData, scheduledAt: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-4 pt-4">
                                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2"><Clock size={16}/> Duration: {formData.duration} mins</label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[15, 30, 45, 60, 90, 120].map(m => (
                                            <button 
                                                key={m}
                                                onClick={() => setFormData({...formData, duration: m})}
                                                className={`py-3 rounded-xl text-sm font-bold transition-all ${formData.duration === m ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                                            >
                                                {m}m
                                            </button>
                                        )).slice(0, 4)}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div 
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="p-6 rounded-3xl bg-indigo-50 border border-indigo-100 space-y-4">
                                    <div className="flex items-center gap-3 text-indigo-700">
                                        <Shield size={24} />
                                        <h3 className="font-bold">Listener Verification</h3>
                                    </div>
                                    <p className="text-sm text-indigo-900/70">
                                        Ensure higher quality listening by requiring participants to have attained a minimum certification level.
                                    </p>
                                    <div className="grid grid-cols-1 gap-3">
                                        {[0, 1, 2, 3].map(lvl => (
                                            <button 
                                                key={lvl}
                                                onClick={() => setFormData({...formData, requiredCertLevel: lvl})}
                                                className={`p-4 rounded-2xl flex items-center justify-between border-2 transition-all ${formData.requiredCertLevel === lvl ? 'border-indigo-600 bg-white shadow-sm' : 'border-transparent bg-white/50 hover:bg-white'}`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ${formData.requiredCertLevel === lvl ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                                        L{lvl}
                                                    </div>
                                                    <span className="text-sm font-bold text-gray-700">
                                                        {lvl === 0 ? 'Anyone can join' : `Level ${lvl}+ Required`}
                                                    </span>
                                                </div>
                                                {formData.requiredCertLevel === lvl && <Check size={18} className="text-indigo-600" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 5 && (
                            <motion.div 
                                key="step5"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-6"
                            >
                                <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 text-center space-y-4 relative overflow-hidden">
                                     <div className="relative z-10">
                                        <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
                                            <Zap size={32} />
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900">{formData.title || 'Untitled Circle'}</h3>
                                        <div className="flex justify-center gap-2 mt-2">
                                            <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-gray-500 shadow-sm">{formData.category}</span>
                                            <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-gray-500 shadow-sm">{formData.language}</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 mt-8">
                                            <div className="text-left p-4 bg-white rounded-2xl shadow-sm">
                                                <p className="text-[10px] uppercase font-black text-gray-400">Time</p>
                                                <p className="text-sm font-bold text-gray-800">{formData.scheduledAt ? new Date(formData.scheduledAt).toLocaleString() : 'Not set'}</p>
                                            </div>
                                            <div className="text-left p-4 bg-white rounded-2xl shadow-sm">
                                                <p className="text-[10px] uppercase font-black text-gray-400">Settings</p>
                                                <p className="text-sm font-bold text-gray-800">{formData.isPublic ? 'Public' : 'Private'} • {formData.maxParticipants} slots</p>
                                            </div>
                                        </div>
                                     </div>
                                     {/* Background decoration */}
                                     <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl text-indigo-500" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between sticky bottom-0">
                    <button 
                        onClick={prevStep}
                        disabled={step === 1}
                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${step === 1 ? 'opacity-0' : 'hover:bg-gray-200 text-gray-600'}`}
                    >
                        <ArrowLeft size={18} /> Back
                    </button>
                    
                    {step < 5 ? (
                        <button 
                            onClick={nextStep}
                            disabled={!formData.title && step === 1}
                            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:opacity-50"
                        >
                            Next <ArrowRight size={18} />
                        </button>
                    ) : (
                        <button 
                            onClick={handleSubmit}
                            className="flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-2xl font-bold shadow-lg shadow-gray-200 hover:bg-black transition-all"
                        >
                            Confirm & Launch <Check size={18} />
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default SessionCreateWizard;
