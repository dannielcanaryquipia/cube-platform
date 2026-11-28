import { useCallback } from "react";
import { chapters, header, footer } from "../data/intuitive.js";
import { renderInline } from "../components/InlineText.jsx";
import AlgLine from "../components/AlgLine.jsx";
import TryOnCube from "../components/TryOnCube.jsx";
import UFaceCycles from "../components/UFaceCycles.jsx";
import CycleLab from "../components/CycleLab.jsx";
import CubePlayer from "../components/CubePlayer.jsx";
import PermutationCircles from "../components/PermutationCircles.jsx";
import PermutationMandala from "../components/PermutationMandala.jsx";

function TableCell({ cell, as: Cell }) {
  if (cell && typeof cell === "object" && cell.alg) {
    return <Cell><AlgLine display={cell.alg} moves={cell.moves || cell.alg} play variant="chip" /></Cell>;
  }
  return <Cell>{renderInline(cell)}</Cell>;
}

function Block({ block }) {
  switch (block.type) {
    case "p": return <p>{renderInline(block.text)}</p>;
    case "big": return <p className="lab-big">{block.text}</p>;
    case "cyc": return <p className="cyc">{renderInline(block.text)}</p>;
    case "h3": return <h3>{renderInline(block.text)}</h3>;
    case "key": return <div className="key">{renderInline(block.text)}</div>;
    case "box": return <div className="box">{block.blocks.map((b, i) => <Block key={i} block={b} />)}</div>;
    case "alg": return <AlgLine display={block.display} moves={block.moves} play={block.play} label={block.label} />;
    case "ol": return <ol className="recipe">{block.items.map((it, i) => <li key={i}>{renderInline(it)}</li>)}</ol>;
    case "try": return <TryOnCube items={block.items} answer={block.answer} />;
    case "lab": return <CycleLab />;
    case "cube":
      return (
        <figure className="fig-cube">
          <CubePlayer key={block.moves} alg={block.moves} anchor="start" stickering="full" autoLoop compact />
          {block.caption && <figcaption className="cyc">{renderInline(block.caption)}</figcaption>}
        </figure>
      );
    case "circles":
      return (
        <figure className="fig-circles">
          <PermutationCircles />
          {block.caption && <figcaption className="cyc">{renderInline(block.caption)}</figcaption>}
        </figure>
      );
    case "mandala":
      return (
        <figure className="fig-mandala">
          <PermutationMandala alg={block.moves} initialSpeed={block.speed || 1} />
          {block.caption && <figcaption className="cyc">{renderInline(block.caption)}</figcaption>}
        </figure>
      );
    case "figure":
      return (
        <div className="fig">
          <UFaceCycles />
          <div className="fig__cap">{block.caption.map((b, i) => <Block key={i} block={b} />)}</div>
        </div>
      );
    case "table":
      return (
        <div className="tablewrap">
          <table>
            <thead><tr>{block.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>{row.map((cell, c) => <TableCell key={c} cell={cell} as={c === 0 ? "th" : "td"} />)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default: return null;
  }
}

export default function Intuitive() {
  const jump = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Move focus for keyboard users without re-scrolling.
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }, []);

  return (
    <div className="intuitive">
      <header className="intuitive__header">
        <p className="eyebrow">{header.eyebrow}</p>
        <h1 className="page-title">{header.title}</h1>
        <p className="lede">{renderInline(header.lede)}</p>
      </header>

      <nav className="toc" aria-label="Chapters">
        {chapters.map((ch) => (
          <button key={ch.id} type="button" className="toc__item" onClick={() => jump(ch.id)}>
            <span className="toc__num">{ch.num}</span>
            <span className="toc__title">{ch.title}</span>
          </button>
        ))}
      </nav>

      {chapters.map((ch) => (
        <section key={ch.id} id={ch.id} className="chapter" aria-labelledby={`${ch.id}-h`}>
          <div className="chapter__head">
            <span className="chapter__num">{ch.num}</span>
            <h2 id={`${ch.id}-h`}>{ch.title}</h2>
          </div>
          {ch.blocks.map((b, i) => <Block key={i} block={b} />)}
        </section>
      ))}

      <footer className="intuitive__footer">{footer}</footer>
    </div>
  );
}
