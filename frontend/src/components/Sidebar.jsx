import { useState } from 'react';
import {
  MessageSquare,
  Archive,
  FileText,
  Settings,
  HelpCircle,
  Upload,
  Beaker,
  ArchiveRestore,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useApp } from '../context/AppContext';

export function Sidebar({ activeView, onViewChange, files, onArchive }) {
  const { archivedChats, unarchiveChat, setActiveModal } = useApp();
  const [showArchived, setShowArchived] = useState(false);

  return (
    <aside className="h-screen w-64 flex-col border-r border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900 flex shrink-0">
      <div className="flex flex-col py-6 gap-2 h-full">

        {/* Header */}
        <div className="px-6 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center">
              <Beaker className="text-white w-4 h-4 fill-white/20" />
            </div>
            <div>
              <div className="text-xs font-bold text-on-surface dark:text-slate-200">Research Lab</div>
              <div className="text-[10px] text-on-surface-variant dark:text-slate-400 font-medium uppercase tracking-widest">Enterprise Tier</div>
            </div>
          </div>
          <button
            onClick={() => onViewChange('UPLOAD')}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-lg text-xs font-bold hover:bg-primary transition-all duration-150 active:opacity-80"
          >
            <Upload className="w-4 h-4" />
            Upload Document
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto hide-scrollbar space-y-1">

          {/* Active Chats toggle */}
          <button
            onClick={() => setShowArchived(false)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-150 rounded-lg mx-2",
              !showArchived
                ? "text-indigo-700 dark:text-indigo-400 font-semibold bg-indigo-50 dark:bg-indigo-900/30"
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
            style={{ width: 'calc(100% - 16px)' }}
          >
            <MessageSquare className="w-5 h-5 shrink-0" />
            <span className="text-sm">Active Chats</span>
          </button>

          {/* Archive button */}
          <button
            onClick={() => setShowArchived(true)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-150 rounded-lg mx-2",
              showArchived
                ? "text-indigo-700 dark:text-indigo-400 font-semibold bg-indigo-50 dark:bg-indigo-900/30"
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
            style={{ width: 'calc(100% - 16px)' }}
          >
            <Archive className="w-5 h-5 shrink-0" />
            <span className="text-sm">Archived Chats</span>
            {archivedChats.length > 0 && (
              <span className="ml-auto text-[10px] bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 font-bold px-1.5 py-0.5 rounded-full">
                {archivedChats.length}
              </span>
            )}
          </button>

          {/* Archive current chat */}
          {activeView === 'CHAT' && !showArchived && (
            <button
              onClick={onArchive}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg mx-2 transition-all duration-150 cursor-pointer text-sm"
              style={{ width: 'calc(100% - 16px)' }}
            >
              <Archive className="w-5 h-5 shrink-0 text-amber-500" />
              <span className="text-sm">Archive This Chat</span>
            </button>
          )}

          {/* Content based on toggle */}
          {!showArchived ? (
            /* Active: Documents list */
            <div className="mt-6 px-6">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Documents</h3>
              <div className="space-y-3">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer group">
                    <FileText className={cn("w-4 h-4", file.type === 'pdf' ? "text-indigo-400" : "text-slate-400")} />
                    <span className="text-sm text-slate-600 dark:text-slate-300 truncate group-hover:text-primary transition-colors">{file.name}</span>
                  </div>
                ))}
                {files.length === 0 && (
                  <div className="text-xs text-slate-400 italic px-2">No documents yet</div>
                )}
              </div>
            </div>
          ) : (
            /* Archived chats list */
            <div className="mt-6 px-6">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Archived</h3>
              <div className="space-y-3">
                {archivedChats.length === 0 && (
                  <div className="text-xs text-slate-400 italic px-2">No archived chats</div>
                )}
                {archivedChats.map((chat) => (
                  <div key={chat.id} className="flex items-start justify-between gap-2 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="text-xs text-slate-600 dark:text-slate-300 truncate">{chat.title}</span>
                    </div>
                    <button
                      onClick={() => unarchiveChat(chat.id)}
                      title="Unarchive"
                      className="shrink-0 flex items-center gap-1 text-[10px] text-indigo-600 dark:text-indigo-400 hover:underline font-bold"
                    >
                      <ArchiveRestore className="w-3 h-3" />
                      Restore
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="px-2 pt-4 border-t border-slate-100 dark:border-slate-700">
          <button
            onClick={() => setActiveModal('settings')}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-150 cursor-pointer"
          >
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Settings</span>
          </button>
          <button
            onClick={() => setActiveModal('support')}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-150 cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Support</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
