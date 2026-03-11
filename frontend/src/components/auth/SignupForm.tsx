import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Headphones, 
  ChevronRight, 
  Check, 
  Info, 
  Globe,
  Star,
  Heart,
  BookOpen,
  Users,
  ShieldCheck
} from 'lucide-react';
import { authAPI } from '../../services/api';
import { Link } from 'react-router-dom';

const ROLES = [
  {
    id: 'listener',
    title: 'Listener',
    subtitle: 'I come here to practice listening & support others',
    icon: <Headphones className="w-10 h-10" />,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    activeColor: 'bg-indigo-600 text-white border-indigo-600'
  },
  {
    id: 'speaker',
    title: 'Speaker',
    subtitle: 'I want to share and get heard',
    icon: <User className="w-10 h-10" />,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    activeColor: 'bg-emerald-600 text-white border-emerald-600'
  }
];

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ta', name: 'Tamil' },
  { code: 'es', name: 'Spanish' }
];

const JOIN_REASONS = [
  { id: 'share_story', label: 'To share my story', icon: <Heart className="w-4 h-4" /> },
  { id: 'practice_listening', label: 'To practice listening', icon: <Headphones className="w-4 h-4" /> },
  { id: 'learn_skills', label: 'To learn empathy skills / certification', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'volunteer', label: 'To volunteer as facilitator', icon: <Users className="w-4 h-4" /> },
  { id: 'support_friends', label: 'To support friends/community', icon: <Star className="w-4 h-4" /> }
];

