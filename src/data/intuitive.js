// "Cube Without Algorithms" lesson, as structured data rendered by IntuitivePage.
// Wording, algorithms, cycles and answers are kept verbatim from the published
// lesson (the prompt appendix), which was checked with a sticker simulator.
//
// Inline markup inside `text`/list items (see components/InlineText.jsx):
//   `R U R'`  -> monospace alg chip
//   **bold**  -> strong
//   *em*      -> emphasis
//
// Block types: p, big, cyc, key, box, alg, table, ol, figure, try.
// An `alg` block with play:true shows a "Play on 3D cube" button; `moves` is the
// plain-move sequence handed to the 3D player (used when `display` is shorthand
// like "(R' D' R D)×2"). Table cells are either inline-markup strings or a
// { alg, moves } object (a playable alg chip).

export const header = {
  eyebrow: "3×3 · group theory you can hold",
  title: "Solving the cube by understanding, not memorising",
  lede: "The picture you saw shows every sticker as a dot and every layer move as a circle the dots travel around. That is the cube as a *permutation puzzle*. This lesson turns that idea into four tools (cycles, inverses, conjugates and commutators) that let you build your own moves for any situation, the way blindfold solvers do.",
};

export const chapters = [
  {
    id: "reading", num: "00", title: "Reading the picture",
    blocks: [
      { type: "cube", moves: "F L' B' R' M U M' L' U E B M U E' R'", caption: "The scramble `F L' B' R' M U M' L' U E B M U E' R'` animated on a solved cube — fifteen quarter-turns, one permutation. Watch which pieces travel." },
      { type: "circles", caption: "The same cube drawn flat: **9 faint circles are the 9 layers**, and every coloured dot is one sticker, grouped by the face it belongs to. A layer turn slides that circle's dots a quarter-turn around it — and where two circles overlap, one turn drags pieces out of another." },
      { type: "p", text: "Each of the 9 circles is one layer of the cube: `U E D` (horizontal), `L M R` (vertical, left to right) and `F S B` (front to back). The dots on a circle are the stickers that layer carries. Turning that layer rotates its dots one quarter of the way around the circle. Dots where two circles overlap belong to two layers, and that overlap is the whole reason the cube is hard: moving one layer always drags pieces out of another." },
      { type: "p", text: "The scramble under the picture, `F L' B' R' M U M' L' U E B M U E' R'`, is 15 of those quarter-rotations applied one after another. A whole scramble, however long, is still just one rearrangement of the stickers. That single rearrangement is what mathematicians call a **permutation**." },
      { type: "box", blocks: [
        { type: "p", text: "**Where 43 quintillion comes from.** Count the ways to place and turn the pieces, then divide by the rules the cube enforces (chapter 03):" },
        { type: "big", text: "8! × 3⁷ × 12! × 2¹¹ ÷ 2" },
        { type: "big", text: "= 43,252,003,274,489,856,000" },
        { type: "cyc", text: "8! corner arrangements · 3⁷ corner twists (the 8th is forced) · 12! edge arrangements · 2¹¹ edge flips (the 12th is forced) · ÷2 because corner and edge swaps must match." },
      ] },
      { type: "p", text: "You never need to know which of those states you are in. You only need moves that change *a few* pieces and leave everything else alone. The rest of the lesson builds exactly that." },
    ],
  },
  {
    id: "cycles", num: "01", title: "A move is a set of cycles",
    blocks: [
      { type: "figure", caption: [
        { type: "p", text: "**U from above.** A clockwise U sends the piece at UFR to UFL, UFL to UBL, and so on. Write it as two loops:" },
        { type: "alg", display: "(UFR UFL UBL UBR)(UF UL UB UR)", play: false },
        { type: "p", text: "Read each bracket as \"this piece goes to the next spot, the last one goes back to the first\". That is **cycle notation**." },
      ] },
      { type: "p", text: "Every face turn is exactly one 4-cycle of corners plus one 4-cycle of edges. On the sticker level (the dots in the picture) it is five 4-cycles: two on the face itself and three around its sides. A slice move like `M` is one 4-cycle of edges plus one 4-cycle of centres, which is why slices quietly move your centres." },
      { type: "key", text: "**Order of a move.** Repeat a sequence until the cube is solved again; the number of repeats is its order. Because cycles of length 4 return after 4 steps, `R` has order 4. A sequence with cycles of lengths 3, 5 and 7 needs the least common multiple, 105." },
      { type: "try", items: [
        "Write the cycles of `R` on paper. Check by doing R once and following the UFR corner.",
        "Predict, then count: how many times must you repeat `R U R' U'` to get back to solved?",
        "How many repeats for `R U`? (Don't do this one by hand unless you are patient.)",
      ], answer: "1. R = (DBR DFR UFR UBR)(DR FR UR BR) · 2. 6 times. It swaps two corner pairs (2-cycles) and 3-cycles three edges, and lcm(2,3) = 6 · 3. 105 times." },
    ],
  },
  {
    id: "inverses", num: "02", title: "Inverses: socks and shoes",
    blocks: [
      { type: "p", text: "The inverse of a move undoes it: `R'` undoes `R`. To undo a *sequence*, undo the last move first. You put on socks then shoes; you take off shoes then socks." },
      { type: "alg", display: "(A B)' = B' A'", play: false },
      { type: "p", text: "So the inverse of `R U F'` is `F U' R'`. Reverse the order, flip every prime. This sounds trivial, but it is the most-used skill in everything that follows, because both conjugates and commutators are built by \"do something, then undo it\"." },
      { type: "try", items: [
        "Write the inverse of `R U R' U R U2 R'`. Do the alg, then your inverse. Are you back to solved?",
        "Do any 6 random moves, write them down, then solve the cube by doing the inverse. You just \"solved\" a scramble without any CFOP.",
      ], answer: "R U2 R' U' R U' R'" },
    ],
  },
  {
    id: "laws", num: "03", title: "The three laws of the cube",
    blocks: [
      { type: "p", text: "Some rearrangements can never happen, no matter how you turn. Knowing these laws tells you what a \"3-cycle\" or a \"twist\" can and cannot fix." },
      { type: "table", head: ["Law", "Why it holds", "What it means for you"], rows: [
        ["**Swap parity**", "Each face turn is one 4-cycle of corners and one of edges. A 4-cycle is 3 swaps, an odd number, so corners and edges always change \"swap-count parity\" together.", "You can never swap just two edges, or just two corners. Two edges swapped always come with two corners swapped."],
        ["**Corner twist**", "Count clockwise twists as +1, counter-clockwise as −1. Every move keeps the total divisible by 3.", "One corner can never be twisted alone. Twist one clockwise and another must go counter-clockwise (or three the same way)."],
        ["**Edge flip**", "Every move flips an even number of edges.", "Flipped edges always come in pairs."],
      ] },
      { type: "p", text: "Those three laws are the \"÷ 3, ÷ 2, ÷ 2\" in the 43-quintillion formula. Take a cube apart and reassemble it randomly and there is only a 1 in 12 chance it is solvable." },
      { type: "key", text: "**Practical parity fix.** In the final stage, if you find that exactly two corners (and two edges) need swapping, no 3-cycle can fix it. Do one quarter turn of `U` first. That adds a 4-cycle to each, which turns the \"odd\" situation into an \"even\" one that 3-cycles can finish." },
      { type: "box", blocks: [
        { type: "p", text: "**Your scramble under the microscope.** Running `F L' B' R' M U M' L' U E B M U E' R'` through the Cycle lab below shows it moves all 12 edges in one long 12-cycle and 7 corners in a 7-cycle, twists the 8th corner in place, and shifts the centres like a `z'` rotation (because of the M and E moves). A 12-cycle is odd and a 7-cycle is even, which looks like it breaks law 1. It does not: the centres moved too. Turn the whole cube with `z` to put the centres back and the edges become even as well." },
      ] },
    ],
  },
  {
    id: "conjugates", num: "04", title: "Conjugates: setup, do, undo",
    blocks: [
      { type: "alg", display: "A B A'", play: false },
      { type: "p", text: "You already know a move `B` that does something useful, but it acts on the wrong pieces. Use `A` to bring your pieces into the spots `B` works on, do `B`, then undo the setup with `A'`. The result is exactly `B`'s effect, relocated." },
      { type: "box", blocks: [
        { type: "p", text: "**Example.** `M' U2 M U2` cycles three edges: (DF → UB → UF). Want the same trick on UL and UR instead of UB and UF? Set up with `U`, do it, undo with `U'`:" },
        { type: "alg", display: "U · M' U2 M U2 · U'  =  U M' U2 M U", moves: "U M' U2 M U", play: true },
        { type: "cyc", text: "Effect: (UL → UR → DF). The last U2 U' collapsed to U." },
      ] },
      { type: "p", text: "Every F2L \"insert\" you know is secretly a conjugate. `R U R'` is \"bring the slot up, turn the top, put the slot back\". When you see an alg starting and ending with the same move in opposite directions, look for the conjugate inside it." },
      { type: "try", items: [
        "Do `M' U2 M U2` and watch the three edges move. Then do it three times in a row. Why are you back to solved?",
        "Find a setup move so that the same 3-cycle acts on UF, UB and *DB* instead of DF. Check it in the Cycle lab.",
      ], answer: "1. A 3-cycle has order 3. · 2. The mirror version M U2 M' U2 cycles (DB → UF → UB). Mirroring front-to-back moves the cycle from DF to DB." },
    ],
  },
  {
    id: "commutators", num: "05", title: "Commutators: only the overlap moves",
    blocks: [
      { type: "alg", display: "[A, B] = A B A' B'", play: false },
      { type: "p", text: "Do `A`, do `B`, undo `A`, undo `B`. If `A` and `B` touched completely separate pieces, everything would cancel and nothing would change. So **all the change comes from where A and B overlap**. When A changes only one spot in the layer that B turns, the result is a clean 3-cycle. This is how blindfold solvers solve the whole cube with about two dozen self-built moves." },
      { type: "h3", text: "The recipe for a corner 3-cycle" },
      { type: "ol", items: [
        "**Pick a layer** that holds two of your three pieces. Here, the U layer holding UFR and UBR.",
        "**Insertion (A):** a short move that swaps the piece at one U spot with the third piece from outside the layer, *without disturbing anything else in the U layer*. `R' D' R` takes UFR down and brings DFR up into its place.",
        "**Interchange (B):** a single turn of that layer, `U`, that brings the other target into the spot the insertion uses.",
        "Write `A B A' B'`.",
      ] },
      { type: "alg", display: "[R' D' R, U] = R' D' R U R' D R U'", moves: "R' D' R U R' D R U'", play: true },
      { type: "cyc", text: "Effect: (DFR → UFR → UBR). Three corners move, every other piece on the cube is untouched." },
      { type: "p", text: "Change only the interchange and you change which U corner joins the cycle. You do not have to memorise these; they fall out of the recipe:" },
      { type: "table", head: ["Commutator", "Moves", "Cycle"], rows: [
        ["`[R' D' R, U]`", { alg: "R' D' R U R' D R U'" }, "(DFR → UFR → UBR)"],
        ["`[R' D' R, U']`", { alg: "R' D' R U' R' D R U" }, "(UFL → DFR → UFR)"],
        ["`[R' D' R, U2]`", { alg: "R' D' R U2 R' D R U2" }, "(UBL → DFR → UFR)"],
      ] },
      { type: "h3", text: "An edge 3-cycle" },
      { type: "p", text: "The same logic with a slice. `M'` touches UF and UB; `U2` swaps UF and UB. So:" },
      { type: "alg", display: "[M', U2] = M' U2 M U2", moves: "M' U2 M U2", play: true },
      { type: "cyc", text: "Effect: (DF → UB → UF). Only those three edges move." },
      { type: "p", text: "Wrap it in a setup and you get a 3-cycle of three top-layer edges, which is exactly what the \"U-perm\" in PLL does:" },
      { type: "alg", display: "M2 U M U2 M' U M2", moves: "M2 U M U2 M' U M2", play: true },
      { type: "cyc", text: "gives (UL → UF → UR). The algorithm you memorised for CFOP is a commutator in disguise." },
      { type: "try", items: [
        "Build the commutator `[R' D' R, U]` slowly, saying each part aloud: \"insert, interchange, un-insert, un-interchange\". Do it three times. Solved again?",
        "Mirror it to the left side: replace R with L' and U with U'. Predict which corners it cycles, then test it in the lab.",
        "Invert `[R' D' R, U]`. You should get `[U, R' D' R]`, the same cycle running backwards.",
      ], answer: "2. [L D L', U'] = L D L' U' L D' L' U: cycles DFL, UFL and UBL. · 3. U R' D' R U' R' D R." },
    ],
  },
  {
    id: "twists-flips", num: "06", title: "Twists and flips in place",
    blocks: [
      { type: "p", text: "3-cycles fix where pieces *are*. To fix how they *face*, use a move with a known effect and the \"undo it later\" idea." },
      { type: "box", blocks: [
        { type: "p", text: "**Twisting corners.** `R' D' R D` has order 6. Doing it twice twists the UFR corner and disturbs a few pieces in the lower two layers; doing it four more times repairs those pieces and twists the corner back. The trick: do it twice, turn `U` to bring a different corner to UFR, then do it four times. The bottom is restored and two top corners are twisted in opposite directions, which law 2 says is allowed." },
        { type: "alg", display: "(R' D' R D)×2 · U · (R' D' R D)×4 · U'", moves: "R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'", play: true },
        { type: "cyc", text: "Effect: UFR and UBR twisted in place, everything else solved. Twist law in action." },
      ] },
      { type: "box", blocks: [
        { type: "p", text: "**Flipping two edges.** Built from M slices and U turns, so it never touches the bottom two layers:" },
        { type: "alg", display: "M' U M' U M' U2 M U M U M U2", moves: "M' U M' U M' U2 M U M U M U2", play: true },
        { type: "cyc", text: "Effect: UF and UB flipped in place." },
      ] },
    ],
  },
  {
    id: "full-solve", num: "07", title: "A complete solve with only these ideas",
    blocks: [
      { type: "p", text: "This is a full method that uses no memorised algorithms beyond what you can rebuild from chapters 04 to 06. It is slower than CFOP. The point is that you understand every move you make." },
      { type: "table", head: ["Stage", "Tool", "How to think"], rows: [
        ["1. Cross + first layer", "Conjugates", "Bring a piece above its spot, turn the side that opens the slot, put it in, close the slot. That is `A B A'`. Same as intuitive F2L."],
        ["2. Middle-layer edges", "Commutators", "Insert an edge with an `R U R'`-style insertion, interchange with U, undo. Any time you break solved pieces, undo the setup."],
        ["3. Check parity", "Law 1", "Count how many last-layer pieces are in the wrong place. If exactly two corners are swapped, do one `U`."],
        ["4. Place last-layer edges", "`[M', U2]` + setups", "Find three edges in a cycle. Set them up into UF, UB, DF positions with U or D moves, cycle, undo."],
        ["5. Place last-layer corners", "`[R' D' R, U]` family", "Pick the variant whose cycle matches, or conjugate with a U or D turn first."],
        ["6. Orient", "Twist and flip tricks", "Pair twisted corners (one each way) and flipped edges (in twos), bring each pair to the right spots with U turns."],
      ] },
      { type: "key", text: "CFOP is this same idea with the setups and commutators fused into fast finger-trick algorithms. Once these tools feel natural, try reading your OLL and PLL algs in the lab below and spot the 3-cycles and conjugates hiding inside them." },
    ],
  },
  {
    id: "lab", num: "08", title: "Cycle lab",
    blocks: [
      { type: "p", text: "Type any sequence in standard notation: `R L U D F B`, slices `M E S`, wide `r l u d f b`, rotations `x y z`, with `'` and `2`. The lab shows which pieces move where, which are twisted or flipped, and the order of the sequence." },
      { type: "lab" },
      { type: "cyc", text: "Notation: (A → B → C) means the piece in spot A goes to spot B, the piece in B goes to C, and C's piece goes back to A. A ° mark means the piece arrives with its top or bottom sticker facing sideways (for middle-layer edges, its front or back sticker). The lesson text leaves these marks out. Pieces are named by the spots they occupy: U, D, F, B, R, L." },
    ],
  },
];

