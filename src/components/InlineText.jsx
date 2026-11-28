// Tiny inline-markup parser for the lesson text. Avoids dangerouslySetInnerHTML:
// turns `code` into alg chips, **bold** into <strong> and *em* into <em>.
// Markers do not nest; this is deliberately minimal for the trusted lesson strings.

const TOKEN = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;

export function renderInline(text) {
  if (text == null) return null;
  const parts = String(text).split(TOKEN);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={i} className="ialg">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export default function InlineText({ text, as: As = "span", className }) {
  return <As className={className}>{renderInline(text)}</As>;
}
