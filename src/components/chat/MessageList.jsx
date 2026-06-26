import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import './MessageList.css';

export default function MessageList({ messages, isTyping }) {
  const visibleMessages = messages.filter((m) => !m.isWelcome || messages.length === 1);

  return (
    <div className="message-list" role="log" aria-live="polite" aria-label="Chat messages">
      {visibleMessages.length === 0 && (
        <div className="message-list__empty">
          <p className="message-list__empty-title">What can I help you resolve?</p>
          <p className="message-list__empty-text">
            I remember your past incidents. Paste an error or describe the issue.
          </p>
        </div>
      )}

      {visibleMessages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {isTyping && <TypingIndicator />}
    </div>
  );
}