export default function SignupForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any>(null);

  const [formData, setFormData] = useState({
    role: '',
    language: 'en',
    full_name: '',
    display_name: '',
    gender: '',
    pronouns: '',
    mobile_number: '',
    join_reasons: [] as string[],
    short_reason: '',
    spoken_languages: ['en'] as string[],
    consent_terms: false,
    consent_analytics: false,
    prefer_anonymous: false
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number) => {
    const errors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.role) errors.role = "Please select your role";
    } else if (currentStep === 2) {
      if (!formData.prefer_anonymous && !formData.full_name) {
         errors.full_name = "Please enter your name (2–80 characters) or choose 'Prefer anonymous'.";
      } else if (formData.full_name && (formData.full_name.length < 2 || formData.full_name.length > 80)) {
        errors.full_name = "Name must be between 2 and 80 characters.";
      }
      if (formData.mobile_number && !/^\+\d{10,15}$/.test(formData.mobile_number)) {
        errors.mobile_number = "Enter a valid phone number with country code (e.g., +919000000000).";
      }
    } else if (currentStep === 3) {
      if (!formData.display_name) errors.display_name = "Display name is required.";
      else if (formData.display_name.length < 3 || formData.display_name.length > 24) {
        errors.display_name = "Display name must be 3–24 characters.";
      }
      if (formData.join_reasons.length === 0) errors.join_reasons = "Select at least one reason.";
      if (formData.short_reason.length < 15 || formData.short_reason.length > 250) {
        errors.short_reason = "Please tell us briefly why you joined (15–250 characters).";
      }
    } else if (currentStep === 4) {
      if (!formData.consent_terms) errors.consent_terms = "You must accept Terms & Privacy to create an account.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(s => s + 1);
    }
  };

  const prevStep = () => setStep(s => s - 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as any;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error on change
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleReasonToggle = (id: string) => {
    setFormData(prev => {
      const reasons = prev.join_reasons.includes(id)
        ? prev.join_reasons.filter(r => r !== id)
        : [...prev.join_reasons, id];
      return { ...prev, join_reasons: reasons };
    });
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setLoading(true);
    setError(null);
    
    try {
      const res = await authAPI.register(formData);
      setSuccessData(res.data);
      setStep(5);
    } catch (err: any) {
      setError(err.response?.data?.detail || "An error occurred during signup.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="max-w-xl mx-auto py-12 px-4 sm:px-6">
      <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-gray-50/50 p-6 border-b border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Create new account</h2>
            <span className="text-sm font-medium text-gray-400">Step {step} of 4</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div 
                key={s}
                className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${
                  step >= s ? 'bg-indigo-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Which describes you today?</h3>
                  <p className="text-gray-500">Every journey in EmpathLink starts with a choice of role.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ROLES.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => setFormData(prev => ({ ...prev, role: role.id }))}
                      className={`relative flex flex-col items-center p-8 rounded-2xl border-2 text-center transition-all duration-300 group ${
                        formData.role === role.id 
                          ? role.activeColor + ' ring-4 ring-indigo-100' 
                          : 'bg-white border-gray-100 hover:border-indigo-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`mb-4 p-4 rounded-xl transition-colors duration-300 ${
                        formData.role === role.id ? 'bg-white/20' : 'bg-gray-50'
                      }`}>
                        {role.icon}
                      </div>
                      <h4 className="text-lg font-bold mb-1">{role.title}</h4>
                      <p className={`text-sm ${
                        formData.role === role.id ? 'text-indigo-100' : 'text-gray-500'
                      }`}>
                        {role.subtitle}
                      </p>
                      {formData.role === role.id && (
                        <div className="absolute top-3 right-3">
                          <Check className="w-5 h-5" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                {validationErrors.role && <p className="text-red-500 text-sm">{validationErrors.role}</p>}

                <div className="space-y-2 pt-4">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-indigo-500" />
                    Preferred language
                  </label>
                  <select 
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all cursor-pointer"
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-400">We’ll show localized prompts and the training in this language.</p>
                </div>

                <button 
                  onClick={nextStep}
                  className="w-full btn-primary"
                >
                  Continue
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Personal details</h3>
                  <p className="text-gray-500">Tell us a bit about yourself. Only your display name will be public.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-sm font-semibold text-gray-700">Full name (or real name)</label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        name="prefer_anonymous"
                        checked={formData.prefer_anonymous}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-xs text-gray-500 group-hover:text-indigo-600 transition-colors">Prefer anonymous</span>
                    </label>
                  </div>
                  <input 
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleInputChange}
                    disabled={formData.prefer_anonymous}
                    placeholder={formData.prefer_anonymous ? "Private" : "Your name or display name"}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all disabled:bg-gray-50"
                  />
                  {validationErrors.full_name && <p className="text-red-500 text-sm">{validationErrors.full_name}</p>}
                  <p className="text-xs text-gray-400 italic">This is private by default; choose a display name for public use in step 3.</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Gender (optional)</label>
                      <select 
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                      >
                        <option value="">Select</option>
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="non_binary">Non-binary</option>
                        <option value="prefer_not_say">Prefer not to say</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-semibold text-gray-700">Pronouns (optional)</label>
                        <input 
                          name="pronouns"
                          value={formData.pronouns}
                          onChange={handleInputChange}
                          placeholder="she/her..."
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                        />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Mobile number (optional, helps verification)</label>
                    <input 
                      name="mobile_number"
                      value={formData.mobile_number}
                      onChange={handleInputChange}
                      placeholder="+ country-code-number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    />
                    {validationErrors.mobile_number && <p className="text-red-500 text-sm">{validationErrors.mobile_number}</p>}
                    <p className="text-xs text-gray-400">Add +[country code][number]. We’ll send an OTP to verify.</p>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 btn-outline">Back</button>
                  <button onClick={nextStep} className="flex-2 btn-primary">
                    Next Step
                    <ChevronRight className="w-5 h-5" />
                  </button>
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
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Profile & Intent</h3>
                  <p className="text-gray-500">How you’ll appear to others and why you’re here.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Display name</label>
                    <input 
                      name="display_name"
                      value={formData.display_name}
                      onChange={handleInputChange}
                      placeholder="e.g. empathy_star"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                    />
                    {validationErrors.display_name && <p className="text-red-500 text-sm">{validationErrors.display_name}</p>}
                    <p className="text-xs text-gray-400">Short name shown in rooms (3–24 characters).</p>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-gray-700">Why are you joining EmpathLink?</label>
                    <div className="flex flex-wrap gap-2">
                      {JOIN_REASONS.map(reason => (
                        <button
                          key={reason.id}
                          onClick={() => handleReasonToggle(reason.id)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all duration-200 ${
                            formData.join_reasons.includes(reason.id)
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
                          }`}
                        >
                          {reason.icon}
                          {reason.label}
                        </button>
                      ))}
                    </div>
                    {validationErrors.join_reasons && <p className="text-red-500 text-sm">{validationErrors.join_reasons}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">In one short sentence, why are you joining?</label>
                    <textarea 
                      name="short_reason"
                      value={formData.short_reason}
                      onChange={handleInputChange}
                      placeholder="I want to learn to support my friends during crises."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-none"
                    />
                    {validationErrors.short_reason && <p className="text-red-500 text-sm">{validationErrors.short_reason}</p>}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 btn-outline">Back</button>
                  <button onClick={nextStep} className="flex-2 btn-primary">
                    Next Step
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Privacy & Consent</h3>
                  <p className="text-gray-500">Your safety and privacy are our top priority.</p>
                </div>

                <div className="space-y-4">
                  <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex gap-4">
                    <div className="bg-indigo-100 p-2 rounded-lg h-fit">
                      <ShieldCheck className="w-6 h-6 text-indigo-600" />
                    </div>
                    <p className="text-sm text-indigo-700 leading-relaxed">
                      We keep your identity private by default. Transcripts are off by default. You can opt-in per session to record or save transcripts. We will never sell your personal data.
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <label className="flex gap-4 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        name="consent_terms"
                        checked={formData.consent_terms}
                        onChange={handleInputChange}
                        className="mt-1 w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="space-y-1">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">I agree to the Terms of Service and Privacy Policy</span>
                        <p className="text-xs text-gray-400">Required to create an account and participate in sessions.</p>
                      </div>
                    </label>
                    {validationErrors.consent_terms && <p className="text-red-500 text-sm">{validationErrors.consent_terms}</p>}

                    <label className="flex gap-4 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        name="consent_analytics"
                        checked={formData.consent_analytics}
                        onChange={handleInputChange}
                        className="mt-1 w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="space-y-1">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">I agree to optional session analytics & anonymous research</span>
                        <p className="text-xs text-gray-400">Helps us improve the platform for the community.</p>
                      </div>
                    </label>
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-medium flex gap-2">
                    <Info className="w-5 h-5" />
                    {error}
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 btn-outline" disabled={loading}>Back</button>
                  <button 
                    onClick={handleSubmit} 
                    className={`flex-2 btn-primary ${loading ? 'opacity-80' : ''}`}
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                         Saving...
                      </div>
                    ) : (
                      <>
                        Create Account
                        <ChevronRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div 
                key="step5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8 py-4"
              >
                <div className="relative">
                  <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 scale-125 animate-pulse">
                    <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center animate-bounce shadow-xl shadow-indigo-200">
                      <Check className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="absolute top-0 right-1/4"
                  >
                    <div className="bg-emerald-500 text-white p-2 rounded-full shadow-lg">
                      <Star className="w-5 h-5" />
                    </div>
                  </motion.div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-3xl font-extrabold text-gray-900">Account created!</h3>
                  <p className="text-gray-500 max-w-sm mx-auto">
                    Welcome to EmpathLink, <span className="text-indigo-600 font-bold">{formData.display_name}</span>. 
                    {successData?.mobile_verification_required && " Check your phone for the OTP."}
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-left space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                       <Info className="w-5 h-5 text-indigo-600" />
                    </div>
                    <h4 className="font-bold text-gray-900">Next step: {formData.role === 'listener' ? 'Training' : 'Demo Practice'}</h4>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {formData.role === 'listener' 
                      ? "Complete a 10-min micro training to earn your first listening credits." 
                      : "You’ll join a practice demo before joining public circles to ensure a safe environment."}
                  </p>
                  <button 
                    onClick={() => window.location.href = successData?.next_step || '/dashboard'}
                    className="w-full btn-primary mt-2"
                  >
                    {formData.role === 'listener' ? 'Start Training' : 'Start Demo Practice'}
                  </button>
                </div>

                <p className="text-xs text-gray-400">
                  Prefer to explore first? <a href="/dashboard" className="text-indigo-500 hover:underline">Go to Dashboard</a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