export const footer = "All cycles in this lesson were computed with the same sticker simulator that runs the Cycle lab. Orientation used for naming: hold the cube with any colour on top; names describe positions, not colours.";

// Example chips for the Cycle lab (label, sequence).
export const LAB_EXAMPLES = [
  ["Your scramble", "F L' B' R' M U M' L' U E B M U E' R'"],
  ["[R' D' R, U]", "R' D' R U R' D R U'"],
  ["[M', U2]", "M' U2 M U2"],
  ["Conjugate", "U M' U2 M U"],
  ["Ua perm", "M2 U M U2 M' U M2"],
  ["Sexy move", "R U R' U'"],
  ["Twist pair", "R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'"],
  ["Edge flip", "M' U M' U M' U2 M U M U M U2"],
  ["T perm", "R U R' U' R' F R2 U' R' U' R U R' F'"],
];

export const LAB_DEFAULT = "R' D' R U R' D R U'";

// Keywords so the site search surfaces this page.
export const INTUITIVE_SEARCH = [
  "intuitive", "cube without algorithms", "without algorithms", "without algs",
  "commutator", "conjugate", "parity", "3-cycle", "3 cycle", "cycle", "cycles",
  "inverse", "permutation", "twist", "flip", "blindfold", "group theory", "cycle lab",
];
