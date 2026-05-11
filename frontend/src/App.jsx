/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import "./index.css";
import { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { UploadView } from './components/UploadView';
import { ProcessingView } from './components/ProcessingView';
import { ChatView } from './components/ChatView';
import { chatWithAI, MOCK_CONTEXTS } from './services/ai';
import API_BASE_URL from './config';

function AppInner() {
  const { darkMode, archiveChat } = useApp();

  // Apply dark class to <html> so all dark: variants work reliably
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const [view, setView] = useState('UPLOAD');
  const [files, setFiles] = useState([]);
  const [rawFiles, setRawFiles] = useState([]);
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am DocuChat. Upload your documents to get started!',
      timestamp: Date.now(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);

  const handleFileSelect = (selectedFiles) => {
    if (!selectedFiles) return;
    const fileArray = Array.from(selectedFiles);
    const newFiles = fileArray.map((f) => ({
      id: Math.random().toString(36).substring(2, 11),
      name: f.name,
      size: (f.size / (1024 * 1024)).toFixed(1) + ' MB',
      type: f.name.split('.').pop() || 'file',
      status: 'ready',
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    setRawFiles((prev) => [...prev, ...fileArray]);
  };

  const handleRemoveFile = (id) => {
    const idx = files.findIndex((f) => f.id === id);
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setRawFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleProcess = async () => {
    setView('PROCESSING');
    setProcessingProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', rawFiles[0]);
      await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });
    } catch (e) {
      console.error('Upload failed:', e);
    }

    const interval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setView('CHAT');
            setMessages([
              {
                id: 'init',
                role: 'assistant',
                content: `Success! I have analyzed **${files.length}** document(s). You can now ask me anything about:\n\n${files.map(f => `- ${f.name}`).join('\n')}`,
                timestamp: Date.now(),
              },
            ]);
          }, 500);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  const handleSendMessage = async (content) => {
    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const context = files.length > 0 ? MOCK_CONTEXTS[files[0].name] : undefined;
    const aiResponse = await chatWithAI(content, context);

    const assistantMsg = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const handleReset = () => {
    setMessages([]);
    setView('UPLOAD');
    setFiles([]);
    setRawFiles([]);
    fetch(`${API_BASE_URL}/reset`, { method: 'POST' }).catch(() => {});
  };

  const handleArchive = () => {
    archiveChat({
      id: Date.now().toString(),
      title: files[0]?.name || 'Chat session',
      messages,
      files,
      archivedAt: Date.now(),
    });
    // Do NOT reset or redirect — stay on current chat page
  };

  const currentFileName = files.length > 0 ? files[0].name : undefined;

  return (
    <div className="flex h-screen overflow-hidden w-full bg-surface dark:bg-[#0f1117] text-on-surface dark:text-slate-200">
        {view === 'CHAT' && (
          <Sidebar
            activeView={view}
            onViewChange={setView}
            files={files}
            onArchive={handleArchive}
          />
        )}

        <div className="flex-1 flex flex-col relative bg-white dark:bg-[#13151f] h-screen overflow-hidden">
          {view === 'UPLOAD' && (
            <div className="flex-1 flex flex-col overflow-y-auto hide-scrollbar">
              <Header title="DocuChat" showNav className="fixed top-0 left-0 w-full" />
              <UploadView
                files={files}
                onFileSelect={handleFileSelect}
                onRemoveFile={handleRemoveFile}
                onProcess={handleProcess}
              />
            </div>
          )}

          {view === 'PROCESSING' && (
            <div className="flex-1 flex flex-col overflow-y-auto hide-scrollbar">
              <Header title="DocuChat" className="fixed top-0 left-0 w-full" />
              <ProcessingView progress={processingProgress} currentFile={currentFileName} />
            </div>
          )}

          {view === 'CHAT' && (
            <div className="flex-1 flex flex-col h-full overflow-hidden">
              <Header
                title="DocuChat"
                subtitle="Ask anything about your documents"
                showReset
                onReset={handleReset}
              />
              <ChatView
                messages={messages}
                onSendMessage={handleSendMessage}
                isTyping={isTyping}
              />
            </div>
          )}
        </div>
      </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
