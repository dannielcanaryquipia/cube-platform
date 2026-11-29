// Data for the Mandala Simulator page: complete notation/legend for the
// 9-circle permutation mandala. Geometry is kept in sync with
// src/components/PermutationMandala.jsx (CENTRE/RAD/MOVE_CIRCLE).

export const MANDALA_FAMILIES = [
  {
    id: "x",
    axis: "x",
    label: "X family",
    centreLabel: "upper-left (210°)",
    colorHint: "L / M / R",
    description:
      "Three concentric circles centred at the upper-left family centre. These are the vertical layers seen from the right side: left, middle, right.",
    circles: [
      { base: "L", layer: -1, radius: "inner (70)", name: "Left layer", detail: "Turns the left face. On the mandala it is the inner x-circle." },
      { base: "M", layer: 0, radius: "middle (88)", name: "Middle slice", detail: "Turns the middle slice in the L direction. It moves edges and centres, not corners." },
      { base: "R", layer: 1, radius: "outer (106)", name: "Right layer", detail: "Turns the right face. On the mandala it is the outer x-circle." },
    ],
  },
  {
    id: "y",
    axis: "y",
    label: "Y family",
    centreLabel: "bottom (90°)",
    colorHint: "D / E / U",
    description:
      "Three concentric circles centred at the bottom family centre. These are the horizontal layers: down, equator, up.",
    circles: [
      { base: "D", layer: -1, radius: "inner (70)", name: "Down layer", detail: "Turns the bottom face. On the mandala it is the inner y-circle." },
      { base: "E", layer: 0, radius: "middle (88)", name: "Equator slice", detail: "Turns the equator slice in the D direction. It moves edges and centres, not corners." },
      { base: "U", layer: 1, radius: "outer (106)", name: "Up layer", detail: "Turns the top face. On the mandala it is the outer y-circle." },
    ],
  },
  {
    id: "z",
    axis: "z",
    label: "Z family",
    centreLabel: "upper-right (330°)",
    colorHint: "B / S / F",
    description:
      "Three concentric circles centred at the upper-right family centre. These are the front-to-back layers: back, standing, front.",
    circles: [
      { base: "B", layer: -1, radius: "inner (70)", name: "Back layer", detail: "Turns the back face. On the mandala it is the inner z-circle." },
      { base: "S", layer: 0, radius: "middle (88)", name: "Standing slice", detail: "Turns the standing slice in the F direction. It moves edges and centres, not corners." },
      { base: "F", layer: 1, radius: "outer (106)", name: "Front layer", detail: "Turns the front face. On the mandala it is the outer z-circle." },
    ],
  },
];

