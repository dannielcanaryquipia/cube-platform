import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { solved, apply, parse } from "../lib/permutation.js";
import { useCubeColors } from "../lib/cubeColors.js";
import CubePlayer from "./CubePlayer.jsx";

// The animated "9 circles" permutation mandala from the lesson reel. A 3D cube
// plays the scramble and, in lock-step, this flat mandala moves: every dot is
// one sticker — it keeps its colour and travels to its new home each turn,
// sweeping along an arc around the centre so you watch the colours rotate
// around the nine circles, exactly as the pieces rotate on the cube.

const C = 160;           // centre of the 320×320 view box
const DOT = 4.1;

// The nine circles are THREE families of three concentric circles, centred on a
// triangle (120° apart): the x-group (L/M/R layers) upper-left, the z-group
// (F/S/B) upper-right, the y-group (U/E/D) at the bottom. This is exactly how
// the reel's mandala is drawn — and every coloured dot sits on a CROSSING of
// two families, never floating between the lines.
export const Rc = 55;                       // family centre ← mandala centre
export const RAD = [70, 88, 106];           // the three circles of each family (by layer: −1,0,+1)
const deg = (d) => (d * Math.PI) / 180;
export const Xc = [C + Rc * Math.cos(deg(210)), C + Rc * Math.sin(deg(210))];
export const Yc = [C + Rc * Math.cos(deg(90)), C + Rc * Math.sin(deg(90))];
export const Zc = [C + Rc * Math.cos(deg(330)), C + Rc * Math.sin(deg(330))];
export const CENTRE = [Xc, Yc, Zc];         // group centre indexed by axis (0=x,1=y,2=z)
export const SET_CENTRES = CENTRE;          // drawn + used for the move flash
export const SET_RADII = RAD;

// Outward normal → face letter (matches lib/permutation.js).
const FACE_OF = { "1,0,0": "R", "-1,0,0": "L", "0,1,0": "U", "0,-1,0": "D", "0,0,1": "F", "0,0,-1": "B" };

// Which circle lights up for a move: its axis picks the family, its layer picks
// the radius (coord −1/0/+1 → inner/middle/outer).
export const MOVE_CIRCLE = {
  R: [0, 2], M: [0, 1], L: [0, 0], // x-group
  U: [1, 2], E: [1, 1], D: [1, 0], // y-group
  F: [2, 2], S: [2, 1], B: [2, 0], // z-group
};

// All circles affected by a move base. Rotations turn every layer of an axis;
// wide moves turn two layers; face/slice moves turn one.
export function circlesForBase(base) {
  const b = base?.[0];
  if (!b) return [];
  if ("xyz".includes(b)) {
    const axis = b === "x" ? 0 : b === "y" ? 1 : 2;
    return [[axis, 0], [axis, 1], [axis, 2]];
  }
  const wide = { r: [0, 2, 0, 1], l: [0, 0, 0, 1], u: [1, 2, 1, 1], d: [1, 0, 1, 1], f: [2, 2, 2, 1], b: [2, 0, 2, 1] };
  if (wide[b]) { const [a1, r1, a2, r2] = wide[b]; return [[a1, r1], [a2, r2]]; }
  const mc = MOVE_CIRCLE[b] || MOVE_CIRCLE[b.toUpperCase()];
  return mc ? [mc] : [];
}

// The two intersection points of two circles.
function intersect(c0, r0, c1, r1) {
  const dx = c1[0] - c0[0], dy = c1[1] - c0[1], d = Math.hypot(dx, dy) || 1e-6;
  const a = (r0 * r0 - r1 * r1 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r0 * r0 - a * a));
  const xm = c0[0] + (a * dx) / d, ym = c0[1] + (a * dy) / d;
  return [[xm - (dy / d) * h, ym + (dx / d) * h], [xm + (dy / d) * h, ym - (dx / d) * h]];
}

