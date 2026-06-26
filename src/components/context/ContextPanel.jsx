import MemorySummary from './MemorySummary';
import RelatedConversation from './RelatedConversation';
import Recommendation from './Recommendation';
import './ContextPanel.css';

export default function ContextPanel({ context }) {
  if (!context) return null;

  return (
    <aside className="context-panel" aria-label="Context and memory">
      <header className="context-panel__header">
        <h2 className="context-panel__title">Context</h2>
      </header>

      <div className="context-panel__content">
        <MemorySummary data={context.memorySummary} />
        <RelatedConversation data={context.relatedConversation} />
        <Recommendation data={context.recommendation} />
      </div>
    </aside>
  );
}