export const MOVE_NOTATION = [
  {
    id: "face",
    title: "Face turns",
    summary: "A capital letter turns one outer face 90° clockwise as if looking at that face.",
    items: [
      { base: "R", token: "R / R' / R2", meaning: "Right face", circle: "x outer", direction: "R clockwise by right-hand rule around +x; R' is inverse, R2 is half turn." },
      { base: "L", token: "L / L' / L2", meaning: "Left face", circle: "x inner", direction: "L clockwise looking at left face; follows the opposite sign from R around the x axis." },
      { base: "U", token: "U / U' / U2", meaning: "Up face", circle: "y outer", direction: "U clockwise looking down at top face." },
      { base: "D", token: "D / D' / D2", meaning: "Down face", circle: "y inner", direction: "D clockwise looking up at bottom face." },
      { base: "F", token: "F / F' / F2", meaning: "Front face", circle: "z outer", direction: "F clockwise looking at front face." },
      { base: "B", token: "B / B' / B2", meaning: "Back face", circle: "z inner", direction: "B clockwise looking at back face (from behind)." },
    ],
  },
  {
    id: "slice",
    title: "Slice turns",
    summary: "M, E, S turn only the middle layer. They move edges and centres, not corners.",
    items: [
      { base: "M", token: "M / M' / M2", meaning: "Middle slice", circle: "x middle", direction: "Follows L direction (down at front)." },
      { base: "E", token: "E / E' / E2", meaning: "Equator slice", circle: "y middle", direction: "Follows D direction (to the right at front)." },
      { base: "S", token: "S / S' / S2", meaning: "Standing slice", circle: "z middle", direction: "Follows F direction (clockwise at front)." },
    ],
  },
  {
    id: "wide",
    title: "Wide turns",
    summary: "Lowercase r/l/u/d/f/b (also Rw...) turn two layers: the face plus its adjacent slice.",
    items: [
      { base: "r", token: "r / r' / r2", meaning: "Right two layers", circle: "x outer + x middle", direction: "R and M' together." },
      { base: "l", token: "l / l' / l2", meaning: "Left two layers", circle: "x inner + x middle", direction: "L and M together." },
      { base: "u", token: "u / u' / u2", meaning: "Up two layers", circle: "y outer + y middle", direction: "U and E' together." },
      { base: "d", token: "d / d' / d2", meaning: "Down two layers", circle: "y inner + y middle", direction: "D and E together." },
      { base: "f", token: "f / f' / f2", meaning: "Front two layers", circle: "z outer + z middle", direction: "F and S together." },
      { base: "b", token: "b / b' / b2", meaning: "Back two layers", circle: "z inner + z middle", direction: "B and S' together." },
    ],
  },
  {
    id: "rotation",
    title: "Cube rotations",
    summary: "x, y, z rotate the whole cube. On the mandala they move every circle of that axis family.",
    items: [
      { base: "x", token: "x / x' / x2", meaning: "Whole cube around x", circle: "all x circles", direction: "Follows R; all three x layers turn." },
      { base: "y", token: "y / y' / y2", meaning: "Whole cube around y", circle: "all y circles", direction: "Follows U; all three y layers turn." },
      { base: "z", token: "z / z' / z2", meaning: "Whole cube around z", circle: "all z circles", direction: "Follows F; all three z layers turn." },
    ],
  },
];

export const MODIFIERS = [
  { symbol: "(none)", name: "Quarter turn", detail: "90° clockwise for that move's definition. On the mandala, dots sweep a quarter arc around the active circle's centre." },
  { symbol: "'", name: "Prime", detail: "Counter-clockwise / inverse quarter turn. The arc sweeps the opposite way." },
  { symbol: "2", name: "Double", detail: "180° half turn. Direction does not matter (R2 = R2'). The dots sweep a half arc." },
];

export const MANDALA_LEGENDS = [
  {
    id: "circles",
    title: "The 9 circles (lines)",
    points: [
      "There are 9 circles total: 3 families × 3 concentric circles.",
      "Each family has a centre placed 120° apart around the mandala centre (radius 55 from centre): x at 210°, y at 90°, z at 330°.",
      "Within each family, radii are 70, 88, 106. These map to layer coordinates −1, 0, +1 (inner, middle, outer).",
      "A circle is a layer's path: when that layer turns, its stickers travel around that circle's family centre.",
    ],
  },
  {
    id: "dots",
    title: "Dots and crossings",
    points: [
      "Every dot is one sticker. A solved 3×3 has 54 stickers (centres included in the sticker model).",
      "A sticker sits at the crossing of two in-plane layer circles. Its normal/face picks which of the two intersection points (which lens) it occupies.",
      "Dot color is the sticker's home face color — it never changes. You track identity by color as it moves.",
      "Where circles overlap, one move drags pieces out of another circle's layer — this overlap is why the cube scrambles.",
    ],
  },
  {
    id: "movement",
    title: "Movements",
    points: [
      "A move lights up its circle. The active circle is the one whose layer is turning.",
      "Dots that move sweep along an arc around the active circle's centre to their exact new crossing. Trails show the path.",
      "The sweep direction follows the move's quarter-turn direction; prime reverses it, double sweeps half way.",
      "A sticker's final position is always the exact crossing computed from the cube state — the animation is a visual sweep, not an approximation.",
    ],
  },
];

