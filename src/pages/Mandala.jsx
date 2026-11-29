import { useEffect, useMemo, useState } from "react";
import { VStack } from "@astryxdesign/core/Stack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Icon } from "@astryxdesign/core/Icon";
import { ArrowCounterClockwise, Play } from "@phosphor-icons/react";
import PermutationMandala, { circlesForBase } from "../components/PermutationMandala.jsx";
import { MANDALA_FAMILIES, MOVE_NOTATION, MODIFIERS, MANDALA_LEGENDS, MANDALA_MATH, MOVE_EXPLORER, PRESETS } from "../data/mandala.js";
import { parse, describe } from "../lib/permutation.js";

function MoveChip({ base, active, onPick }) {
  return (
    <button
      type="button"
      className={`mtile mandala-legend__chip${active ? " mtile--on" : ""}`}
      onClick={() => onPick(base)}
      onMouseEnter={() => onPick(base)}
      onFocus={() => onPick(base)}
    >
      <span className="mtile__m">{base}</span>
    </button>
  );
}

function CircleBadge({ base }) {
  const circles = circlesForBase(base);
  if (!circles.length) return <span className="mandala-badge">—</span>;
  const family = ["x", "y", "z"];
  const radius = ["inner (-1)", "middle (0)", "outer (+1)"];
  return (
    <span className="mandala-badge">
      {circles.map(([si, ri], i) => (
        <span key={`${si}-${ri}`} className="mandala-badge__item">
          {i > 0 ? " + " : ""}{family[si]} {radius[ri]}
        </span>
      ))}
    </span>
  );
}

function baseOf(token) {
  if (!token) return "";
  const b = token[0];
  if (b === b.toLowerCase() && "rludfbxyz".includes(b)) return b;
  return b.toUpperCase();
}

function modifierOf(token) {
  if (!token) return "(none)";
  if (token.includes("'") || token.includes("’")) return "'";
  if (token.includes("2")) return "2";
  return "(none)";
}

