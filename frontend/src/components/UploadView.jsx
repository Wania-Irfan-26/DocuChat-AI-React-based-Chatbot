import { Upload, FileText, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function UploadView({ files, onFileSelect, onRemoveFile, onProcess }) {
  return (
    <main className="pt-24 pb-24 px-6 max-w-4xl mx-auto w-full">
      {/* Hero Header */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-[3.5rem] font-extrabold tracking-[-0.03em] leading-none bg-gradient-to-br from-indigo-700 via-indigo-500 to-violet-500 dark:from-indigo-400 dark:via-indigo-300 dark:to-violet-400 bg-clip-text text-transparent">
          DocuChat
        </h1>
        <p className="text-2xl font-bold text-on-surface-variant dark:text-slate-400 max-w-2xl mx-auto">
          Upload your documents and start chatting with AI
        </p>
      </div>

      {/* Main Upload Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 rounded-xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] p-8 space-y-8"
      >
        {/* Drag & Drop Area */}
        <div className="relative group">
          <label className="border-2 border-dashed border-outline-variant dark:border-slate-600 rounded-xl p-12 bg-slate-50/50 dark:bg-slate-700/30 transition-all duration-300 hover:border-primary hover:bg-indigo-50/30 flex flex-col items-center justify-center text-center cursor-pointer">
            <div className="w-16 h-16 bg-surface-container-high dark:bg-slate-700 rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <p className="text-base font-bold text-on-surface dark:text-slate-200">Click to upload or drag and drop</p>
              <p className="text-sm text-on-surface-variant dark:text-slate-400">TXT, PDF, or DOCX (max. 10MB each)</p>
            </div>
            <input
              type="file"
              multiple
              accept=".pdf,.txt,.docx"
              className="hidden"
              onChange={(e) => onFileSelect(e.target.files)}
            />
          </label>
        </div>

        {/* Ready Files List */}
        {files.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-outline dark:text-slate-400 uppercase tracking-widest">Ready Files</h3>
              <span className="text-sm text-primary font-semibold">{files.length} documents selected</span>
            </div>
            <div className="grid gap-3">
              {files.map((file) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={file.id}
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-lg border border-slate-100 dark:border-slate-600 group hover:border-indigo-200 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white dark:bg-slate-600 rounded flex items-center justify-center text-primary shadow-sm border border-slate-100 dark:border-slate-500">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-on-surface dark:text-slate-200">{file.name}</p>
                      <p className="text-xs text-on-surface-variant dark:text-slate-400">{file.size} • Ready to process</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveFile(file.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors active:scale-90"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="pt-6">
          <button
            onClick={onProcess}
            disabled={files.length === 0}
            className="w-full bg-primary text-white py-5 rounded-xl text-base font-bold shadow-lg shadow-primary/20 hover:bg-primary-container transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed"
          >
            Process Documents
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-center mt-4 text-xs text-on-surface-variant dark:text-slate-400">
            By proceeding, you agree to our <span className="underline hover:text-primary cursor-pointer">Terms of Service</span>
          </p>
        </div>
      </motion.div>

      {/* Decorative Background */}
      <div className="fixed -z-10 top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-indigo-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-slate-200/20 rounded-full blur-3xl"></div>
      </div>
    </main>
  );
}
