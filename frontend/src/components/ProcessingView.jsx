import { Loader2, FileText, Brain, Sparkles, Lock, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function ProcessingView({ currentFile, progress }) {
  return (
    <main className="min-h-screen flex items-center justify-center py-20 px-6 w-full">
      <div className="max-w-[500px] w-full flex flex-col items-center text-center space-y-8">
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-2xl scale-150"></div>
          <div className="relative z-10 w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-on-background">
            Processing and analyzing your documents...
          </h1>
          <p className="text-base text-outline max-w-[400px] mx-auto">
            We're extracting intelligence and preparing your personal AI research assistant.
          </p>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="absolute left-0 top-0 h-full bg-primary rounded-full animate-shimmer"
          ></motion.div>
        </div>

        <div className="grid grid-cols-3 gap-4 w-full">
          <StepCard
            icon={<FileText className="w-5 h-5" />}
            label="OCR Extraction"
            active={progress > 20}
            completed={progress > 40}
          />
          <StepCard
            icon={<Brain className="w-5 h-5" />}
            label="Vector Mapping"
            active={progress > 50}
            completed={progress > 70}
          />
          <StepCard
            icon={<Sparkles className="w-5 h-5" />}
            label="Context Tuning"
            active={progress > 80}
            completed={progress >= 100}
          />
        </div>

        <div className="pt-8">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Lock className="w-4 h-4 fill-slate-400/20" />
            Your data is encrypted and processed securely.
          </div>
        </div>
      </div>

      {/* Floating Status Bar */}
      {currentFile && (
        <motion.div
          initial={{ y: 100, x: '-50%' }}
          animate={{ y: 0, x: '-50%' }}
          className="fixed bottom-12 left-1/2 flex items-center gap-4 bg-white px-6 py-3 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-slate-100/50 backdrop-blur-md"
        >
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
               <div className="w-full h-full bg-indigo-50 flex items-center justify-center">
                 <FileText className="w-3 h-3 text-indigo-400" />
               </div>
            </div>
            <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
          </div>
          <p className="text-sm text-on-surface-variant whitespace-nowrap">
            <span className="font-bold text-indigo-900">{currentFile}</span> analyzed
          </p>
        </motion.div>
      )}

      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] bg-slate-200/40 rounded-full blur-[80px]"></div>
      </div>
    </main>
  );
}

function StepCard({ icon, label, active, completed }) {
  return (
    <div className={cn(
      "bg-white dark:bg-slate-800 p-4 rounded-xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-700 flex flex-col items-center gap-2 transition-all duration-500",
      !active && "opacity-50 grayscale",
      completed && "border-green-200 bg-green-50/20"
    )}>
      <div className={cn(
        "text-indigo-600 transition-transform duration-500",
        active && "scale-110"
      )}>
        {icon}
      </div>
      <span className="text-[10px] sm:text-xs font-bold text-outline dark:text-slate-400 text-center leading-tight">{label}</span>
    </div>
  );
}
