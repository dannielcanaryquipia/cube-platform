import { useMemo, useState } from "react";
import { Icon } from "@astryxdesign/core/Icon";
import { Play, X } from "@phosphor-icons/react";
import { describe, parse } from "../lib/permutation.js";
import { LAB_EXAMPLES, LAB_DEFAULT } from "../data/intuitive.js";
import CubePlayer from "./CubePlayer.jsx";

// Rebuild a clean plain-move string the 3D player can take (drops brackets,
// commas and the ° shorthand that may be in free-form input).
function toPlainMoves(str) {
  try {
    return parse(str).map(([b, q]) => b + (Math.abs(q) === 2 ? "2" : q === -1 ? "'" : "")).join(" ");
  } catch {
    return null;
  }
}

function Row({ label, value, cls }) {
  return (
    <div className="lab-row">
      <span className="lab-row__lbl">{label}</span>
      <span className={`lab-row__val${cls ? " " + cls : ""}`}>{value}</span>
    </div>
  );
}

export default function CycleLab() {
  const [value, setValue] = useState(LAB_DEFAULT);
  const [open, setOpen] = useState(false);
  const result = useMemo(() => describe(value), [value]);
  const playAlg = useMemo(() => toPlainMoves(value), [value]);

  const set = (v) => { setValue(v); setOpen(false); };

  let body;
  if (result.empty) {
    body = <Row label="" value="Type a sequence to see its cycles." />;
  } else if (result.error) {
    body = <Row label="Problem" cls="err" value={`${result.error}. Use letters R L U D F B M E S r l u d f b x y z with ' or 2.`} />;
  } else {
    const { corners, edges, centres, twisted, flipped, order, parity, cleanCycle } = result;
    const pc = parity.corners, pe = parity.edges, cm = parity.centresMoved;
    const parityText = `corners ${pc ? "odd" : "even"}, edges ${pe ? "odd" : "even"}` +
      (cm ? " (centres moved, so compare after re-orienting)" : (pc === pe ? " ✓ matching" : ""));
    const orderText = order === null
      ? "over 1260"
      : order + (order === 1 ? " (does nothing)" : " repeats to return to solved");
    body = (
      <>
        <Row label="Corners" value={corners} />
        <Row label="Edges" value={edges} />
        {centres && <Row label="Centres" value={`${centres} (the cube was rotated or a slice moved)`} />}
        <Row label="Twisted" value={twisted.length ? `${twisted.join(", ")} (in place)` : "none"} />
        <Row label="Flipped" value={flipped.length ? `${flipped.join(", ")} (in place)` : "none"} />
        <Row label="Order" value={orderText} />
        <Row label="Parity" value={parityText} cls={pc === pe || cm ? "good" : ""} />
        {cleanCycle && <Row label="Verdict" value="A clean 3-cycle. Use it as a building block." cls="good" />}
      </>
    );
  }

  return (
    <div className="lab">
      <div className="lab__panel">
        <label htmlFor="lab-alg" className="eyebrow">Sequence</label>
        <input
          id="lab-alg" className="lab__input" type="text" autoComplete="off" spellCheck="false"
          value={value} onChange={(e) => set(e.target.value)}
        />
        <div className="lab__chips">
          {LAB_EXAMPLES.map(([label, seq]) => (
            <button key={label} type="button" className="lab__chip" title={seq} onClick={() => set(seq)}>{label}</button>
          ))}
        </div>
        <div className="lab__out" aria-live="polite">{body}</div>
        <button
          type="button" className="alg-play" aria-expanded={open}
          disabled={!playAlg} onClick={() => setOpen((v) => !v)}
        >
          <Icon icon={open ? X : Play} size="sm" weight="fill" aria-hidden="true" />
          {open ? "Hide 3D cube" : "Play on 3D cube"}
        </button>
        {open && playAlg && (
          <div className="alg-playable__stage">
            <CubePlayer key={playAlg} alg={playAlg} anchor="start" stickering="full" />
          </div>
        )}
      </div>
    </div>
  );
}