// Where a sticker (cubie position p, outward normal n) lands. A sticker's
// COLOUR is its normal (the face); its POSITION is set by the two in-plane
// layers — it sits where their two circles cross. The normal's sign picks which
// of the pair's two crossings (the two faces that share an axis sit on
// opposite lenses): U top / D bottom, F left / B right, R right / L left.
function screenPos(p, n) {
  const nu = n[0] ? 0 : n[1] ? 1 : 2;      // normal axis
  const sign = n[nu];                      // +1 or −1 → which lens
  const a = nu === 0 ? 1 : 0;              // the two in-plane axes
  const b = nu === 2 ? 1 : 2;
  const [p0, p1] = intersect(CENTRE[a], RAD[p[a] + 1], CENTRE[b], RAD[p[b] + 1]);
  let pick;
  if (nu === 1) {                          // U / D — split top vs bottom
    pick = (sign > 0) === (p0[1] < p1[1]) ? p0 : p1;
  } else {                                  // F / B and R / L — split left vs right
    const wantLeft = nu === 2 ? sign > 0 : sign < 0;
    pick = wantLeft === (p0[0] < p1[0]) ? p0 : p1;
  }
  return { x: pick[0], y: pick[1] };
}

const SOLVED = solved();
// Colour of each dot never changes — a sticker carries its home-face colour as
// it travels. Indexed by the stable sticker order that `apply` preserves.
const HOME_FACE = SOLVED.map((o) => FACE_OF[o.hn.join(",")]);

