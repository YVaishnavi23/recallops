import './MessageBubble.css';

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <article
      className={`message-bubble${isUser ? ' message-bubble--user' : ' message-bubble--assistant'}`}
    >
      {!isUser && (
        <div className="message-bubble__avatar" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="#8764B8" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="2" fill="#8764B8" />
          </svg>
        </div>
      )}

      <div className="message-bubble__body">
        <p className="message-bubble__content">{message.content}</p>

        {!isUser && message.memoryRef && (
          <span className="message-bubble__memory-ref">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 1v10M3 4h6M3 8h4"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            Recalled from {message.memoryRef}
          </span>
        )}

        <time className="message-bubble__time">{message.timestamp}</time>
      </div>
    </article>
  );
}
