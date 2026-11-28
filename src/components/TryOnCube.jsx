import { renderInline } from "./InlineText.jsx";

// The dashed "Try on your cube" box: a numbered list with the answer(s) hidden
// behind a native <details> so they stay collapsed until opened.
export default function TryOnCube({ items, answer }) {
  const label = items.length > 1 ? "Answers" : "Answer";
  return (
    <div className="trybox">
      <h3>Try on your cube</h3>
      <ol>
        {items.map((it, i) => <li key={i}>{renderInline(it)}</li>)}
      </ol>
      <details>
        <summary>{label}</summary>
        <p className="cyc">{renderInline(answer)}</p>
      </details>
    </div>
  );
}
