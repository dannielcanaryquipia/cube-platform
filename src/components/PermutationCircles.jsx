// The "9 circles" permutation mandala from the lesson cover, rebuilt as a themed
// SVG so it honours the lede ("every sticker as a dot and every layer move as a
// circle the dots travel around"). Six face-clusters of nine sticker-dots sit on
// a ring of nine faint circles — the nine layers. Colours are the cube's
// stickers; everything else uses the site's tokens so it works in light/dark.
// The whole mandala turns slowly (gated by prefers-reduced-motion).

const C = 160;            // centre of the 320×320 view box
const ORBIT = 95;         // distance from centre to each face-cluster
const STEP = 13;          // gap between dots in a 3×3 cluster
const DOT = 4.3;

// Faces around the hexagon, matching the cover: yellow top, then clockwise.
const CLUSTERS = [
  { color: "#f3cf2a", deg: -90 }, // U (yellow) — top
  { color: "#2563d9", deg: -30 }, // blue — upper right
  { color: "#f08a1c", deg: 30 },  // orange — lower right
  { color: "#ffffff", deg: 90 },  // D (white) — bottom
  { color: "#1f9d4b", deg: 150 }, // green — lower left
  { color: "#d8352a", deg: 210 }, // red — upper left
];

const RINGS = [26, 42, 58, 74, 95, 112, 128, 144, 158]; // nine layers

function dots() {
  const out = [];
  for (const { color, deg } of CLUSTERS) {
    const a = (deg * Math.PI) / 180;
    const cx = C + ORBIT * Math.cos(a);
    const cy = C + ORBIT * Math.sin(a);
    const cos = Math.cos(a), sin = Math.sin(a); // tilt each grid toward the centre
    for (let gi = -1; gi <= 1; gi++) {
      for (let gj = -1; gj <= 1; gj++) {
        const lx = gj * STEP, ly = gi * STEP;
        out.push({ x: cx + lx * cos - ly * sin, y: cy + lx * sin + ly * cos, color });
      }
    }
  }
  return out;
}

export default function PermutationCircles() {
  const pts = dots();
  return (
    <svg
      className="permcircles" viewBox="0 0 320 320" role="img"
      aria-label="Nine faint circles stand for the nine layers of the cube; each coloured dot is one sticker, grouped by face. A layer turn slides its dots a quarter-turn around its circle."
    >
      <g className="permcircles__spin">
        <g className="permcircles__rings" fill="none">
          {RINGS.map((r) => <circle key={r} cx={C} cy={C} r={r} />)}
        </g>
        <g className="permcircles__dots">
          {pts.map((p, i) => (
            <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={DOT} fill={p.color} />
          ))}
        </g>
      </g>
    </svg>
  );
}
