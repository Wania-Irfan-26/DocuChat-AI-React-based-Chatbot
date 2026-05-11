import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export function ChatView({ messages, onSendMessage, isTyping }) {
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col relative bg-white dark:bg-[#13151f] h-full overflow-hidden">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto pt-8 pb-32 px-6 flex flex-col gap-6 hide-scrollbar max-w-[900px] mx-auto w-full"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex w-full gap-4",
                msg.role === 'user' ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 fill-indigo-600/10" />
                </div>
              )}

              <div className={cn(
                "max-w-[80%] p-4 rounded-xl shadow-sm",
                msg.role === 'user'
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-on-surface dark:text-slate-200 border border-slate-100 dark:border-slate-700 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]"
              )}>
                <div className="prose prose-sm max-w-none text-inherit dark:prose-invert">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <div className="flex justify-start w-full gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-full flex items-center gap-1.5 border border-slate-100 dark:border-slate-700">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
                className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Input */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-white dark:from-[#13151f] via-white/90 dark:via-[#13151f]/90 to-transparent">
        <form
          onSubmit={handleSubmit}
          className="max-w-[900px] mx-auto relative group"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-on-surface dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-6 py-4 pr-16 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/50 focus:border-indigo-600 outline-none transition-all shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] text-sm"
            placeholder="Ask a question about your documents..."
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 disabled:opacity-50 disabled:shadow-none"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
        <p className="text-center mt-3 text-[10px] text-slate-400 dark:text-slate-600 font-medium lowercase">DocuChat can make mistakes. Verify important information.</p>
      </div>
    </div>
  );
}
