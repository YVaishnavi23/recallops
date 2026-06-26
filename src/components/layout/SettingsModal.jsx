import { useApp } from '../../context/AppContext';
import './SettingsModal.css';

export default function SettingsModal() {
  const { settingsOpen, setSettingsOpen } = useApp();

  if (!settingsOpen) return null;

  return (
    <div className="settings-overlay" onClick={() => setSettingsOpen(false)} role="presentation">
      <dialog
        className="settings-modal"
        open
        aria-labelledby="settings-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="settings-modal__header">
          <h2 id="settings-title">Settings</h2>
          <button
            className="settings-modal__close"
            onClick={() => setSettingsOpen(false)}
            type="button"
            aria-label="Close settings"
          >
            &times;
          </button>
        </header>

        <div className="settings-modal__body">
          <div className="settings-modal__field">
            <label htmlFor="display-name">Display name</label>
            <input id="display-name" type="text" defaultValue="Engineering Team" />
          </div>

          <div className="settings-modal__field">
            <label htmlFor="memory-toggle">Persistent memory</label>
            <div className="settings-modal__toggle-row">
              <span className="settings-modal__hint">Recall past incidents automatically</span>
              <input id="memory-toggle" type="checkbox" defaultChecked />
            </div>
          </div>

          <div className="settings-modal__field">
            <label htmlFor="notifications">Notifications</label>
            <select id="notifications" defaultValue="important">
              <option value="all">All updates</option>
              <option value="important">Important only</option>
              <option value="none">None</option>
            </select>
          </div>
        </div>

        <footer className="settings-modal__footer">
          <button className="settings-modal__save" onClick={() => setSettingsOpen(false)} type="button">
            Save
          </button>
        </footer>
      </dialog>
    </div>
  );
}
