import { createContext, useContext, useState, useCallback } from 'react';
import {
  conversations as initialConversations,
  emptyContext,
  welcomeMessage,
  demoResponses,
} from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState('conv-1');
  const [isTyping, setIsTyping] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeId);

  const selectConversation = useCallback((id) => {
    setActiveId(id);
    setIsTyping(false);
  }, []);

  const startNewChat = useCallback(() => {
    const newId = `conv-${Date.now()}`;
    const newConv = {
      id: newId,
      title: 'New conversation',
      date: 'Today',
      active: true,
      messages: [welcomeMessage],
      context: { ...emptyContext },
    };

    setConversations((prev) => [newConv, ...prev]);
    setActiveId(newId);
    setIsTyping(false);
  }, []);

  const sendMessage = useCallback(
    (text) => {
      if (!text.trim() || isTyping) return;

      const userMsg = {
        id: `m-${Date.now()}`,
        role: 'user',
        content: text.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId
            ? {
                ...c,
                title: c.messages.length <= 1 ? text.trim().slice(0, 40) : c.title,
                messages: [...c.messages.filter((m) => !m.isWelcome), userMsg],
              }
            : c
        )
      );

      setIsTyping(true);

      setTimeout(() => {
        const response1 = {
          id: `m-${Date.now()}-1`,
          role: 'assistant',
          content: demoResponses[0].content,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          memoryRef: demoResponses[0].memoryRef,
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeId ? { ...c, messages: [...c.messages, response1] } : c
          )
        );

        setTimeout(() => {
          const response2 = {
            id: `m-${Date.now()}-2`,
            role: 'assistant',
            content: demoResponses[1].content,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };

          setConversations((prev) =>
            prev.map((c) =>
              c.id === activeId
                ? {
                    ...c,
                    context: initialConversations[0].context,
                    messages: [...c.messages, response2],
                  }
                : c
            )
          );
          setIsTyping(false);
        }, 800);
      }, 600);
    },
    [activeId, isTyping]
  );

  return (
    <AppContext.Provider
      value={{
        conversations,
        activeId,
        activeConversation,
        isTyping,
        settingsOpen,
        setSettingsOpen,
        selectConversation,
        startNewChat,
        sendMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
