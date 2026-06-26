import './SuggestedPrompts.css';

export default function SuggestedPrompts({ prompts, onSelect, visible }) {
  if (!visible || !prompts.length) return null;

  return (
    <div className="suggested-prompts" role="group" aria-label="Suggested prompts">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          className="suggested-prompts__chip"
          onClick={() => onSelect(prompt)}
          type="button"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
