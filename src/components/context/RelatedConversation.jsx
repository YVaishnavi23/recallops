import './RelatedConversation.css';

export default function RelatedConversation({ data }) {
  return (
    <section className="related-conversation" aria-labelledby="related-conversation-heading">
      <h3 id="related-conversation-heading" className="context-section__label">
        Related Previous Conversation
      </h3>

      {!data ? (
        <div className="context-empty">
          <p>No related conversations yet. Start chatting to search your memory.</p>
        </div>
      ) : (
        <article className="related-conversation__card">
          <div className="related-conversation__header">
            <span className="related-conversation__id">{data.id}</span>
            <span className="related-conversation__match">{data.matchScore}% match</span>
          </div>
          <h4 className="related-conversation__title">{data.title}</h4>
          <p className="related-conversation__excerpt">{data.excerpt}</p>
          <time className="related-conversation__date">{data.date}</time>
        </article>
      )}
    </section>
  );
}
