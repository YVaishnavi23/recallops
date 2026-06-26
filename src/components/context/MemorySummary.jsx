import './MemorySummary.css';

export default function MemorySummary({ data }) {
  if (!data) return null;

  return (
    <section className="memory-summary" aria-labelledby="memory-summary-heading">
      <h3 id="memory-summary-heading" className="context-section__label">
        Memory Summary
      </h3>

      <div className="memory-summary__card">
        <div className="memory-summary__stats">
          <div className="memory-summary__stat">
            <span className="memory-summary__stat-value">{data.relevantCount}</span>
            <span className="memory-summary__stat-label">Relevant</span>
          </div>
          <div className="memory-summary__divider" aria-hidden="true" />
          <div className="memory-summary__stat">
            <span className="memory-summary__stat-value">{data.totalMemories}</span>
            <span className="memory-summary__stat-label">Total memories</span>
          </div>
        </div>

        <p className="memory-summary__text">{data.summary}</p>
        <span className="memory-summary__updated">Updated {data.lastUpdated}</span>
      </div>
    </section>
  );
}