export default function Mandala() {
  const [alg, setAlg] = useState(PRESETS[0].alg);
  const [draft, setDraft] = useState(PRESETS[0].alg);
  const [highlightBase, setHighlightBase] = useState("R");
  const [error, setError] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [explorerMode, setExplorerMode] = useState("replace");

  const tokens = useMemo(() => alg.trim().split(/\s+/).filter(Boolean), [alg]);
  const activeToken = tokens[Math.min(stepIndex, Math.max(tokens.length - 1, 0))] || "";
  const activeBase = baseOf(activeToken) || highlightBase;
  const activeMod = modifierOf(activeToken);
  const activeCircles = useMemo(() => circlesForBase(activeBase), [activeBase]);

  useEffect(() => {
    const t = tokens[Math.min(stepIndex, Math.max(tokens.length - 1, 0))];
    if (t) setHighlightBase(baseOf(t));
  }, [stepIndex, tokens]);

  const analysis = useMemo(() => {
    try {
      parse(alg);
      return describe(alg);
    } catch (e) {
      return { error: e.message };
    }
  }, [alg]);

  const applyAlg = (next) => {
    const v = (next || "").trim();
    if (!v) return;
    try {
      parse(v);
      setError("");
      setAlg(v);
      setDraft(v);
      setStepIndex(0);
      const first = v.split(/\s+/).find(Boolean);
      if (first) setHighlightBase(baseOf(first));
    } catch (e) {
      setError(e.message);
    }
  };

  const playMove = (token) => {
    setHighlightBase(baseOf(token));
    if (explorerMode === "append" && alg.trim()) {
      applyAlg(`${alg.trim()} ${token}`);
    } else {
      applyAlg(token);
    }
  };

  const familyName = ["x", "y", "z"];
  const radiusName = ["inner (−1)", "middle (0)", "outer (+1)"];

  return (
    <VStack gap={4} className="mandala-page">
      <VStack gap={2}>
        <Heading level={1}>Mandala <Text as="span" color="secondary">Permutation simulator</Text></Heading>
        <Text type="body" color="secondary">
          Dive into the 9-circle permutation mandala: every dot is a sticker, every circle is a layer path, and every move sweeps colors around the active circle. Use the simulator to see how notation, circle geometry, and cube permutations connect.
        </Text>
      </VStack>

      <Grid columns={{ minWidth: 300, max: 2 }} gap={3} className="mandala-page__sim bento-list">
        <GridSpan columns="full">
          <VStack gap={3} className="bento-cell">
            <HStack gap={2} wrap="wrap" align="end" className="mandala-page__controls">
              <div className="mandala-page__input">
                <TextInput label="Algorithm / scramble" value={draft} onChange={(v) => { setDraft(v); setError(""); }} />
              </div>
              <Button label="Play" variant="primary" size="sm" icon={<Icon icon={Play} size="sm" weight="fill" />} onClick={() => applyAlg(draft)} />
              <Button label="Reset" variant="secondary" size="sm" icon={<Icon icon={ArrowCounterClockwise} size="sm" />} onClick={() => applyAlg(PRESETS[0].alg)} />
            </HStack>
            {error && <Text type="body" className="mandala-page__error">{error}</Text>}
            <HStack gap={1.5} wrap="wrap" className="chips chips--scroll">
              {PRESETS.map((p) => (
                <Button
                  key={p.label}
                  label={p.label}
                  variant={alg === p.alg ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => applyAlg(p.alg)}
                  title={p.note}
                />
              ))}
            </HStack>
            <Text type="caption" color="secondary">
              Preset: {PRESETS.find((p) => p.alg === alg)?.note || "Custom algorithm. Use standard notation: R L U D F B, M E S, r l u d f b, x y z, with ' and 2."}
            </Text>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell mandala-page__stage">
            <PermutationMandala
              alg={alg}
              initialSpeed={1}
              cubeCompact={false}
              showSequence={true}
              highlightBase={highlightBase}
              onIndexChange={setStepIndex}
              className="mandala-page__mandala"
            />
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>Active simulation detail</Heading>
            <Grid columns={{ minWidth: 220, max: 4 }} gap={2}>
              <VStack gap={1}>
                <Text weight="bold">Current move</Text>
                <Text type="body" color="secondary" className="mandala-page__mono">{activeToken || "—"} (step {Math.min(stepIndex, tokens.length)} / {tokens.length})</Text>
              </VStack>
              <VStack gap={1}>
                <Text weight="bold">Active base / modifier</Text>
                <Text type="body" color="secondary" className="mandala-page__mono">{activeBase || "—"} · {activeMod}</Text>
              </VStack>
              <VStack gap={1}>
                <Text weight="bold">Affected circle(s)</Text>
                <Text type="body" color="secondary"><CircleBadge base={activeBase} /></Text>
              </VStack>
              <VStack gap={1}>
                <Text weight="bold">Movement</Text>
                <Text type="body" color="secondary">
                  {activeMod === "'" ? "Counter-clockwise quarter arc." : activeMod === "2" ? "Half-turn (180°) arc." : "Clockwise quarter arc."}
                </Text>
              </VStack>
            </Grid>
            <HStack gap={1} wrap="wrap">
              {activeCircles.map(([si, ri]) => (
                <span key={`${si}-${ri}`} className="mandala-badge">
                  <span className="mandala-badge__item">{familyName[si]} family · {radiusName[ri]}</span>
                </span>
              ))}
            </HStack>
            <Text type="caption" color="secondary">
              The highlighted dashed circle(s) show the active layer path. Dots keep their home-face color; animation moves them to the exact crossing computed from the cube state.
            </Text>
          </VStack>
        </GridSpan>

        <GridSpan columns="full">
          <VStack gap={2} className="bento-cell">
            <Heading level={2}>Current move analysis</Heading>
            {analysis.error ? (
              <Text type="body" color="secondary">{analysis.error}</Text>
            ) : analysis.empty ? (
              <Text type="body" color="secondary">Enter an algorithm to see its cycle analysis.</Text>
            ) : (
              <Grid columns={{ minWidth: 220, max: 3 }} gap={2}>
                <VStack gap={1}>
                  <Text weight="bold">Corners</Text>
                  <Text type="body" color="secondary" className="mandala-page__mono">{analysis.corners}</Text>
                </VStack>
                <VStack gap={1}>
                  <Text weight="bold">Edges</Text>
                  <Text type="body" color="secondary" className="mandala-page__mono">{analysis.edges}</Text>
                </VStack>
                <VStack gap={1}>
                  <Text weight="bold">Order / parity</Text>
                  <Text type="body" color="secondary" className="mandala-page__mono">
                    order {analysis.order ?? "—"} · corners {analysis.parity?.corners ? "odd" : "even"} · edges {analysis.parity?.edges ? "odd" : "even"}
                  </Text>
                </VStack>
              </Grid>
            )}
          </VStack>
        </GridSpan>
      </Grid>

      <VStack gap={3}>
        <Heading level={2}>Try any move</Heading>
        <Text type="body" color="secondary">
          Click a move to simulate it directly on the mandala. Use Replace to watch one move at a time, or Append to build a sequence and see how colors keep moving across circles.
        </Text>
        <HStack gap={1.5} wrap="wrap">
          <Button label="Replace" variant={explorerMode === "replace" ? "primary" : "secondary"} size="sm" onClick={() => setExplorerMode("replace")} />
          <Button label="Append" variant={explorerMode === "append" ? "primary" : "secondary"} size="sm" onClick={() => setExplorerMode("append")} />
        </HStack>
        <Grid columns={{ minWidth: 260, max: 2 }} gap={2} className="bento-list">
          {MOVE_EXPLORER.map((group) => (
            <VStack key={group.id} gap={2} className="bento-cell">
              <Heading level={3}>{group.label} moves</Heading>
              <HStack gap={1} wrap="wrap">
                {group.moves.map((m) => (
                  <Button
                    key={m}
                    label={m}
                    variant={alg === m ? "primary" : "secondary"}
                    size="sm"
                    onClick={() => playMove(m)}
                  />
                ))}
              </HStack>
            </VStack>
          ))}
        </Grid>
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>Mathematical display</Heading>
        <Text type="body" color="secondary">
          The mandala is not decorative: each sticker position is computed from cube coordinates, layer circles, and circle intersections. These are the core mappings used by the simulator.
        </Text>
        <Grid columns={{ minWidth: 260, max: 2 }} gap={2} className="bento-list">
          {MANDALA_MATH.map((m) => (
            <VStack key={m.id} gap={2} className="bento-cell">
              <Heading level={3}>{m.title}</Heading>
              <Text type="body" className="mandala-page__mono">{m.formula}</Text>
              <VStack as="ul" gap={1} className="mandala-page__list">
                {m.details.map((d) => <li key={d}><Text type="body" color="secondary">{d}</Text></li>)}
              </VStack>
            </VStack>
          ))}
        </Grid>
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>Lines, circles, and crossings</Heading>
        <Grid columns={{ minWidth: 260, max: 3 }} gap={2} className="bento-list">
          {MANDALA_LEGENDS.map((section) => (
            <VStack key={section.id} gap={2} className="bento-cell">
              <Heading level={3}>{section.title}</Heading>
              <VStack as="ul" gap={1} className="mandala-page__list">
                {section.points.map((p) => <li key={p}><Text type="body" color="secondary">{p}</Text></li>)}
              </VStack>
            </VStack>
          ))}
        </Grid>
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>The 9 circles by family</Heading>
        <Text type="body" color="secondary">
          Hover or tap a move to highlight its circle on the mandala. The nine circles are three families of three concentric circles; each circle is one layer path.
        </Text>
        <Grid columns={{ minWidth: 280, max: 3 }} gap={2} className="bento-list">
          {MANDALA_FAMILIES.map((family) => (
            <VStack key={family.id} gap={2} className="bento-cell">
              <Heading level={3}>{family.label}</Heading>
              <Text type="caption" color="secondary">Centre: {family.centreLabel} · layers: {family.colorHint}</Text>
              <Text type="body" color="secondary">{family.description}</Text>
              <VStack gap={1.5}>
                {family.circles.map((c) => (
                  <button
                    key={c.base}
                    type="button"
                    className={`mandala-circle-row${highlightBase === c.base ? " is-active" : ""}`}
                    onMouseEnter={() => setHighlightBase(c.base)}
                    onFocus={() => setHighlightBase(c.base)}
                    onClick={() => setHighlightBase(c.base)}
                  >
                    <span className="mandala-circle-row__base">{c.base}</span>
                    <span className="mandala-circle-row__body">
                      <Text as="span" weight="bold">{c.name}</Text>
                      <Text as="span" type="caption" color="secondary">layer {c.layer} · {c.radius}</Text>
                      <Text as="span" type="caption" color="secondary">{c.detail}</Text>
                    </span>
                  </button>
                ))}
              </VStack>
            </VStack>
          ))}
        </Grid>
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>Complete move notation</Heading>
        <Text type="body" color="secondary">
          Every notation maps to a circle (or circles) on the mandala. Modifiers change direction, not which circle is active.
        </Text>
        <Grid columns={{ minWidth: 220, max: 3 }} gap={2} className="bento-list">
          {MODIFIERS.map((m) => (
            <VStack key={m.symbol} gap={1} className="bento-cell">
              <Text weight="bold"><span className="mandala-page__mono">{m.symbol}</span> — {m.name}</Text>
              <Text type="body" color="secondary">{m.detail}</Text>
            </VStack>
          ))}
        </Grid>
        <VStack gap={2} className="bento-list">
          {MOVE_NOTATION.map((group) => (
            <VStack key={group.id} gap={2} className="bento-cell">
              <Heading level={3}>{group.title}</Heading>
              <Text type="body" color="secondary">{group.summary}</Text>
              <div className="mandala-table-wrap">
                <table className="mandala-table">
                  <thead>
                    <tr>
                      <th>Move</th>
                      <th>Meaning</th>
                      <th>Circle(s)</th>
                      <th>Direction / detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.items.map((item) => (
                      <tr
                        key={item.base}
                        className={highlightBase === item.base ? "is-active" : ""}
                        onMouseEnter={() => setHighlightBase(item.base)}
                        onFocus={() => setHighlightBase(item.base)}
                        onClick={() => setHighlightBase(item.base)}
                        tabIndex={0}
                      >
                        <td><span className="mandala-page__mono">{item.token}</span></td>
                        <td>{item.meaning}</td>
                        <td><CircleBadge base={item.base} /></td>
                        <td>{item.direction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </VStack>
          ))}
        </VStack>
      </VStack>

      <VStack gap={3}>
        <Heading level={2}>Quick circle picker</Heading>
        <Text type="body" color="secondary">Tap any base move to highlight its active circle on the simulator above.</Text>
        <HStack gap={1.5} wrap="wrap">
          {MANDALA_FAMILIES.flatMap((f) => f.circles).map((c) => (
            <MoveChip key={c.base} base={c.base} active={highlightBase === c.base} onPick={setHighlightBase} />
          ))}
          {["x", "y", "z", "r", "u", "f"].map((b) => (
            <MoveChip key={b} base={b} active={highlightBase === b} onPick={setHighlightBase} />
          ))}
        </HStack>
        <Text type="caption" color="secondary">
          Selected: <span className="mandala-page__mono">{highlightBase}</span> → <CircleBadge base={highlightBase} />
        </Text>
      </VStack>
    </VStack>
  );
}
