// Cycle-lab engine for the "Cube Without Algorithms" lesson.
//
// This is a direct port of the verified sticker simulator from the published
// lesson (the appendix Cycle lab <script>). Its output — cycles, twists, flips,
// order and parity — is the source of truth for the lesson text, so the logic
// is kept faithful to the original. See scripts/verify-permutation.mjs for the
// test vectors that pin this behaviour.
//
// Sticker model: each sticker is a cubie position p and an outward normal n,
// with axes x = right, y = up, z = front. hp / hn are the piece's home
// (solved) position and normal, so we can tell where every piece came from and
// whether it arrived turned.

// Rotate vector v a quarter turns q about axis ax (0 = x, 1 = y, 2 = z).
function rot(ax, q, v) {
  let x = v[0], y = v[1], z = v[2], t;
  q = ((q % 4) + 4) % 4;
  for (let i = 0; i < q; i++) {
    if (ax === 0) { t = y; y = -z; z = t; }
    else if (ax === 1) { t = z; z = -x; x = t; }
    else { t = x; x = -y; y = t; }
  }
  return [x, y, z];
}

// [axis, layers, sign]; sign is the direction of a clockwise (unprimed) turn.
const MOVES = {
  R: [0, [1], -1], L: [0, [-1], 1], M: [0, [0], 1],
  U: [1, [1], -1], D: [1, [-1], 1], E: [1, [0], 1],
  F: [2, [1], -1], B: [2, [-1], 1], S: [2, [0], -1],
  r: [0, [1, 0], -1], l: [0, [-1, 0], 1],
  u: [1, [1, 0], -1], d: [1, [-1, 0], 1],
  f: [2, [1, 0], -1], b: [2, [-1, 0], 1],
  x: [0, [-1, 0, 1], -1], y: [1, [-1, 0, 1], -1], z: [2, [-1, 0, 1], -1],
};

const FACE = { "1,0,0": "R", "-1,0,0": "L", "0,1,0": "U", "0,-1,0": "D", "0,0,1": "F", "0,0,-1": "B" };

export function solved() {
  const s = [];
  for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) {
    const p = [x, y, z];
    for (let i = 0; i < 3; i++) {
      if (p[i]) {
        const n = [0, 0, 0];
        n[i] = p[i];
        s.push({ p: p.slice(), n, hp: p.slice(), hn: n.slice() });
      }
    }
  }
  return s;
}

