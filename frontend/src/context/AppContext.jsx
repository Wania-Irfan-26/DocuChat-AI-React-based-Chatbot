import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [archivedChats, setArchivedChats] = useState([]);
  const [activeModal, setActiveModal] = useState(null); // 'about' | 'howItWorks' | 'settings' | 'support'

  const archiveChat = (chat) => {
    setArchivedChats((prev) => [chat, ...prev]);
  };

  const unarchiveChat = (id) => {
    setArchivedChats((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      archivedChats, archiveChat, unarchiveChat,
      activeModal, setActiveModal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