// Screen node of every sticker after k moves (same sticker order throughout).
function nodesAfter(moves, k) {
  return apply(SOLVED, moves.slice(0, k)).map((o) => screenPos(o.p, o.n));
}

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PermutationMandala({
  alg,
  initialSpeed = 1,
  cubeCompact = true,
  showSequence = true,
  highlightBase = null,
  onIndexChange = null,
  className = "",
}) {
  const cubeColors = useCubeColors();
  const moves = useMemo(() => { try { return parse(alg); } catch { return []; } }, [alg]);
  const tokens = useMemo(() => alg.trim().split(/\s+/).filter(Boolean), [alg]);
  const total = tokens.length;

  // Resting node positions at every step 0..total, precomputed once.
  const steps = useMemo(() => {
    const out = [];
    for (let k = 0; k <= total; k++) out.push(nodesAfter(moves, k));
    return out;
  }, [moves, total]);

  const [index, setIndex] = useState(0);
  const onIndex = useCallback((i) => {
    setIndex(i);
    onIndexChange?.(i);
  }, [onIndexChange]);
  const [pos, setPos] = useState(() => steps[0]);
  const [flash, setFlash] = useState(null);   // the circle to light up this move
  const [trails, setTrails] = useState([]);   // colour streaks along the arc

  const raf = useRef(0);
  const prevIndex = useRef(0);

  // On each completed move, light up that move's circle and sweep every moved
  // dot around THAT circle's centre — so the colours rotate along the flashing
  // circle, exactly as the reel shows the layer turn.
  useEffect(() => {
    const prev = prevIndex.current;
    const cur = Math.min(index, total);
    prevIndex.current = cur;
    const from = steps[Math.min(prev, total)];
    const to = steps[cur];
    if (!from || !to) return;

    cancelAnimationFrame(raf.current);
    if (Math.abs(cur - prev) !== 1 || prefersReduced()) { setPos(to); setFlash(null); setTrails([]); return; }

    // The circle for the move that just landed (the white-arc flash + pivot).
    const mv = moves[cur - 1] || [];
    const base = mv[0];
    const mc = base && (MOVE_CIRCLE[base] || MOVE_CIRCLE[base.toUpperCase()]);
    let px = C, py = C;
    if (mc) {
      const [si, ri] = mc;
      px = SET_CENTRES[si][0]; py = SET_CENTRES[si][1];
      setFlash({ x: px, y: py, r: SET_RADII[ri], key: cur });
    } else {
      setFlash(null);
    }

    // Each moving dot sweeps the short way around the active circle's centre to
    // its exact home (a rigid turn is impossible with cube-correct colours — it
    // lands ~100px off — so we sweep-and-land instead, which never snaps).
    const dir = mv[1] < 0 ? -1 : 1;
    const paths = from.map((f, i) => {
      const t = to[i];
      const r0 = Math.hypot(f.x - px, f.y - py), a0 = Math.atan2(f.y - py, f.x - px);
      const r1 = Math.hypot(t.x - px, t.y - py);
      let da = Math.atan2(t.y - py, t.x - px) - a0;
      while (da > Math.PI) da -= 2 * Math.PI;
      while (da < -Math.PI) da += 2 * Math.PI;
      if (Math.abs(da) < 0.05 && Math.abs(r1 - r0) > 2) da = dir * 0.05; // curve near-straight hops
      return { r0, a0, r1, da, fx: f.x, fy: f.y, c: HOME_FACE[i] };
    });

    const t0 = performance.now(), dur = 460;
    const tick = (now) => {
      let u = (now - t0) / dur; if (u > 1) u = 1;
      const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; // ease-in-out
      const nextPos = [], nextTrails = [];
      for (const p of paths) {
        if (p.da === 0 && p.r0 === p.r1) { nextPos.push({ x: p.fx, y: p.fy }); continue; }
        const r = p.r0 + (p.r1 - p.r0) * e, a = p.a0 + p.da * e;
        const x = px + r * Math.cos(a), y = py + r * Math.sin(a);
        nextPos.push({ x, y });
        if (Math.abs(p.da) > 0.06) { // colour streak behind the dot along its arc
          const sx = px + r * Math.cos(p.a0), sy = py + r * Math.sin(p.a0);
          const sweep = p.da > 0 ? 1 : 0;
          nextTrails.push({
            d: `M${sx.toFixed(1)} ${sy.toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep} ${x.toFixed(1)} ${y.toFixed(1)}`,
            c: p.c, o: 0.5 * (1 - e),
          });
        }
      }
      setPos(nextPos);
      setTrails(nextTrails);
      if (u < 1) raf.current = requestAnimationFrame(tick);
      else setTrails([]);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [index, steps, total, moves]);

  const atEnd = index >= total;
  const current = atEnd ? tokens[total - 1] : tokens[index];
  const highlights = useMemo(() => {
    if (!highlightBase) return [];
    return circlesForBase(highlightBase).map(([si, ri]) => ({
      x: SET_CENTRES[si][0], y: SET_CENTRES[si][1], r: SET_RADII[ri], key: `${si}-${ri}`,
    }));
  }, [highlightBase]);

  return (
    <div className={`mandala${className ? ` ${className}` : ""}`}>
      <div className="mandala__cube">
        <CubePlayer
          key={alg} alg={alg} anchor="start" stickering="full"
          autoLoop compact={cubeCompact} onIndex={onIndex} initialSpeed={initialSpeed}
        />
      </div>

      <div className="mandala__viz">
        <div className="mandala__meta" aria-hidden="true">
          <span className="mandala__move">{current || "—"}</span>
          <span className="mandala__count">{Math.min(index, total)} / {total}</span>
        </div>

        <svg
          className="mandala__svg" viewBox="0 0 320 320" role="img"
          aria-label={`A flat "nine circles" view of the cube. The scramble ${alg} plays on the 3D cube and these ${pos.length} coloured dots — one per sticker — travel around the circles in step, showing the same moves as one permutation.`}
        >
          <g className="mandala__rings" fill="none">
            {SET_CENTRES.map(([x, y], si) =>
              SET_RADII.map((r, ri) => (
                <circle key={`${si}-${ri}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} />
              )))}
          </g>
          {highlights.map((h) => (
            <circle
              key={h.key} className="mandala__highlight" fill="none"
              cx={h.x.toFixed(1)} cy={h.y.toFixed(1)} r={h.r}
            />
          ))}
          {flash && (
            <circle
              key={flash.key} className="mandala__flash" fill="none"
              cx={flash.x.toFixed(1)} cy={flash.y.toFixed(1)} r={flash.r}
            />
          )}
          <g className="mandala__trails" fill="none">
            {trails.map((t, i) => (
              <path key={i} d={t.d} stroke={cubeColors[t.c] || cubeColors.X} style={{ opacity: t.o }} />
            ))}
          </g>
          <g className="mandala__dots">
            {pos.map((pt, i) => (
              <circle key={i} cx={pt.x.toFixed(1)} cy={pt.y.toFixed(1)} r={DOT}
                fill={cubeColors[HOME_FACE[i]] || cubeColors.X} />
            ))}
          </g>
        </svg>

        {showSequence && (
          <ol className="mandala__seq" aria-label="Scramble so far">
            {tokens.map((t, i) => (
              <li key={i} className={`mandala__tok${i < index ? " is-done" : ""}${i === index && !atEnd ? " is-next" : ""}`}>{t}</li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
