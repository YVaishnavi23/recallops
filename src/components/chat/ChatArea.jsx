import { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { suggestedPrompts } from '../../data/mockData';
import MessageList from './MessageList';
import SuggestedPrompts from './SuggestedPrompts';
import ChatInput from './ChatInput';
import './ChatArea.css';

export default function ChatArea() {
  const { activeConversation, isTyping, sendMessage } = useApp();
  const scrollRef = useRef(null);

  const messages = activeConversation?.messages ?? [];
  const showPrompts = messages.length <= 1;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <main className="chat-area">
      <header className="chat-area__header">
        <h1 className="chat-area__title">{activeConversation?.title ?? 'New conversation'}</h1>
        <span className="chat-area__badge">Memory active</span>
      </header>

      <div className="chat-area__messages" ref={scrollRef}>
        <MessageList messages={messages} isTyping={isTyping} />
      </div>

      <div className="chat-area__footer">
        <SuggestedPrompts
          prompts={suggestedPrompts}
          onSelect={sendMessage}
          visible={showPrompts && !isTyping}
        />
        <ChatInput onSend={sendMessage} disabled={isTyping} />
      </div>
    </main>
  );
}