// Parse a sequence in standard notation into [base, quarterTurns] pairs.
// Accepts R L U D F B, slices M E S, wide r l u d f b (and Rw form),
// rotations x y z, with ' and 2; ignores brackets, commas and middots.
// Rejects unknown tokens with a readable error.
export function parse(str) {
  const toks = str.replace(/[()[\],·]/g, " ").trim().split(/\s+/).filter(Boolean);
  const out = [];
  for (let i = 0; i < toks.length; i++) {
    const m = /^([RLUDFBMESrludfbxyz])(w?)(2|3)?('|’)?(2)?$/.exec(toks[i]);
    if (!m) throw new Error('I don’t recognise "' + toks[i] + '"');
    let b = m[1];
    if (m[2] && "RLUDFB".indexOf(b) >= 0) b = b.toLowerCase();
    let q = (m[3] || m[5]) ? 2 : 1;
    if (m[4]) q = -q;
    out.push([b, q]);
  }
  return out;
}

export function apply(st, moves) {
  st = st.map((o) => ({ p: o.p, n: o.n, hp: o.hp, hn: o.hn }));
  moves.forEach((mv) => {
    const d = MOVES[mv[0]], ax = d[0], ls = d[1], q = d[2] * mv[1];
    st.forEach((o) => {
      if (ls.indexOf(o.p[ax]) >= 0) { o.p = rot(ax, q, o.p); o.n = rot(ax, q, o.n); }
    });
  });
  return st;
}

const key = (o) => o.p + "|" + o.n;

function same(a, b) {
  if (a.length !== b.length) return false;
  const m = {};
  a.forEach((o) => { m[key(o)] = o.hp + "|" + o.hn; });
  for (let i = 0; i < b.length; i++) {
    if (m[key(b[i])] !== b[i].hp + "|" + b[i].hn) return false;
  }
  return true;
}

// Name a position by the faces it touches, in U/D, F/B, R/L order (e.g. UFR, DF).
function name(p) {
  let s = "";
  const ord = [1, 2, 0];
  ord.forEach((i) => {
    if (p[i]) { const n = [0, 0, 0]; n[i] = p[i]; s += FACE[n.join(",")]; }
  });
  return s;
}

const kind = (p) => {
  const k = Math.abs(p[0]) + Math.abs(p[1]) + Math.abs(p[2]);
  return k === 3 ? "c" : k === 2 ? "e" : k === 1 ? "m" : "x";
};

// Reference sticker: the U/D sticker; for middle-layer edges, the F/B sticker.
const refAxis = (hp) => (hp[1] ? 1 : (hp[2] ? 2 : 0));

export function analyse(moves) {
  const st = apply(solved(), moves), where = {}, oriented = {};
  function refAxisSlot(p) { return refAxis(p); }
  st.forEach((o) => {
    const hk = o.hp.join(",");
    where[hk] = o.p;
    const ra = refAxis(o.hp);
    if (o.hn[ra] !== 0) oriented[hk] = (o.n[refAxisSlot(o.p)] !== 0);
  });
  const res = { c: [], e: [], m: [], tw: [], fl: [], par: {} };
  const seen = {};
  Object.keys(where).forEach((hk) => {
    const hp = hk.split(",").map(Number), k = kind(hp);
    if (k === "x") return;
    const p = where[hk];
    if (seen[hk]) return;
    if (p.join(",") === hk) {
      seen[hk] = 1;
      if (!oriented[hk] && k !== "m") (k === "c" ? res.tw : res.fl).push(name(hp));
      return;
    }
    const cyc = [];
    let x = hk, prev;
    while (!seen[x]) {
      seen[x] = 1;
      const xp = x.split(",").map(Number);
      cyc.push(name(xp) + (cyc.length && !oriented[prev] ? "°" : ""));
      prev = x;
      x = where[x].join(",");
    }
    // Mark the first element's arrival orientation (piece coming from the last spot).
    if (!oriented[prev]) cyc[0] = cyc[0] + "°";
    res[k].push(cyc);
  });
  ["c", "e", "m"].forEach((k) => {
    let sw = 0;
    res[k].forEach((c) => { sw += c.length - 1; });
    res.par[k] = sw % 2;
  });
  return { res, st };
}

// Smallest number of repeats of `moves` that returns the cube to solved.
export function order(moves) {
  const s0 = solved();
  let s = apply(s0, moves);
  for (let k = 1; k <= 1260; k++) {
    if (same(s0, s)) return k;
    s = apply(s, moves);
  }
  return null;
}

export function format(list) {
  return list.length ? list.map((c) => "(" + c.join(" → ") + ")").join(" ") : "none";
}

// Convenience wrapper that turns a raw sequence string into everything the
// Cycle lab UI needs. Throws nothing — parse errors come back as { error }.
export function describe(str) {
  const v = (str || "").trim();
  if (!v) return { empty: true };
  let moves;
  try { moves = parse(v); }
  catch (e) { return { error: e.message }; }
  const { res } = analyse(moves);
  const o = order(moves);
  let moved = 0;
  res.c.forEach((c) => { moved += c.length; });
  res.e.forEach((c) => { moved += c.length; });
  const turned = res.tw.length + res.fl.length;
  const centresMoved = res.m.length > 0;
  const cleanCycle = !centresMoved && moved === 3 && !turned && res.c.length + res.e.length === 1;
  return {
    corners: format(res.c),
    edges: format(res.e),
    centres: centresMoved ? format(res.m) : null,
    twisted: res.tw,
    flipped: res.fl,
    order: o,
    parity: { corners: res.par.c, edges: res.par.e, centresMoved },
    cleanCycle,
  };
}
