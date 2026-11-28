// The U-face diagram from chapter 01, ported from the appendix SVG.
// Colours use the site's tokens (accent + learning for the two cycle arrows,
// --ink for the sticker edges); the stickers themselves stay yellow, and the
// position labels stay dark so they read on yellow in both light and dark mode.
export default function UFaceCycles() {
  return (
    <svg
      className="ufc" width="210" height="210" viewBox="0 0 210 210" role="img"
      aria-label="U face seen from above: corners cycle UFR to UFL to UBL to UBR, edges cycle UF to UL to UB to UR"
    >
      <defs>
        <marker id="ufc-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--accent)" />
        </marker>
        <marker id="ufc-ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--learning)" />
        </marker>
      </defs>
      <g stroke="var(--ink)" strokeWidth="3" fill="#f3cf2a">
        <rect x="15" y="15" width="60" height="60" rx="6" /><rect x="75" y="15" width="60" height="60" rx="6" /><rect x="135" y="15" width="60" height="60" rx="6" />
        <rect x="15" y="75" width="60" height="60" rx="6" /><rect x="75" y="75" width="60" height="60" rx="6" /><rect x="135" y="75" width="60" height="60" rx="6" />
        <rect x="15" y="135" width="60" height="60" rx="6" /><rect x="75" y="135" width="60" height="60" rx="6" /><rect x="135" y="135" width="60" height="60" rx="6" />
      </g>
      <g fill="none" strokeWidth="3">
        <path d="M45 152 L45 58" stroke="var(--accent)" markerEnd="url(#ufc-ah)" />
        <path d="M58 45 L152 45" stroke="var(--accent)" markerEnd="url(#ufc-ah)" />
        <path d="M165 58 L165 152" stroke="var(--accent)" markerEnd="url(#ufc-ah)" />
        <path d="M152 165 L58 165" stroke="var(--accent)" markerEnd="url(#ufc-ah)" />
        <path d="M95 155 L55 115" stroke="var(--learning)" markerEnd="url(#ufc-ah2)" />
        <path d="M55 95 L95 55" stroke="var(--learning)" markerEnd="url(#ufc-ah2)" />
        <path d="M115 55 L155 95" stroke="var(--learning)" markerEnd="url(#ufc-ah2)" />
        <path d="M155 115 L115 155" stroke="var(--learning)" markerEnd="url(#ufc-ah2)" />
      </g>
      <g fontFamily="var(--mono)" fontSize="11" fontWeight="600" fill="#17202b" textAnchor="middle">
        <text x="45" y="30">UBL</text><text x="165" y="30">UBR</text><text x="45" y="190">UFL</text><text x="165" y="190">UFR</text>
        <text x="105" y="30">UB</text><text x="105" y="190">UF</text><text x="30" y="109">UL</text><text x="180" y="109">UR</text>
      </g>
    </svg>
  );
}
