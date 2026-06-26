import './TypingIndicator.css';

export default function TypingIndicator() {
  return (
    <div className="typing-indicator" aria-label="Assistant is typing">
      <div className="typing-indicator__avatar" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="#8764B8" strokeWidth="1.5" />
          <circle cx="8" cy="8" r="2" fill="#8764B8" />
        </svg>
      </div>
      <div className="typing-indicator__dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
