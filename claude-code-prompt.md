# Prompt: add the "Cube Without Algorithms" lesson to the cube site

Open Claude Code in your `cube-platform` folder (Desktop\cube-platform), then copy everything below the line and paste it in.

---

You are adding a new learning section to a React + Vite 3x3 Rubik's cube learning site (CFOP: Notation, F2L, Advanced F2L, OLL, PLL). The project is in the current folder. The section is called **Cube Without Algorithms**: a progressive lesson that teaches solving by understanding (permutations, cycles, parity, inverses, conjugates, commutators) instead of memorised algorithms, plus an interactive **Cycle lab**.

The complete, already-verified lesson (all text, exercises, hidden answers, diagram and the working Cycle lab logic) is in the **Appendix** at the end of this prompt as a single HTML page. Treat the appendix as the source of truth for content and behaviour. Port it into the app's own React components and styling. Do not paste the HTML in as a raw page or iframe.

## Rules

- No ads, popups, promo cards or "bubble" cards. Keep the site clean, like the existing sections.
- Reuse the site's existing layout, navigation, typography, colour tokens, light/dark handling and components. Do not import the appendix's graph-paper background, fonts or colour palette; the site already has its own look.
- Keep all lesson wording, algorithms, cycles and answers exactly as in the appendix. They were checked with a sticker simulator. If you change any algorithm or cycle, re-verify it with the tests below.
- Standard notation: white bottom/yellow top is the site's convention, but the lesson names positions (UFR, DF, ...) not colours, so no colour changes are needed.
- Work on a new git branch named `feature/cube-without-algorithms`. Commit locally. Do **not** push, open a pull request or touch `main` unless I tell you to.
- Must work at phone width (about 400px) with no horizontal page scroll. Wide tables and long algorithm lines scroll inside their own container.

## Step 1: Learn the project first

