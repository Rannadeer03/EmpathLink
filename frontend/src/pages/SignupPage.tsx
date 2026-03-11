import SignupForm from '../components/auth/SignupForm';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Smile } from 'lucide-react';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-emerald-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 text-center mb-8">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 mb-6"
        >
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Join the community</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold text-gray-900 tracking-tight"
        >
          Empath<span className="text-indigo-600">Link</span>
        </motion.h1>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="z-10"
      >
        <SignupForm />
      </motion.div>

      {/* Footer Info */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md mt-12 z-10">
        <div className="flex justify-center gap-8 text-gray-400">
           <div className="flex items-center gap-2">
             <Shield className="w-4 h-4" />
             <span className="text-xs font-medium">Privacy First</span>
           </div>
           <div className="flex items-center gap-2">
             <Smile className="w-4 h-4" />
             <span className="text-xs font-medium">Safe Space</span>
           </div>
        </div>
      </div>
    </div>
  );
}
