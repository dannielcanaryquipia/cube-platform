// Tests for src/lib/permutation.js — the Cycle-lab engine behind the
// "Cube Without Algorithms" lesson. Vectors come straight from the prompt /
// published lesson; each was checked with the sticker simulator.
//
// Run via `npm run verify` (which chains this after verify.mjs) or directly:
//   node scripts/verify-permutation.mjs
import { parse, analyse, order, format, describe } from "../src/lib/permutation.js";

let failures = 0;
function check(label, got, want) {
  const ok = got === want;
  if (!ok) { failures++; console.log("FAIL", label, "\n  got : ", got, "\n  want:", want); }
  return ok;
}
function pieces(list) {
  // flatten formatted cycles into a sorted set of piece names, stripping ° marks
  return list.flat().map((s) => s.replace(/°/g, "")).sort().join(",");
}

// --- exact-format vectors: corners / edges / order all pinned ------------------
const exact = [
  ["R' D' R U R' D R U'", "(DFR° → UFR° → UBR)", "none", 3],
  ["L D L' U' L D' L' U", "(DFL° → UFL° → UBL)", "none", 3],
  ["U R' D' R U' R' D R", "(DFR° → UBR° → UFR)", "none", 3],
  ["M' U2 M U2", "none", "(DF → UB → UF)", 3],
  ["M U2 M' U2", "none", "(DB → UF → UB)", 3],
  ["U M' U2 M U", "none", "(UL → UR → DF)", 3],
  ["M2 U M U2 M' U M2", "none", "(UL → UF → UR)", 3],
];
for (const [alg, corners, edges, ord] of exact) {
  const d = describe(alg);
  check(`${alg} corners`, d.corners, corners);
  check(`${alg} edges`, d.edges, edges);
  check(`${alg} order`, d.order, ord);
}

// --- looser vectors: order + the set of pieces in each cycle -------------------
function cycleSet(alg) {
  const { res } = analyse(parse(alg));
  return { corners: pieces(res.c), edges: pieces(res.e), order: order(parse(alg)) };
}
{
  const r = cycleSet("R' D' R U' R' D R U"); // [R' D' R, U'] → UFL, DFR, UFR
  check("[R' D' R,U'] corners set", r.corners, "DFR,UFL,UFR");
  check("[R' D' R,U'] edges set", r.edges, "");
  check("[R' D' R,U'] order", r.order, 3);
}
{
  const r = cycleSet("R' D' R U2 R' D R U2"); // [R' D' R, U2] → UBL, DFR, UFR
  check("[R' D' R,U2] corners set", r.corners, "DFR,UBL,UFR");
  check("[R' D' R,U2] edges set", r.edges, "");
  check("[R' D' R,U2] order", r.order, 3);
}

// --- R U R' U' : two 2-cycles of corners + a 3-cycle of edges, order 6 ---------
{
  const d = describe("R U R' U'");
  check("R U R' U' corners", d.corners, "(UBL → UBR°) (DFR° → UFR°)");
  check("R U R' U' edges", d.edges, "(UB → FR → UR)");
  check("R U R' U' order", d.order, 6);
}

// --- plain-move orders ----------------------------------------------------------
check("R U order", order(parse("R U")), 105);
check("R order", order(parse("R")), 4);

// --- twists / flips in place ----------------------------------------------------
{
  const d = describe("R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'");
  check("twist-pair corners", d.corners, "none");
  check("twist-pair edges", d.edges, "none");
  check("twist-pair twisted", d.twisted.slice().sort().join(","), "UBR,UFR");
  check("twist-pair order", d.order, 3);
}
{
  const d = describe("M' U M' U M' U2 M U M U M U2");
  check("edge-flip corners", d.corners, "none");
  check("edge-flip edges", d.edges, "none");
  check("edge-flip flipped", d.flipped.slice().sort().join(","), "UB,UF");
  check("edge-flip order", d.order, 2);
}

// --- T perm: parity odd/odd, 2-cycle corners + 2-cycle edges, order 2 ----------
{
  const d = describe("R U R' U' R' F R2 U' R' U' R U R' F'");
  check("T perm corners", d.corners, "(UBR → UFR)");
  check("T perm edges", d.edges, "(UL → UR)");
  check("T perm parity corners", d.parity.corners, 1);
  check("T perm parity edges", d.parity.edges, 1);
  check("T perm order", d.order, 2);
}

// --- the scramble: 7-cycle corners, 12-cycle edges, DBL twisted, centres cycle --
{
  const alg = "F L' B' R' M U M' L' U E B M U E' R'";
  const { res } = analyse(parse(alg));
  check("scramble corner cycles count", res.c.length, 1);
  check("scramble corner cycle length", res.c[0].length, 7);
  check("scramble edge cycles count", res.e.length, 1);
  check("scramble edge cycle length", res.e[0].length, 12);
  check("scramble twisted", res.tw.slice().sort().join(","), "DBL");
  check("scramble centres", format(res.m), "(L → D → R → U)");
  check("scramble order", order(parse(alg)), 84);
}

// --- parser coverage ------------------------------------------------------------
check("parse R R' R2 R2'", JSON.stringify(parse("R R' R2 R2'")), JSON.stringify([["R", 1], ["R", -1], ["R", 2], ["R", -2]]));
check("parse Rw == r", JSON.stringify(parse("Rw")), JSON.stringify([["r", 1]]));
check("parse x y z", JSON.stringify(parse("x y z")), JSON.stringify([["x", 1], ["y", 1], ["z", 1]]));
check("parse M E S", JSON.stringify(parse("M E S")), JSON.stringify([["M", 1], ["E", 1], ["S", 1]]));
check("parse lower wide r l u d f b", JSON.stringify(parse("r l u d f b")), JSON.stringify([["r", 1], ["l", 1], ["u", 1], ["d", 1], ["f", 1], ["b", 1]]));
check("parse ignores brackets/commas", JSON.stringify(parse("[R' D' R, U]")), JSON.stringify([["R", -1], ["D", -1], ["R", 1], ["U", 1]]));
// rejects unknown tokens with a readable message
{
  let msg = null;
  try { parse("R Q U"); } catch (e) { msg = e.message; }
  check("parse rejects unknown token", msg && msg.includes("Q") && /recognise/i.test(msg) ? true : msg, true);
}

// --- the 43-quintillion fact (BigInt) ------------------------------------------
{
  const fact = (n) => { let r = 1n; for (let i = 2n; i <= n; i++) r *= i; return r; };
  const total = fact(8n) * (3n ** 7n) * fact(12n) * (2n ** 11n) / 2n;
  check("43 quintillion", total.toString(), "43252003274489856000");
}

console.log(failures === 0
  ? "permutation: all checks passed"
  : `permutation: ${failures} check(s) FAILED`);
process.exit(failures ? 1 : 0);