export const MANDALA_MATH = [
  {
    id: "families",
    title: "Family centres",
    formula: "C_k = C_0 + R_c · (cos θ_k, sin θ_k),  R_c = 55",
    details: [
      "C_0 = (160, 160) is the mandala centre in the 320×320 viewBox.",
      "θ_x = 210°, θ_y = 90°, θ_z = 330° — three centres 120° apart.",
      "Each family centre is the pivot for every arc animation of that axis.",
    ],
  },
  {
    id: "radii",
    title: "Layer circles",
    formula: "r(layer) ∈ {70, 88, 106}  ↦  layer ∈ {−1, 0, +1}",
    details: [
      "Inner circle = layer −1, middle = 0, outer = +1.",
      "Axis x: L/M/R. Axis y: D/E/U. Axis z: B/S/F.",
      "A move selects (axis family, radius) = one of the 9 circles.",
    ],
  },
  {
    id: "intersection",
    title: "Sticker crossing (circle intersection)",
    formula: "p = intersect(C_a, r_a, C_b, r_b),  choose lens by normal sign",
    details: [
      "A sticker has a cubie position p=(x,y,z) and outward normal n.",
      "The normal axis is fixed to a face; the two in-plane axes give two circles.",
      "Two circles intersect at two points; the normal sign picks the correct lens: U top / D bottom, F/B and R/L split left/right.",
      "Result: every sticker lands on an exact geometric crossing of the mandala.",
    ],
  },
  {
    id: "permutation",
    title: "Permutation / animation",
    formula: "S_{k+1} = apply(S_k, move_k),  dot_i(t)=pivot + rot(a0_i + t·Δa_i, r0_i + t·Δr_i)",
    details: [
      "The sticker model is the ground truth: apply() gives exact next state.",
      "Animation sweeps dots by angle Δa around the active move's family centre; radius lerps to the exact landing radius.",
      "Dot color is HOME_FACE[i] — identity is stable, only position changes.",
    ],
  },
];

export const MOVE_EXPLORER = [
  { id: "face", label: "Face", moves: ["R", "R'", "R2", "L", "L'", "L2", "U", "U'", "U2", "D", "D'", "D2", "F", "F'", "F2", "B", "B'", "B2"] },
  { id: "slice", label: "Slice", moves: ["M", "M'", "M2", "E", "E'", "E2", "S", "S'", "S2"] },
  { id: "wide", label: "Wide", moves: ["r", "r'", "r2", "l", "l'", "l2", "u", "u'", "u2", "d", "d'", "d2", "f", "f'", "f2", "b", "b'", "b2"] },
  { id: "rotation", label: "Rotation", moves: ["x", "x'", "x2", "y", "y'", "y2", "z", "z'", "z2"] },
];

export const PRESETS = [
  { label: "Sexy move", alg: "R U R' U'", note: "A 6-repeat trigger: watch the small cycle." },
  { label: "Sune", alg: "R U R' U R U2 R'", note: "Classic OLL trigger." },
  { label: "T perm", alg: "R U R' U' R' F R2 U' R' U' R U R' F'", note: "Two corners swap, two edges swap." },
  { label: "Commutator", alg: "R' D' R U R' D R U'", note: "A clean 3-cycle: [R' D' R, U]." },
  { label: "Slice cycle", alg: "M2 U M2 U2 M2 U M2", note: "H-perm: only M and U circles move." },
  { label: "Scramble", alg: "F L' B' R' M U M' L' U E B M U E' R'", note: "The Intuitive lesson scramble." },
];

export const MANDALA_SEARCH = [
  "mandala", "permutation mandala", "9 circles", "nine circles", "circle", "circles",
  "permutation", "cycles", "sticker dots", "move circles", "x family", "y family", "z family",
  "layer circles", "mandala simulator", "math", "intersection", "notation",
];
