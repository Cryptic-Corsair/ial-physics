import type { UnitCode } from "./types";
import { UNITS } from "./units";
import { fmtPlain } from "@/components/club/format";

/* ═══════════════════════════════════════════════════════════════
   IAL PHYSICS · search index
   Course topics are derived from UNITS; independent learning pages
   can join the same search surface without becoming revision notes.
   ═══════════════════════════════════════════════════════════════ */

export interface SearchRow {
  kind: "topic" | "page";
  href?: string;
  unit: UnitCode;
  unitMain: string;
  topicId: string;
  label: string;
  title: string;
  summary: string;
  minutes: number;
  hay: string;
}

export const TOPIC_SEARCH_INDEX: SearchRow[] = UNITS.flatMap((u) =>
  u.topics.map((t) => {
    const title = fmtPlain(t.title);
    const summary = fmtPlain(t.summary);
    return {
      kind: "topic" as const,
      unit: u.code,
      unitMain: u.candy.main,
      topicId: t.id,
      label: t.label,
      title,
      summary,
      minutes: t.minutes,
      hay: `${u.code} ${u.title} ${u.shortTitle} ${t.label} ${title} ${summary}`.toLowerCase(),
    };
  })
);

export const ALTERNATE_PAGE_SEARCH_ROWS: SearchRow[] = [
  {
    kind: "page",
    href: "/topic-3-alt",
    unit: "WPH11",
    unitMain: UNITS[0].candy.main,
    topicId: "topic-3-alt",
    label: "TOPIC 3 ALT",
    title: "Work, energy and power — alternate edition",
    summary:
      "A fresh, independent explanation of work, kinetic energy, gravitational potential energy, conservation, power and efficiency.",
    minutes: 0,
    hay: "wph11 topic 3 alt work energy power alternate alternative edition independent notes revision mechanics",
  },
];

export const SEARCH_INDEX: SearchRow[] = [
  ...TOPIC_SEARCH_INDEX,
  ...ALTERNATE_PAGE_SEARCH_ROWS,
];

export function searchTopics(raw: string, limit = 8): SearchRow[] {
  const q = raw.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\\s+/);

  const scored: { row: SearchRow; score: number }[] = [];
  for (const row of SEARCH_INDEX) {
    let score = 0;
    const title = row.title.toLowerCase();

    if (title.startsWith(q)) score += 100;
    else if (title.includes(q)) score += 60;
    if (row.unit.toLowerCase().includes(q)) score += 50;
    if (row.label.toLowerCase().includes(q)) score += 30;

    let allWords = true;
    for (const w of words) {
      if (!row.hay.includes(w)) {
        allWords = false;
        break;
      }
    }
    if (allWords) score += 20;

    if (score > 0) scored.push({ row, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.row.title.length - b.row.title.length)
    .slice(0, limit)
    .map((s) => s.row);
}