Before writing code, read and summarise for me:
1. How routing works (the site uses react-router with hash routing) and where routes and the main navigation are defined.
2. Where section data lives (for example `src/data/`) and how an existing section page (Notation, PLL) is built.
3. The 3D cube player component (cubing.js `TwistyPlayer` wrapper) and how a case page passes an algorithm and setup to it, including the `z2` setup the site uses for white-bottom orientation.
4. `src/lib/cube.js` (the site's own sticker simulator) and `npm run verify` / any test setup.

Then continue without waiting for me, unless something below is impossible in this codebase.

## Step 2: Route and navigation

- Add a route, for example `#/intuitive` (match the existing route naming style), titled **Cube Without Algorithms**.
- Add it to the main navigation after PLL (it is an alternative way of thinking, not a CFOP step). Short label: "Intuitive" or "Without Algs", whichever fits the nav width.
- Each chapter gets an anchor id so it can be linked: `reading`, `cycles`, `inverses`, `laws`, `conjugates`, `commutators`, `twists-flips`, `full-solve`, `lab`. Use in-page anchors that work with hash routing (for example scroll to the element by id on click instead of changing the hash, since the hash is used by the router).
- Add a compact chapter list (table of contents) at the top of the page.

## Step 3: Content as data

Create `src/data/intuitive.js` (or match the existing data file style) that holds the lesson as structured data, so the page is rendered from data rather than hard-coded JSX. Suggested shape:

```js
export const chapters = [
  {
    id: 'cycles', num: '01', title: 'A move is a set of cycles',
    blocks: [
      { type: 'p', html: '...' },              // paragraph; inline algs marked so they render as alg chips
      { type: 'alg', moves: "(UFR UFL UBL UBR)(UF UL UB UR)", label: null, play: false },
      { type: 'key', html: '...' },            // highlighted key-idea box
      { type: 'box', html: '...' },            // neutral panel
      { type: 'table', head: [...], rows: [[...]] },
      { type: 'figure', id: 'u-face-cycles' }, // the SVG diagram, as its own component
      { type: 'try', items: ['...'], answer: '...' } // "Try on your cube" with collapsible answer
    ]
  },
  ...
];
```

Avoid `dangerouslySetInnerHTML` for anything but trusted static strings from this file; a tiny inline-markup format (for example `` `R U R'` `` for alg chips and `**bold**`) parsed into React elements is better.

Chapters, in order (all text is in the appendix):

| # | id | Title |
|---|----|-------|
| 00 | reading | Reading the picture (9 circles = 9 layers; scramble as one permutation; 43 quintillion formula) |
| 01 | cycles | A move is a set of cycles (U-face SVG; cycle notation; order of a move; exercise) |
| 02 | inverses | Inverses: socks and shoes |
| 03 | laws | The three laws of the cube (swap parity, corner twist, edge flip; parity fix; scramble analysed) |
| 04 | conjugates | Conjugates: setup, do, undo |
| 05 | commutators | Commutators: only the overlap moves (insertion + interchange recipe; corner and edge 3-cycles; variant table) |
| 06 | twists-flips | Twists and flips in place |
| 07 | full-solve | A complete solve with only these ideas |
| 08 | lab | Cycle lab |

## Step 4: Components

1. **`IntuitivePage`**: renders the header, table of contents and chapters from `src/data/intuitive.js`.
2. **`AlgChip` / `AlgLine`**: monospace algorithm display. Every playable algorithm line (`play: true`) gets a **Play on 3D cube** button that opens or expands the site's existing 3D player with that algorithm, play/pause and step per move, exactly like the case pages do. Mark these as playable: `R' D' R U R' D R U'`, `R' D' R U' R' D R U`, `R' D' R U2 R' D R U2`, `M' U2 M U2`, `U M' U2 M U`, `M2 U M U2 M' U M2`, `(R' D' R D)x2 U (R' D' R D)x4 U'` (expand to plain moves for the player), `M' U M' U M' U2 M U M U M U2`, `R U R' U'`, and the scramble `F L' B' R' M U M' L' U E B M U E' R'`. Cycle-notation lines such as `(UFR UFL UBL UBR)` and formulas such as `A B A'` are not playable.
   - For the lesson, the player should start from a **solved** cube and apply the algorithm, so learners can watch which pieces move (unlike case pages, which show a case being solved). Use full stickering, not an F2L/OLL/PLL mask. Keep the site's orientation setup.
3. **`TryOnCube`**: the dashed "Try on your cube" box with a numbered list and an answer hidden behind a `<details>` (or an accessible toggle button). Answers stay hidden until opened.
4. **`UFaceCycles`**: the U-face SVG diagram from chapter 01 (copy the SVG from the appendix; switch colours to the site's tokens, keep sticker yellow).
5. **`CycleLab`**: the interactive tool from chapter 08. Text input + example chips + live output (Corners, Edges, Centres, Twisted, Flipped, Order, Parity, Verdict). Port the logic in the appendix `<script>` into `src/lib/permutation.js` as pure, exported functions (`parse`, `apply`, `analyse`, `order`, `format`), and keep the React component thin. Add a **Play on 3D cube** button for the current input. Keep the example chips listed in the appendix.
   - If `src/lib/cube.js` already provides an equivalent piece model you can reuse, you may, but the lab's output must match the test vectors below exactly.

## Step 5: Tests (must pass)

Add tests for `src/lib/permutation.js` using the project's existing test runner, or extend `npm run verify` if there is no runner. Each line is: algorithm → expected output from `analyse` + `order`. Cycle text uses the format from the appendix (`°` marks a piece that arrives turned).

```
R' D' R U R' D R U'               corners (DFR° → UFR° → UBR)   edges none   order 3
R' D' R U' R' D R U               cycles UFL, DFR, UFR           order 3
R' D' R U2 R' D R U2              cycles UBL, DFR, UFR           order 3
L D L' U' L D' L' U               corners (DFL° → UFL° → UBL)   order 3
U R' D' R U' R' D R               corners (DFR° → UBR° → UFR)   order 3
M' U2 M U2                        edges (DF → UB → UF)          order 3
M U2 M' U2                        edges (DB → UF → UB)          order 3
U M' U2 M U                       edges (UL → UR → DF)          order 3
M2 U M U2 M' U M2                 edges (UL → UF → UR)          order 3
R U R' U'                         corners (UBL → UBR°) (DFR° → UFR°)  edges (UB → FR → UR)  order 6
R U                               order 105
R                                 order 4
R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'   no cycles, twisted UBR + UFR in place, order 3
M' U M' U M' U2 M U M U M U2      no cycles, flipped UB + UF in place, order 2
R U R' U' R' F R2 U' R' U' R U R' F'   corners (UBR → UFR)  edges (UL → UR)  parity corners odd, edges odd  order 2
F L' B' R' M U M' L' U E B M U E' R'   one 7-cycle of corners, one 12-cycle of edges, DBL twisted in place, centres (L → D → R → U), order 84
```

Also check: `parse` accepts `R R' R2 R2'`, `Rw` (= `r`), `x y z`, `M E S`, lower-case wide moves, and ignores brackets/commas so `[R' D' R, U]` style input with explicit moves still parses; it rejects unknown tokens with a readable error message.

Also add the facts below as assertions if convenient:
- 8! × 3^7 × 12! × 2^11 / 2 = 43,252,003,274,489,856,000 (use BigInt).

## Step 6: Polish and check

- Run the dev server and check the page at desktop width and at 400px, in light and dark mode if the site has both.
- Keyboard: chips, toggles and Play buttons are focusable with a visible focus ring. Respect `prefers-reduced-motion`.
- Update the site's search (if it indexes sections or algs) so "commutator", "conjugate", "parity", "3-cycle" and "intuitive" find this page.
- Run lint, the tests and `npm run build`. Fix anything that fails.
- Finish by telling me: the files you added or changed, the branch name, the test results, and anything in the appendix you could not port exactly.

## Appendix: the complete lesson page (source of truth)

This is the published lesson as one self-contained HTML file. Copy its text, structure, SVG and the Cycle lab `<script>` logic. Do not ship this file as-is.

```html
<title>Cube Without Algorithms</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=IBM+Plex+Sans:ital,wght@0,400;0,600;1,400&family=IBM+Plex+Mono:wght@400;600&display=swap">
<style>
/* Layout: one reading column on graph-paper ground; algorithms set as mono "tiles"; sticker colours used only to mean cube pieces. */
:root{
  --bg:#f3f5f8; --grid:#e3e8ef; --surface:#ffffff; --fg:#17202b; --muted:#566273; --line:#d3dae4;
  --accent:#1f5bd1; --accent-soft:#e4ecfb; --ok:#1d7f4e; --warn:#b4540f;
  --st-w:#ffffff; --st-y:#f3cf2a; --st-g:#1f9d4b; --st-b:#2563d9; --st-r:#d8352a; --st-o:#f08a1c; --st-edge:#1b2430;
  --display:"Bricolage Grotesque",ui-sans-serif,system-ui,sans-serif;
  --body:"IBM Plex Sans",ui-sans-serif,system-ui,sans-serif;
  --mono:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#0f141b; --grid:#18202b; --surface:#151c26; --fg:#e6ebf2; --muted:#9aa6b6; --line:#2a3544;
  --accent:#7ea6ff; --accent-soft:#1a2740; --ok:#5fcf93; --warn:#f0a05a; --st-edge:#0a0e13; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0f141b; --grid:#18202b; --surface:#151c26; --fg:#e6ebf2; --muted:#9aa6b6; --line:#2a3544;
  --accent:#7ea6ff; --accent-soft:#1a2740; --ok:#5fcf93; --warn:#f0a05a; --st-edge:#0a0e13; color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--fg);font:16px/1.65 var(--body);
  background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);
  background-size:24px 24px}
.wrap{max-width:46rem;margin:0 auto;padding-block:2.5rem 4rem;
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));
  display:flex;flex-direction:column;gap:2.25rem}
h1,h2,h3{font-family:var(--display);line-height:1.15;text-wrap:balance;margin:0}
h1{font-size:clamp(2rem,7vw,3.1rem);font-weight:700;letter-spacing:-.02em}
h2{font-size:1.6rem;font-weight:700}
h3{font-size:1.1rem;font-weight:700}
p{margin:0}
.lede{font-size:1.1rem;color:var(--muted);max-width:40rem}
.eyebrow{font:600 .75rem/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
section{display:flex;flex-direction:column;gap:1rem;min-width:0}
.ch{display:flex;align-items:baseline;gap:.75rem}
.ch .n{font:600 .85rem var(--mono);color:var(--accent);border:1.5px solid var(--accent);border-radius:6px;padding:.1rem .45rem;flex:none}
code,.alg{font-family:var(--mono);font-size:.92em}
.alg{display:inline-block;background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:.05rem .45rem;white-space:nowrap}
.algbig{font:600 1.05rem/1.4 var(--mono);background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:.6rem .8rem;overflow-x:auto;white-space:nowrap}
.cyc{font-family:var(--mono);font-size:.9rem;color:var(--muted)}
.box{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:1rem 1.1rem;display:flex;flex-direction:column;gap:.7rem;min-width:0}
.key{border-left:4px solid var(--accent);background:var(--accent-soft);border-radius:0 8px 8px 0;padding:.8rem 1rem}
.try{border:1.5px dashed var(--accent);border-radius:10px;padding:.9rem 1.1rem;display:flex;flex-direction:column;gap:.6rem}
.try h3{font-size:.95rem;font-family:var(--mono);color:var(--accent);letter-spacing:.06em;text-transform:uppercase}
.try ol{margin:0;padding-left:1.25rem;display:flex;flex-direction:column;gap:.45rem}
details{border-top:1px solid var(--line);padding-top:.5rem}
summary{cursor:pointer;color:var(--accent);font-weight:600}
summary:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tablewrap{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:.93rem}
th,td{text-align:left;padding:.45rem .6rem;border-bottom:1px solid var(--line);vertical-align:top}
th{font-family:var(--mono);font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
td.num{font-variant-numeric:tabular-nums;font-family:var(--mono)}
.big{font:700 clamp(1.05rem,4.2vw,1.6rem)/1.3 var(--mono);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.fig{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:center}
.fig svg{flex:none;max-width:100%}
.fig .cap{flex:1 1 14rem;min-width:0}
.tag{display:inline-block;font:600 .72rem var(--mono);padding:.1rem .4rem;border-radius:4px;background:var(--accent-soft);color:var(--accent)}
/* lab */
.lab input{width:100%;font:600 1rem var(--mono);padding:.65rem .75rem;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);color:var(--fg)}
.chips{display:flex;flex-wrap:wrap;gap:.4rem}
.chips button{font:500 .8rem var(--mono);border:1px solid var(--line);background:var(--bg);color:var(--fg);border-radius:999px;padding:.3rem .7rem;cursor:pointer}
.chips button:hover{border-color:var(--accent);color:var(--accent)}
.out{display:flex;flex-direction:column;gap:.5rem;font-family:var(--mono);font-size:.9rem}
.out .row{display:flex;gap:.6rem;flex-wrap:wrap}
.out .lbl{color:var(--muted);min-width:6.5rem}
.out .val{min-width:0;overflow-wrap:anywhere;flex:1}
.err{color:var(--warn)}
.good{color:var(--ok)}
footer{color:var(--muted);font-size:.85rem;border-top:1px solid var(--line);padding-top:1rem}
@media (prefers-reduced-motion:no-preference){.chips button{transition:border-color .15s,color .15s}}
</style>

<div class="wrap">

<header style="display:flex;flex-direction:column;gap:.9rem">
  <span class="eyebrow">3×3 · group theory you can hold</span>
  <h1>Solving the cube by understanding, not memorising</h1>
  <p class="lede">The picture you saw shows every sticker as a dot and every layer move as a circle the dots travel around. That is the cube as a <em>permutation puzzle</em>. This lesson turns that idea into four tools (cycles, inverses, conjugates and commutators) that let you build your own moves for any situation, the way blindfold solvers do.</p>
</header>

<!-- 0 -->
<section>
  <div class="ch"><span class="n">00</span><h2>Reading the picture</h2></div>
  <p>Each of the 9 circles is one layer of the cube: <span class="alg">U E D</span> (horizontal), <span class="alg">L M R</span> (vertical, left to right) and <span class="alg">F S B</span> (front to back). The dots on a circle are the stickers that layer carries. Turning that layer rotates its dots one quarter of the way around the circle. Dots where two circles overlap belong to two layers, and that overlap is the whole reason the cube is hard: moving one layer always drags pieces out of another.</p>
  <p>The scramble under the picture, <span class="alg">F L' B' R' M U M' L' U E B M U E' R'</span>, is 15 of those quarter-rotations applied one after another. A whole scramble, however long, is still just one rearrangement of the stickers. That single rearrangement is what mathematicians call a <strong>permutation</strong>.</p>
  <div class="box">
    <p><strong>Where 43 quintillion comes from.</strong> Count the ways to place and turn the pieces, then divide by the rules the cube enforces (chapter 03):</p>
    <p class="big">8! × 3⁷ × 12! × 2¹¹ ÷ 2</p>
    <p class="big">= 43,252,003,274,489,856,000</p>
    <p class="cyc">8! corner arrangements · 3⁷ corner twists (the 8th is forced) · 12! edge arrangements · 2¹¹ edge flips (the 12th is forced) · ÷2 because corner and edge swaps must match.</p>
  </div>
  <p>You never need to know which of those states you are in. You only need moves that change <em>a few</em> pieces and leave everything else alone. The rest of the lesson builds exactly that.</p>
</section>

<!-- 1 -->
<section>
  <div class="ch"><span class="n">01</span><h2>A move is a set of cycles</h2></div>
  <div class="fig">
    <svg width="210" height="210" viewBox="0 0 210 210" role="img" aria-label="U face seen from above: corners cycle UFL to UBL to UBR to UFR, edges cycle UF to UL to UB to UR">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker>
      <marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--warn)"/></marker></defs>
      <g stroke="var(--st-edge)" stroke-width="3" fill="var(--st-y)">
        <rect x="15" y="15" width="60" height="60" rx="6"/><rect x="75" y="15" width="60" height="60" rx="6"/><rect x="135" y="15" width="60" height="60" rx="6"/>
        <rect x="15" y="75" width="60" height="60" rx="6"/><rect x="75" y="75" width="60" height="60" rx="6"/><rect x="135" y="75" width="60" height="60" rx="6"/>
        <rect x="15" y="135" width="60" height="60" rx="6"/><rect x="75" y="135" width="60" height="60" rx="6"/><rect x="135" y="135" width="60" height="60" rx="6"/>
      </g>
      <g fill="none" stroke-width="3">
        <path d="M45 152 L45 58" stroke="var(--accent)" marker-end="url(#ah)"/>
        <path d="M58 45 L152 45" stroke="var(--accent)" marker-end="url(#ah)"/>
        <path d="M165 58 L165 152" stroke="var(--accent)" marker-end="url(#ah)"/>
        <path d="M152 165 L58 165" stroke="var(--accent)" marker-end="url(#ah)"/>
        <path d="M95 155 L55 115" stroke="var(--warn)" marker-end="url(#ah2)"/>
        <path d="M55 95 L95 55" stroke="var(--warn)" marker-end="url(#ah2)"/>
        <path d="M115 55 L155 95" stroke="var(--warn)" marker-end="url(#ah2)"/>
        <path d="M155 115 L115 155" stroke="var(--warn)" marker-end="url(#ah2)"/>
      </g>
      <g font-family="IBM Plex Mono,monospace" font-size="11" font-weight="600" fill="#17202b" text-anchor="middle">
        <text x="45" y="30">UBL</text><text x="165" y="30">UBR</text><text x="45" y="190">UFL</text><text x="165" y="190">UFR</text>
        <text x="105" y="30">UB</text><text x="105" y="190">UF</text><text x="30" y="109">UL</text><text x="180" y="109">UR</text>
      </g>
    </svg>
    <div class="cap" style="display:flex;flex-direction:column;gap:.6rem">
      <p><strong>U from above.</strong> A clockwise U sends the piece at UFR to UFL, UFL to UBL, and so on. Write it as two loops:</p>
      <p class="algbig">(UFR UFL UBL UBR)(UF UL UB UR)</p>
      <p>Read each bracket as "this piece goes to the next spot, the last one goes back to the first". That is <strong>cycle notation</strong>.</p>
    </div>
  </div>
  <p>Every face turn is exactly one 4-cycle of corners plus one 4-cycle of edges. On the sticker level (the dots in the picture) it is five 4-cycles: two on the face itself and three around its sides. A slice move like <span class="alg">M</span> is one 4-cycle of edges plus one 4-cycle of centres, which is why slices quietly move your centres.</p>
  <div class="key"><strong>Order of a move.</strong> Repeat a sequence until the cube is solved again; the number of repeats is its order. Because cycles of length 4 return after 4 steps, <span class="alg">R</span> has order 4. A sequence with cycles of lengths 3, 5 and 7 needs the least common multiple, 105.</div>
  <div class="try">
    <h3>Try on your cube</h3>
    <ol>
      <li>Write the cycles of <span class="alg">R</span> on paper. Check by doing R once and following the UFR corner.</li>
      <li>Predict, then count: how many times must you repeat <span class="alg">R U R' U'</span> to get back to solved?</li>
      <li>How many repeats for <span class="alg">R U</span>? (Don't do this one by hand unless you are patient.)</li>
    </ol>
    <details><summary>Answers</summary>
      <p class="cyc">1. R = (DBR DFR UFR UBR)(DR FR UR BR) &nbsp;·&nbsp; 2. 6 times. It swaps two corner pairs (2-cycles) and 3-cycles three edges, and lcm(2,3) = 6 &nbsp;·&nbsp; 3. 105 times.</p>
    </details>
  </div>
</section>

<!-- 2 -->
<section>
  <div class="ch"><span class="n">02</span><h2>Inverses: socks and shoes</h2></div>
  <p>The inverse of a move undoes it: <span class="alg">R'</span> undoes <span class="alg">R</span>. To undo a <em>sequence</em>, undo the last move first. You put on socks then shoes; you take off shoes then socks.</p>
  <p class="algbig">(A B)' = B' A'</p>
  <p>So the inverse of <span class="alg">R U F'</span> is <span class="alg">F U' R'</span>. Reverse the order, flip every prime. This sounds trivial, but it is the most-used skill in everything that follows, because both conjugates and commutators are built by "do something, then undo it".</p>
  <div class="try">
    <h3>Try on your cube</h3>
    <ol>
      <li>Write the inverse of <span class="alg">R U R' U R U2 R'</span>. Do the alg, then your inverse. Are you back to solved?</li>
      <li>Do any 6 random moves, write them down, then solve the cube by doing the inverse. You just "solved" a scramble without any CFOP.</li>
    </ol>
    <details><summary>Answer</summary><p class="cyc">R U2 R' U' R U' R'</p></details>
  </div>
</section>

<!-- 3 -->
<section>
  <div class="ch"><span class="n">03</span><h2>The three laws of the cube</h2></div>
  <p>Some rearrangements can never happen, no matter how you turn. Knowing these laws tells you what a "3-cycle" or a "twist" can and cannot fix.</p>
  <div class="tablewrap"><table>
    <thead><tr><th>Law</th><th>Why it holds</th><th>What it means for you</th></tr></thead>
    <tbody>
      <tr><td><strong>Swap parity</strong></td><td>Each face turn is one 4-cycle of corners and one of edges. A 4-cycle is 3 swaps, an odd number, so corners and edges always change "swap-count parity" together.</td><td>You can never swap just two edges, or just two corners. Two edges swapped always come with two corners swapped.</td></tr>
      <tr><td><strong>Corner twist</strong></td><td>Count clockwise twists as +1, counter-clockwise as −1. Every move keeps the total divisible by 3.</td><td>One corner can never be twisted alone. Twist one clockwise and another must go counter-clockwise (or three the same way).</td></tr>
      <tr><td><strong>Edge flip</strong></td><td>Every move flips an even number of edges.</td><td>Flipped edges always come in pairs.</td></tr>
    </tbody>
  </table></div>
  <p>Those three laws are the "÷ 3, ÷ 2, ÷ 2" in the 43-quintillion formula. Take a cube apart and reassemble it randomly and there is only a 1 in 12 chance it is solvable.</p>
  <div class="key"><strong>Practical parity fix.</strong> In the final stage, if you find that exactly two corners (and two edges) need swapping, no 3-cycle can fix it. Do one quarter turn of <span class="alg">U</span> first. That adds a 4-cycle to each, which turns the "odd" situation into an "even" one that 3-cycles can finish.</div>
  <div class="box">
    <p><strong>Your scramble under the microscope.</strong> Running <span class="alg">F L' B' R' M U M' L' U E B M U E' R'</span> through the Cycle lab below shows it moves all 12 edges in one long 12-cycle and 7 corners in a 7-cycle, twists the 8th corner in place, and shifts the centres like a <span class="alg">z'</span> rotation (because of the M and E moves). A 12-cycle is odd and a 7-cycle is even, which looks like it breaks law 1. It does not: the centres moved too. Turn the whole cube with <span class="alg">z</span> to put the centres back and the edges become even as well.</p>
  </div>
</section>

<!-- 4 -->
<section>
  <div class="ch"><span class="n">04</span><h2>Conjugates: setup, do, undo</h2></div>
  <p class="algbig">A B A'</p>
  <p>You already know a move <span class="alg">B</span> that does something useful, but it acts on the wrong pieces. Use <span class="alg">A</span> to bring your pieces into the spots <span class="alg">B</span> works on, do <span class="alg">B</span>, then undo the setup with <span class="alg">A'</span>. The result is exactly <span class="alg">B</span>'s effect, relocated.</p>
  <div class="box">
    <p><strong>Example.</strong> <span class="alg">M' U2 M U2</span> cycles three edges: <span class="cyc">(DF → UB → UF)</span>. Want the same trick on UL and UR instead of UB and UF? Set up with <span class="alg">U</span>, do it, undo with <span class="alg">U'</span>:</p>
    <p class="algbig">U · M' U2 M U2 · U'  =  U M' U2 M U</p>
    <p class="cyc">Effect: (UL → UR → DF). The last U2 U' collapsed to U.</p>
  </div>
  <p>Every F2L "insert" you know is secretly a conjugate. <span class="alg">R U R'</span> is "bring the slot up, turn the top, put the slot back". When you see an alg starting and ending with the same move in opposite directions, look for the conjugate inside it.</p>
  <div class="try">
    <h3>Try on your cube</h3>
    <ol>
      <li>Do <span class="alg">M' U2 M U2</span> and watch the three edges move. Then do it three times in a row. Why are you back to solved?</li>
      <li>Find a setup move so that the same 3-cycle acts on UF, UB and <em>DB</em> instead of DF. Check it in the Cycle lab.</li>
    </ol>
    <details><summary>Answers</summary><p class="cyc">1. A 3-cycle has order 3. &nbsp;·&nbsp; 2. The mirror version M U2 M' U2 cycles (DB → UF → UB). Mirroring front-to-back moves the cycle from DF to DB.</p></details>
  </div>
</section>

<!-- 5 -->
<section>
  <div class="ch"><span class="n">05</span><h2>Commutators: only the overlap moves</h2></div>
  <p class="algbig">[A, B] = A B A' B'</p>
  <p>Do <span class="alg">A</span>, do <span class="alg">B</span>, undo <span class="alg">A</span>, undo <span class="alg">B</span>. If <span class="alg">A</span> and <span class="alg">B</span> touched completely separate pieces, everything would cancel and nothing would change. So <strong>all the change comes from where A and B overlap</strong>. When A changes only one spot in the layer that B turns, the result is a clean 3-cycle. This is how blindfold solvers solve the whole cube with about two dozen self-built moves.</p>

  <h3>The recipe for a corner 3-cycle</h3>
  <ol style="margin:0;padding-left:1.25rem;display:flex;flex-direction:column;gap:.5rem">
    <li><strong>Pick a layer</strong> that holds two of your three pieces. Here, the U layer holding UFR and UBR.</li>
    <li><strong>Insertion (A):</strong> a short move that swaps the piece at one U spot with the third piece from outside the layer, <em>without disturbing anything else in the U layer</em>. <span class="alg">R' D' R</span> takes UFR down and brings DFR up into its place.</li>
    <li><strong>Interchange (B):</strong> a single turn of that layer, <span class="alg">U</span>, that brings the other target into the spot the insertion uses.</li>
    <li>Write <span class="alg">A B A' B'</span>.</li>
  </ol>
  <p class="algbig">[R' D' R, U] = R' D' R U R' D R U'</p>
  <p class="cyc">Effect: (DFR → UFR → UBR). Three corners move, every other piece on the cube is untouched.</p>
  <p>Change only the interchange and you change which U corner joins the cycle. You do not have to memorise these; they fall out of the recipe:</p>
  <div class="tablewrap"><table>
    <thead><tr><th>Commutator</th><th>Moves</th><th>Cycle</th></tr></thead>
    <tbody>
      <tr><td><span class="alg">[R' D' R, U]</span></td><td><code>R' D' R U R' D R U'</code></td><td class="cyc">(DFR → UFR → UBR)</td></tr>
      <tr><td><span class="alg">[R' D' R, U']</span></td><td><code>R' D' R U' R' D R U</code></td><td class="cyc">(UFL → DFR → UFR)</td></tr>
      <tr><td><span class="alg">[R' D' R, U2]</span></td><td><code>R' D' R U2 R' D R U2</code></td><td class="cyc">(UBL → DFR → UFR)</td></tr>
    </tbody>
  </table></div>

  <h3>An edge 3-cycle</h3>
  <p>The same logic with a slice. <span class="alg">M'</span> touches UF and UB; <span class="alg">U2</span> swaps UF and UB. So:</p>
  <p class="algbig">[M', U2] = M' U2 M U2</p>
  <p class="cyc">Effect: (DF → UB → UF). Only those three edges move.</p>
  <p>Wrap it in a setup and you get a 3-cycle of three top-layer edges, which is exactly what the "U-perm" in PLL does: <span class="alg">M2 U M U2 M' U M2</span> gives (UL → UF → UR). The algorithm you memorised for CFOP is a commutator in disguise.</p>
  <div class="try">
    <h3>Try on your cube</h3>
    <ol>
      <li>Build the commutator <span class="alg">[R' D' R, U]</span> slowly, saying each part aloud: "insert, interchange, un-insert, un-interchange". Do it three times. Solved again?</li>
      <li>Mirror it to the left side: replace R with L' and U with U'. Predict which corners it cycles, then test it in the lab.</li>
      <li>Invert <span class="alg">[R' D' R, U]</span>. You should get <span class="alg">[U, R' D' R]</span>, the same cycle running backwards.</li>
    </ol>
    <details><summary>Answers</summary><p class="cyc">2. [L D L', U'] = L D L' U' L D' L' U: cycles DFL, UFL and UBL. &nbsp;·&nbsp; 3. U R' D' R U' R' D R.</p></details>
  </div>
</section>

<!-- 6 -->
<section>
  <div class="ch"><span class="n">06</span><h2>Twists and flips in place</h2></div>
  <p>3-cycles fix where pieces <em>are</em>. To fix how they <em>face</em>, use a move with a known effect and the "undo it later" idea.</p>
  <div class="box">
    <p><strong>Twisting corners.</strong> <span class="alg">R' D' R D</span> has order 6. Doing it twice twists the UFR corner and disturbs a few pieces in the lower two layers; doing it four more times repairs those pieces and twists the corner back. The trick: do it twice, turn <span class="alg">U</span> to bring a different corner to UFR, then do it four times. The bottom is restored and two top corners are twisted in opposite directions, which law 2 says is allowed.</p>
    <p class="algbig">(R' D' R D)×2 · U · (R' D' R D)×4 · U'</p>
    <p class="cyc">Effect: UFR and UBR twisted in place, everything else solved. Twist law in action.</p>
  </div>
  <div class="box">
    <p><strong>Flipping two edges.</strong> Built from M slices and U turns, so it never touches the bottom two layers:</p>
    <p class="algbig">M' U M' U M' U2 M U M U M U2</p>
    <p class="cyc">Effect: UF and UB flipped in place.</p>
  </div>
</section>

<!-- 7 -->
<section>
  <div class="ch"><span class="n">07</span><h2>A complete solve with only these ideas</h2></div>
  <p>This is a full method that uses no memorised algorithms beyond what you can rebuild from chapters 04 to 06. It is slower than CFOP. The point is that you understand every move you make.</p>
  <div class="tablewrap"><table>
    <thead><tr><th>Stage</th><th>Tool</th><th>How to think</th></tr></thead>
    <tbody>
      <tr><td>1. Cross + first layer</td><td>Conjugates</td><td>Bring a piece above its spot, turn the side that opens the slot, put it in, close the slot. That is <span class="alg">A B A'</span>. Same as intuitive F2L.</td></tr>
      <tr><td>2. Middle-layer edges</td><td>Commutators</td><td>Insert an edge with an <span class="alg">R U R'</span>-style insertion, interchange with U, undo. Any time you break solved pieces, undo the setup.</td></tr>
      <tr><td>3. Check parity</td><td>Law 1</td><td>Count how many last-layer pieces are in the wrong place. If exactly two corners are swapped, do one <span class="alg">U</span>.</td></tr>
      <tr><td>4. Place last-layer edges</td><td><span class="alg">[M', U2]</span> + setups</td><td>Find three edges in a cycle. Set them up into UF, UB, DF positions with U or D moves, cycle, undo.</td></tr>
      <tr><td>5. Place last-layer corners</td><td><span class="alg">[R' D' R, U]</span> family</td><td>Pick the variant whose cycle matches, or conjugate with a U or D turn first.</td></tr>
      <tr><td>6. Orient</td><td>Twist and flip tricks</td><td>Pair twisted corners (one each way) and flipped edges (in twos), bring each pair to the right spots with U turns.</td></tr>
    </tbody>
  </table></div>
  <div class="key">CFOP is this same idea with the setups and commutators fused into fast finger-trick algorithms. Once these tools feel natural, try reading your OLL and PLL algs in the lab below and spot the 3-cycles and conjugates hiding inside them.</div>
</section>

<!-- 8 -->
<section class="lab" id="lab">
  <div class="ch"><span class="n">08</span><h2>Cycle lab</h2></div>
  <p>Type any sequence in standard notation: <code>R L U D F B</code>, slices <code>M E S</code>, wide <code>r l u d f b</code>, rotations <code>x y z</code>, with <code>'</code> and <code>2</code>. The lab shows which pieces move where, which are twisted or flipped, and the order of the sequence.</p>
  <div class="box">
    <label for="alg" class="eyebrow">Sequence</label>
    <input id="alg" type="text" autocomplete="off" spellcheck="false" value="R' D' R U R' D R U'">
    <div class="chips" id="chips"></div>
    <div class="out" id="out" aria-live="polite"></div>
  </div>
  <p class="cyc">Notation: (A → B → C) means the piece in spot A goes to spot B, the piece in B goes to C, and C's piece goes back to A. A ° mark means the piece arrives with its top or bottom sticker facing sideways (for middle-layer edges, its front or back sticker). The lesson text leaves these marks out. Pieces are named by the spots they occupy: U, D, F, B, R, L.</p>
</section>

<footer>All cycles in this lesson were computed with the same sticker simulator that runs the Cycle lab. Orientation used for naming: hold the cube with any colour on top; names describe positions, not colours.</footer>
</div>

<script>
(function(){
  // sticker model: each sticker = cubie position p and outward normal n (x right, y up, z front)
  function rot(ax,q,v){var x=v[0],y=v[1],z=v[2],t;q=((q%4)+4)%4;
    for(var i=0;i<q;i++){if(ax===0){t=y;y=-z;z=t}else if(ax===1){t=z;z=-x;x=t}else{t=x;x=-y;y=t}}return[x,y,z]}
  // [axis, layers, sign] sign: direction for a clockwise (unprimed) turn
  var M={R:[0,[1],-1],L:[0,[-1],1],M:[0,[0],1],U:[1,[1],-1],D:[1,[-1],1],E:[1,[0],1],F:[2,[1],-1],B:[2,[-1],1],S:[2,[0],-1],
    r:[0,[1,0],-1],l:[0,[-1,0],1],u:[1,[1,0],-1],d:[1,[-1,0],1],f:[2,[1,0],-1],b:[2,[-1,0],1],
    x:[0,[-1,0,1],-1],y:[1,[-1,0,1],-1],z:[2,[-1,0,1],-1]};
  var FACE={"1,0,0":"R","-1,0,0":"L","0,1,0":"U","0,-1,0":"D","0,0,1":"F","0,0,-1":"B"};
  function solved(){var s=[];for(var x=-1;x<2;x++)for(var y=-1;y<2;y++)for(var z=-1;z<2;z++){var p=[x,y,z];
    for(var i=0;i<3;i++)if(p[i]){var n=[0,0,0];n[i]=p[i];s.push({p:p.slice(),n:n,hp:p.slice(),hn:n.slice()})}}return s}
  function parse(str){var toks=str.replace(/[()\[\],·]/g," ").trim().split(/\s+/).filter(Boolean),out=[];
    for(var i=0;i<toks.length;i++){var m=/^([RLUDFBMESrludfbxyz])(w?)(2|3)?('|’)?(2)?$/.exec(toks[i]);
      if(!m)throw new Error('I don’t recognise "'+toks[i]+'"');
      var b=m[1];if(m[2]&&"RLUDFB".indexOf(b)>=0)b=b.toLowerCase();
      var q=(m[3]||m[5])?2:1;if(m[4])q=-q;out.push([b,q])}return out}
  function apply(st,moves){st=st.map(function(o){return{p:o.p,n:o.n,hp:o.hp,hn:o.hn}});
    moves.forEach(function(mv){var d=M[mv[0]],ax=d[0],ls=d[1],q=d[2]*mv[1];
      st.forEach(function(o){if(ls.indexOf(o.p[ax])>=0){o.p=rot(ax,q,o.p);o.n=rot(ax,q,o.n)}})});return st}
  function key(o){return o.p+"|"+o.n}
  function same(a,b){if(a.length!==b.length)return false;var m={};a.forEach(function(o){m[key(o)]=o.hp+"|"+o.hn});
    for(var i=0;i<b.length;i++){if(m[key(b[i])]!==b[i].hp+"|"+b[i].hn)return false}return true}
  function name(p){var s="",ord=[1,2,0];ord.forEach(function(i){if(p[i]){var n=[0,0,0];n[i]=p[i];s+=FACE[n.join(",")]}});return s}
  function kind(p){var k=Math.abs(p[0])+Math.abs(p[1])+Math.abs(p[2]);return k===3?"c":k===2?"e":k===1?"m":"x"}
  // reference sticker: U/D sticker; for middle-layer edges the F/B sticker
  function refAxis(hp){return hp[1]?1:(hp[2]?2:0)}
  function analyse(moves){
    var st=apply(solved(),moves),where={},oriented={};
    st.forEach(function(o){var hk=o.hp.join(",");where[hk]=o.p;var ra=refAxis(o.hp);
      if(o.hn[ra]!==0){oriented[hk]=(o.n[refAxisSlot(o.p,o.hp)]!==0)}});
    function refAxisSlot(p,hp){return refAxis(p)}
    var res={c:[],e:[],m:[],tw:[],fl:[],par:{}};var seen={};
    Object.keys(where).forEach(function(hk){var hp=hk.split(",").map(Number),k=kind(hp);if(k==="x")return;
      var p=where[hk];if(seen[hk])return;
      if(p.join(",")===hk){seen[hk]=1;if(!oriented[hk]&&k!=="m"){(k==="c"?res.tw:res.fl).push(name(hp))}return}
      var cyc=[],x=hk;while(!seen[x]){seen[x]=1;var xp=x.split(",").map(Number);cyc.push(name(xp)+(cyc.length&&!oriented[prev]?"°":""));var prev=x;x=where[x].join(",")}
      // mark the first element's arrival orientation (piece coming from the last spot)
      if(!oriented[prev])cyc[0]=cyc[0]+"°";
      res[k].push(cyc)});
    ["c","e","m"].forEach(function(k){var sw=0;res[k].forEach(function(c){sw+=c.length-1});res.par[k]=sw%2});
    return{res:res,st:st}}
  function order(moves){var s0=solved(),s=apply(s0,moves);for(var k=1;k<=1260;k++){if(same(s0,s))return k;s=apply(s,moves)}return null}
  function fmt(list){return list.length?list.map(function(c){return"("+c.join(" → ")+")"}).join(" "):"none"}
  var out=document.getElementById("out"),inp=document.getElementById("alg");
  function row(l,v,cls){return'<div class="row"><span class="lbl">'+l+'</span><span class="val'+(cls?" "+cls:"")+'">'+v+'</span></div>'}
  function run(){var v=inp.value.trim();if(!v){out.innerHTML=row("","Type a sequence to see its cycles.");return}
    try{var mv=parse(v),a=analyse(mv).res,o=order(mv),n=0;
      a.c.forEach(function(c){n+=c.length});a.e.forEach(function(c){n+=c.length});
      var h=row("Corners",fmt(a.c))+row("Edges",fmt(a.e));
      if(a.m.length)h+=row("Centres",fmt(a.m)+" (the cube was rotated or a slice moved)");
      h+=row("Twisted",a.tw.length?a.tw.join(", ")+" (in place)":"none")+row("Flipped",a.fl.length?a.fl.join(", ")+" (in place)":"none");
      h+=row("Order",o===null?"over 1260":o+(o===1?" (does nothing)":" repeats to return to solved"));
      var pc=a.par.c,pe=a.par.e;h+=row("Parity","corners "+(pc?"odd":"even")+", edges "+(pe?"odd":"even")+(a.m.length?" (centres moved, so compare after re-orienting)":(pc===pe?" ✓ matching":"")),pc===pe||a.m.length?"good":"");
      var moved=n,tw=a.tw.length+a.fl.length;
      if(!a.m.length&&moved===3&&!tw&&a.c.length+a.e.length===1)h+=row("Verdict","A clean 3-cycle. Use it as a building block.","good");
      out.innerHTML=h}catch(e){out.innerHTML=row("Problem",e.message+". Use letters R L U D F B M E S r l u d f b x y z with ' or 2.","err")}}
  var ex=[["Your scramble","F L' B' R' M U M' L' U E B M U E' R'"],["[R' D' R, U]","R' D' R U R' D R U'"],["[M', U2]","M' U2 M U2"],["Conjugate","U M' U2 M U"],["Ua perm","M2 U M U2 M' U M2"],["Sexy move","R U R' U'"],["Twist pair","R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'"],["Edge flip","M' U M' U M' U2 M U M U M U2"],["T perm","R U R' U' R' F R2 U' R' U' R U R' F'"]];
  var chips=document.getElementById("chips");
  ex.forEach(function(e){var b=document.createElement("button");b.type="button";b.textContent=e[0];b.title=e[1];
    b.addEventListener("click",function(){inp.value=e[1];run()});chips.appendChild(b)});
  inp.addEventListener("input",run);run();
})();
</script>

```
