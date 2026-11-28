import { useState } from "react";
import { Icon } from "@astryxdesign/core/Icon";
import { Play, X } from "@phosphor-icons/react";
import CubePlayer from "./CubePlayer.jsx";

// A monospace algorithm line. When `play` is set, a "Play on 3D cube" button
// expands the site's 3D player inline, starting from a SOLVED cube and applying
// the moves, so learners watch which pieces move. `moves` is the plain-move
// sequence for the player; `display` is what the reader sees (may be shorthand).
//
// variant "big"  -> the full-width .algbig line used in the lesson body
// variant "chip" -> a compact inline chip, used inside table cells
export default function AlgLine({ display, moves, play = false, variant = "big", label }) {
  const [open, setOpen] = useState(false);
  const seq = moves || display;

  if (!play) {
    return variant === "chip"
      ? <code className="ialg">{display}</code>
      : <p className="algbig">{display}</p>;
  }

  const button = (
    <button
      type="button"
      className={`alg-play ${variant === "chip" ? "alg-play--chip" : ""}`}
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
    >
      <Icon icon={open ? X : Play} size="sm" weight="fill" aria-hidden="true" />
      {open ? "Hide 3D cube" : "Play on 3D cube"}
    </button>
  );

  return (
    <div className={variant === "chip" ? "alg-playable alg-playable--chip" : "alg-playable"}>
      <div className="alg-playable__row">
        {variant === "chip" ? <code className="ialg">{display}</code> : <p className="algbig">{display}</p>}
        {button}
      </div>
      {open && (
        <div className="alg-playable__stage">
          {label && <p className="alg-playable__label">{label}</p>}
          <CubePlayer key={seq} alg={seq} anchor="start" stickering="full" />
        </div>
      )}
    </div>
  );
}
