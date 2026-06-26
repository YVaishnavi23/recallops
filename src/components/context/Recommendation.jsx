import './Recommendation.css';

export default function Recommendation({ data }) {
  return (
    <section className="recommendation" aria-labelledby="recommendation-heading">
      <h3 id="recommendation-heading" className="context-section__label">
        Personalized Recommendation
      </h3>

      {!data ? (
        <div className="context-empty">
          <p>Recommendations appear here once RecallOps finds relevant context.</p>
        </div>
      ) : (
        <article className="recommendation__card">
          <h4 className="recommendation__title">{data.title}</h4>
          <p className="recommendation__description">{data.description}</p>
          <div className="recommendation__meta">
            <span className={`recommendation__confidence recommendation__confidence--${data.confidence}`}>
              {data.confidence} confidence
            </span>
            <span className="recommendation__time">{data.estimatedTime}</span>
          </div>
        </article>
      )}
    </section>
  );
}
