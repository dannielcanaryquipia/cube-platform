import { VStack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Link, useSearchParams } from "react-router-dom";
import { SETS } from "../data/sets.js";
import { matchCase } from "../lib/search.js";
import { INTUITIVE_SEARCH } from "../data/intuitive.js";
import { MANDALA_SEARCH } from "../data/mandala.js";
import CaseGrid from "../components/CaseGrid.jsx";

const norm = (s) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim();
function matchKeywords(q, keywords) {
  const n = norm(q);
  if (n.length < 2) return false;
  return keywords.some((k) => k.includes(n) || n.includes(k));
}

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const results = SETS.map((s) => ({ s, cases: s.cases.map((c) => ({ ...c, set: s })).filter((c) => matchCase(c, q)) })).filter((r) => r.cases.length);
  const total = results.reduce((n, r) => n + r.cases.length, 0);
  const showIntuitive = matchKeywords(q, INTUITIVE_SEARCH);
  const showMandala = matchKeywords(q, MANDALA_SEARCH);
  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Heading level={1}>{q ? <>Results for “{q}”</> : "All algorithms"}</Heading>
        <Text type="body" color="secondary">{total} case{total === 1 ? "" : "s"}. Search by name (OLL 27, Jb), shape (fish, headlights), group (corner in slot) or alg text (R U R' U').</Text>
      </VStack>
      {showIntuitive && (
        <VStack gap={2}>
          <Heading level={2}>Lesson</Heading>
          <Link to="/intuitive" className="lesson-hit">
            <Text weight="bold">Cube Without Algorithms</Text>
            <Text type="body" color="secondary">Cycles, inverses, conjugates, commutators, parity and the interactive Cycle lab.</Text>
          </Link>
        </VStack>
      )}
      {showMandala && (
        <VStack gap={2}>
          <Heading level={2}>Simulator</Heading>
          <Link to="/mandala" className="lesson-hit">
            <Text weight="bold">Permutation Mandala</Text>
            <Text type="body" color="secondary">Interactive 9-circle mandala simulator with complete notation, lines, circles, and movement legend.</Text>
          </Link>
        </VStack>
      )}
      {results.length === 0 && !showIntuitive && !showMandala && <CaseGrid cases={[]} />}
      {results.map(({ s, cases }) => (
        <VStack key={s.id} gap={2}>
          <Heading level={2}>{s.title} <Text as="span" color="secondary">{cases.length}</Text></Heading>
          <CaseGrid cases={cases} />
        </VStack>
      ))}
    </VStack>
  );
}
