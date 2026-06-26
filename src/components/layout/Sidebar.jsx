import { useApp } from '../../context/AppContext';
import './Sidebar.css';

function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="#0078D4" />
      <path
        d="M8 14c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="2" fill="#8764B8" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.4 3.4l1.4 1.4M13.2 13.2l1.4 1.4M3.4 14.6l1.4-1.4M13.2 4.8l1.4-1.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Sidebar() {
  const { conversations, activeId, selectConversation, startNewChat, setSettingsOpen } = useApp();

  return (
    <aside className="sidebar" aria-label="Main navigation">
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <LogoIcon />
          <span className="sidebar__brand">RecallOps</span>
        </div>
      </div>

      <button className="sidebar__new-chat" onClick={startNewChat} type="button">
        <PlusIcon />
        New Chat
      </button>

      <nav className="sidebar__nav" aria-label="Conversation history">
        <h2 className="sidebar__section-label">History</h2>
        <ul className="sidebar__history">
          {conversations.map((conv) => (
            <li key={conv.id}>
              <button
                className={`sidebar__history-item${conv.id === activeId ? ' sidebar__history-item--active' : ''}`}
                onClick={() => selectConversation(conv.id)}
                type="button"
              >
                <span className="sidebar__history-title">{conv.title}</span>
                <span className="sidebar__history-date">{conv.date}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <button
          className="sidebar__settings"
          onClick={() => setSettingsOpen(true)}
          type="button"
          aria-label="Open settings"
        >
          <SettingsIcon />
          Settings
        </button>
      </div>
    </aside>
  );
}
