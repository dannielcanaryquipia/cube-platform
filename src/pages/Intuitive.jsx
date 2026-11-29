import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@astryxdesign/core/Icon";
import { List, X } from "@phosphor-icons/react";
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

function ChapterList({ active, onPick }) {
  return (
    <nav className="chapnav__list" aria-label="Chapters">
      {chapters.map((ch) => (
        <button
          key={ch.id} type="button"
          className={`chapnav__item${active === ch.id ? " is-active" : ""}`}
          aria-current={active === ch.id ? "true" : undefined}
          onClick={() => onPick(ch.id)}
        >
          <span className="chapnav__num">{ch.num}</span>
          <span className="chapnav__title">{ch.title}</span>
        </button>
      ))}
    </nav>
  );
}

export default function Intuitive() {
  const [active, setActive] = useState(chapters[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef(null);

  const jump = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true }); // sections carry tabindex=-1 for keyboard users
  }, []);

  const pickFromMenu = useCallback((id) => { setMenuOpen(false); jump(id); }, [jump]);

  // Scroll-spy (IntersectionObserver fallback — the native scroll-target-group /
  // :target-current path needs #fragment links, which HashRouter would hijack).
  // Mirrors the visible chapter onto aria-current + the rail/trigger highlight.
  useEffect(() => {
    const sections = chapters.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      setActive(visible[0].target.id);
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Drive the native <dialog> imperatively (React doesn't own dialog openness).
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (menuOpen && !d.open) d.showModal();
    else if (!menuOpen && d.open) d.close();
  }, [menuOpen]);

  const current = chapters.find((c) => c.id === active) || chapters[0];

  return (
    <div className="intuitive">
      <header className="intuitive__header">
        <p className="eyebrow">{header.eyebrow}</p>
        <h1 className="page-title">{header.title}</h1>
        <p className="lede">{renderInline(header.lede)}</p>
      </header>

      <div className="intuitive__layout">
        <main className="intuitive__main">
          {/* Mobile: a menu button that opens the chapter drawer (shows where you are). */}
          <button
            type="button" className="chapnav-trigger"
            aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="chapter-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <Icon icon={List} size="sm" aria-hidden="true" />
            <span>Chapters</span>
            <span className="chapnav-trigger__cur"><b>{current.num}</b> {current.title}</span>
          </button>

          {chapters.map((ch) => (
            <section key={ch.id} id={ch.id} className="chapter" tabIndex={-1} aria-labelledby={`${ch.id}-h`}>
              <div className="chapter__head">
                <span className="chapter__num">{ch.num}</span>
                <h2 id={`${ch.id}-h`}>{ch.title}</h2>
              </div>
              {ch.blocks.map((b, i) => <Block key={i} block={b} />)}
            </section>
          ))}
          <footer className="intuitive__footer">{footer}</footer>
        </main>

        {/* Desktop: a pinned chapter rail on the right. */}
        <aside className="chapnav" aria-label="Chapters">
          <p className="chapnav__label" aria-hidden="true">Chapters</p>
          <ChapterList active={active} onPick={jump} />
        </aside>
      </div>

      {/* Mobile chapter drawer. Modal <dialog> → native inert/focus/Escape. */}
      <dialog
        ref={dialogRef} id="chapter-drawer" className="chapdrawer" aria-label="Chapters"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setMenuOpen(false); }}
      >
        <div className="chapdrawer__sheet">
          <div className="chapdrawer__head">
            <span>Chapters</span>
            <button type="button" className="chapdrawer__close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <Icon icon={X} size="sm" aria-hidden="true" />
            </button>
          </div>
          <ChapterList active={active} onPick={pickFromMenu} />
        </div>
      </dialog>
    </div>
  );
}
