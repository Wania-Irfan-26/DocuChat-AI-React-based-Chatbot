import { useState, useRef, useEffect } from 'react';
import { Bell, RotateCcw, Sun, Moon, User, Settings, LogOut, X, Upload, Zap, MessageSquare, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { useApp } from '../context/AppContext';

const DUMMY_NOTIFICATIONS = [
  { id: 1, text: 'Your document was processed successfully.', time: '2m ago', unread: true },
  { id: 2, text: 'New feature: Dark mode is now available!', time: '1h ago', unread: true },
  { id: 3, text: 'DocuChat v1.2 released with improved accuracy.', time: '3h ago', unread: false },
  { id: 4, text: 'Welcome to DocuChat! Upload a doc to get started.', time: '1d ago', unread: false },
];

const FAQ = [
  { q: 'What file types are supported?', a: 'Currently PDF and TXT files up to 10MB each.' },
  { q: 'Is my data stored permanently?', a: 'No. Files are processed in memory and deleted after your session ends.' },
  { q: 'How accurate are the answers?', a: 'Answers are based on the content of your uploaded document. Always verify critical information.' },
  { q: 'Can I upload multiple files?', a: 'You can select multiple files, but only the first file is used for the current chat session.' },
  { q: 'What AI model powers DocuChat?', a: 'DocuChat uses GPT-4o-mini via OpenAI, combined with LangChain for retrieval.' },
];

function useOutsideClick(ref, handler) {
  useEffect(() => {
    const listener = (e) => { if (ref.current && !ref.current.contains(e.target)) handler(); };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}

function DoodleAvatar({ className }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="20" cy="20" r="20" fill="#e0e7ff" />
      <circle cx="20" cy="15" r="7" fill="#6366f1" />
      <path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" fill="#6366f1" />
    </svg>
  );
}

// Reusable modal backdrop
function Modal({ onClose, children }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 dark:border-slate-700 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 text-left gap-4"
      >
        <span className="text-sm font-semibold text-on-surface dark:text-slate-200">{q}</span>
        <ChevronDown className={cn("w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && <p className="text-sm text-slate-500 dark:text-slate-400 pb-3 leading-relaxed">{a}</p>}
    </div>
  );
}

function ToggleSwitch({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={cn("relative w-11 h-6 rounded-full transition-colors duration-200", on ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-600")}
    >
      <span className={cn("absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200", on && "translate-x-5")} />
    </button>
  );
}

function SettingRow({ label, desc, on, onToggle }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-xl">
      <div>
        <p className="text-sm font-semibold text-on-surface dark:text-slate-200">{label}</p>
        <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
      </div>
      <ToggleSwitch on={on} onToggle={onToggle} />
    </div>
  );
}

function SettingsContent({ darkMode, setDarkMode }) {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [autoClear, setAutoClear] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  return (
    <div className="space-y-4">
      <SettingRow label="Dark Mode" desc="Switch between light and dark theme" on={darkMode} onToggle={() => setDarkMode(!darkMode)} />
      <SettingRow label="Email Notifications" desc="Receive updates about your documents" on={emailNotifs} onToggle={() => setEmailNotifs(!emailNotifs)} />
      <SettingRow label="Auto-clear on Reset" desc="Clear uploaded files when resetting chat" on={autoClear} onToggle={() => setAutoClear(!autoClear)} />
      <SettingRow label="Compact Mode" desc="Reduce spacing for a denser layout" on={compactMode} onToggle={() => setCompactMode(!compactMode)} />
    </div>
  );
}

export function Header({ title, subtitle, showReset, onReset, className, showNav }) {
  const { darkMode, setDarkMode, activeModal, setActiveModal } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [notifications, setNotifications] = useState(DUMMY_NOTIFICATIONS);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useOutsideClick(notifRef, () => setShowNotifs(false));
  useOutsideClick(profileRef, () => setShowProfile(false));

  const unreadCount = notifications.filter((n) => n.unread).length;
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  const modal = activeModal;
  const setModal = setActiveModal;

  return (
    <>
      <header className={cn(
        "h-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-700 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex justify-between items-center z-50 transition-all duration-300",
        className
      )}>
        {/* Left */}
        <div className="flex items-center gap-8">
          <h1
            className="text-xl font-bold tracking-tight text-indigo-900 dark:text-indigo-300 cursor-pointer"
            onClick={() => window.location.reload()}
          >
            {title}
          </h1>
          {showNav && (
            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => setModal('about')}
                className="text-indigo-700 dark:text-indigo-400 font-semibold hover:text-indigo-900 dark:hover:text-indigo-200 transition-colors duration-200"
              >
                About
              </button>
              <button
                onClick={() => setModal('howItWorks')}
                className="text-slate-500 dark:text-slate-400 font-medium hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors duration-200"
              >
                How it Works
              </button>
            </nav>
          )}
          {subtitle && (
            <p className="text-[11px] text-slate-400 font-medium tracking-wide hidden sm:block">{subtitle}</p>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {showReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-1.5 border border-slate-200 dark:border-slate-600 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors active:scale-95 duration-200"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Reset Chat</span>
            </button>
          )}

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-8 h-8 flex items-center justify-center rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => { setShowNotifs(!showNotifs); setShowProfile(false); }}
              className="relative w-8 h-8 flex items-center justify-center rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-indigo-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
            {showNotifs && (
              <div className="absolute right-0 top-10 w-80 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                  <span className="text-sm font-bold text-on-surface dark:text-slate-200">Notifications</span>
                  <button onClick={markAllRead} className="text-[11px] text-indigo-600 hover:underline font-medium">Mark all read</button>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={cn(
                      "px-4 py-3 border-b border-slate-50 dark:border-slate-700 last:border-0",
                      n.unread ? "bg-indigo-50/50 dark:bg-indigo-900/20" : ""
                    )}>
                      <p className="text-xs text-on-surface dark:text-slate-300 leading-relaxed">{n.text}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => { setShowProfile(!showProfile); setShowNotifs(false); }}
              className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-slate-600 hover:ring-2 hover:ring-indigo-300 transition-all"
            >
              <DoodleAvatar className="w-full h-full" />
            </button>
            {showProfile && (
              <div className="absolute right-0 top-10 w-48 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                  <p className="text-sm font-bold text-on-surface dark:text-slate-200">My Account</p>
                  <p className="text-[11px] text-slate-400">user@docuchat.ai</p>
                </div>
                <div className="py-1">
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <User className="w-4 h-4" /> Profile
                  </button>
                  <button
                    onClick={() => { setModal('settings'); setShowProfile(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                  <button
                    onClick={() => { setModal('support'); setShowProfile(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <Bell className="w-4 h-4" /> Support
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Modals ── */}

      {modal === 'about' && (
        <Modal onClose={() => setModal(null)}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-on-surface dark:text-slate-100">About DocuChat</h2>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              DocuChat is an AI-powered document assistant that lets you upload PDFs and text files, then have a natural conversation about their contents.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              Powered by <span className="font-semibold text-indigo-600 dark:text-indigo-400">GPT-4o-mini</span> and <span className="font-semibold text-indigo-600 dark:text-indigo-400">LangChain</span>, it extracts meaning from your documents and answers your questions with precision — no more manual searching.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {[
                { label: 'AI Model', value: 'GPT-4o-mini' },
                { label: 'Framework', value: 'LangChain + FastAPI' },
                { label: 'Embeddings', value: 'HuggingFace MiniLM' },
                { label: 'Version', value: 'v1.2.0' },
              ].map((item) => (
                <div key={item.label} className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">{item.label}</p>
                  <p className="text-sm font-semibold text-on-surface dark:text-slate-200 mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {modal === 'howItWorks' && (
        <Modal onClose={() => setModal(null)}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-on-surface dark:text-slate-100">How it Works</h2>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Upload className="w-5 h-5" />, title: '1. Upload your document', desc: 'Select a PDF or TXT file from your device. Files up to 10MB are supported.' },
                { icon: <Zap className="w-5 h-5" />, title: '2. Processing & Indexing', desc: 'DocuChat splits your document into chunks, generates vector embeddings, and stores them in a local vector database.' },
                { icon: <MessageSquare className="w-5 h-5" />, title: '3. Ask questions', desc: 'Type any question. DocuChat retrieves the most relevant chunks and sends them to GPT-4o-mini to generate a precise answer.' },
              ].map((step) => (
                <div key={step.title} className="flex gap-4 p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-300 shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface dark:text-slate-200">{step.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {modal === 'settings' && (
        <Modal onClose={() => setModal(null)}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-on-surface dark:text-slate-100">Settings</h2>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
            </div>
            <SettingsContent darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
        </Modal>
      )}

      {modal === 'support' && (
        <Modal onClose={() => setModal(null)}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-on-surface dark:text-slate-100">Support & FAQ</h2>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {FAQ.map((item) => <FaqItem key={item.q} q={item.q} a={item.a} />)}
            </div>
            <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Need more help? Email us at <span className="text-indigo-600 dark:text-indigo-400 font-semibold">support@docuchat.ai</span></p>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
