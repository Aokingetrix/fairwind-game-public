import { maxStatusPoints, rankFromPoints } from "../game/rouletteRank";
import { getSchoolOption, WEEK_CALENDAR_LABELS } from "../game/v13Events";
import type { V13GameState, V13Metrics } from "../game/v13Types";

interface SouvenirEvent {
  week: number;
  title: string;
  body: string;
  category: string;
  sceneKey: string;
}

export interface V13SouvenirData {
  teamName: string;
  projectName: string;
  schoolName: string;
  overallTitle: string;
  overallNote?: string;
  liveResult: string;
  contents: readonly string[];
  metrics: Pick<V13Metrics, "study" | "bond" | "condition">;
  highlights: readonly string[];
  romance?: { title: string; body: string };
  history?: readonly SouvenirEvent[];
}

const metricLabels = {
  study: "勉強",
  bond: "班員の仲",
  condition: "体調",
} as const;

export function souvenirMetrics(metrics: V13SouvenirData["metrics"]) {
  return (["study", "bond", "condition"] as const).map((key) => {
    const value = metrics[key];
    const maxPoints = key === "condition" ? 100 : maxStatusPoints;
    const points = Number.isFinite(value)
      ? Math.max(0, Math.min(maxPoints, Math.round(value)))
      : 0;
    return {
      label: metricLabels[key],
      points,
      rank: rankFromPoints(points).rank,
      maxPoints,
    };
  });
}

function recordedEvents(history: unknown): SouvenirEvent[] {
  if (!Array.isArray(history)) return [];
  return history.flatMap((entry: unknown) => {
    if (typeof entry !== "object" || entry === null) return [];
    const { week, title, body, categoryLabel, sceneKey } = entry as Record<
      string,
      unknown
    >;
    if (
      typeof week !== "number" ||
      !Number.isInteger(week) ||
      week < 1 ||
      week > WEEK_CALENDAR_LABELS.length ||
      typeof title !== "string" ||
      !title.trim()
    ) {
      return [];
    }
    return [
      {
        week,
        title,
        body: typeof body === "string" ? body : "",
        category: typeof categoryLabel === "string" ? categoryLabel : "",
        sceneKey: typeof sceneKey === "string" ? sceneKey : "",
      },
    ];
  });
}

export function souvenirWeeks(history: V13SouvenirData["history"]) {
  return WEEK_CALENDAR_LABELS.map((calendar, index) => ({
    week: index + 1,
    calendar,
    entries: (history ?? []).filter((entry) => entry.week === index + 1),
  }));
}

export function souvenirFromGame(game: V13GameState): V13SouvenirData {
  const school = getSchoolOption(game.schoolId);
  return {
    teamName: game.teamName,
    projectName: school.projectName,
    schoolName: school.name,
    overallTitle: game.finalSummary?.overallTitle ?? "13週間を完走",
    overallNote: game.finalSummary?.overallNote,
    liveResult: game.liveResult?.title ?? "記録なし",
    contents: game.flags.selectedContents,
    metrics: game.metrics,
    highlights: game.finalSummary?.highlights.map(({ text }) => text) ?? [],
    romance: game.romanceEpilogue ?? undefined,
    history: recordedEvents(game.logs),
  };
}

function xmlText(value: string): string {
  return value
    .replace(
      /[^\u0009\u000a\u000d\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/gu,
      "",
    )
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function labelLines(
  value: string,
  columns: number,
  maxLines: number,
): string[] {
  const characters = Array.from(
    new Intl.Segmenter("ja", { granularity: "grapheme" }).segment(
      value.replace(/\s+/g, " ").trim(),
    ),
    ({ segment }) => segment,
  );
  const lines: string[] = [];
  for (let line = 0; line < maxLines && characters.length > 0; line++) {
    const clipped = line === maxLines - 1 && characters.length > columns;
    lines.push(
      characters.splice(0, clipped ? columns - 1 : columns).join("") +
        (clipped ? "…" : ""),
    );
  }
  return lines;
}

function cardText(
  value: string,
  x: number,
  y: number,
  size: number,
  columns: number,
  maxLines = 1,
  style = "",
): string {
  return labelLines(value, columns, maxLines)
    .map(
      (line, index) =>
        `<text x="${x}" y="${y + index * (size + 6)}" font-size="${size}" ${style}>${xmlText(line)}</text>`,
    )
    .join("");
}

function cardTimeline(data: V13SouvenirData) {
  const weeks = souvenirWeeks(data.history).filter(
    ({ entries }) => entries.length,
  );
  const excerpt =
    weeks.length <= 8
      ? weeks
      : Array.from(
          { length: 8 },
          (_, index) => weeks[Math.round((index * (weeks.length - 1)) / 7)],
        );
  return excerpt.length
    ? excerpt
        .map(({ week, entries }, index) => {
          const x = index % 2 === 0 ? 64 : 414;
          const y = 835 + Math.floor(index / 2) * 32;
          return (
            cardText(
              String(week).padStart(2, "0"),
              x,
              y,
              16,
              2,
              1,
              'fill="#796125" font-weight="700"',
            ) + cardText(entries[0].title, x + 36, y, 18, 16)
          );
        })
        .join("")
    : cardText("歩みの記録がありません", 64, 835, 19, 28);
}

export function buildSouvenirCardSVG(data: V13SouvenirData): string {
  const metrics = souvenirMetrics(data.metrics)
    .map(({ label, points, rank, maxPoints }, index) => {
      const x = 64 + index * 230;
      return `
      <rect x="${x}" y="385" width="212" height="117" rx="14" fill="#eaf0e7"/>
      ${cardText(label, x + 17, 416, 19, 9)}
      ${cardText(`${points}点`, x + 17, 457, 30, 5, 1, 'font-weight="700"')}
      ${cardText(rank, x + 194, 455, 23, 3, 1, 'text-anchor="end" font-weight="700"')}
      <rect x="${x + 17}" y="474" width="178" height="6" rx="3" fill="#cbdacf"/>
      <rect x="${x + 17}" y="474" width="${Math.round((points / maxPoints) * 178)}" height="6" rx="3" fill="#1c533f"/>`;
    })
    .join("");
  const highlights = data.highlights.join(" ／ ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1040" viewBox="0 0 800 1040" role="img" aria-labelledby="card-title">
  <title id="card-title">${xmlText(`${labelLines(data.teamName, 50, 1).join("")}の13週間`)}</title>
  <rect width="800" height="1040" fill="#fafaf5"/>
  <rect x="20" y="20" width="760" height="1000" rx="21" fill="none" stroke="#b69954" stroke-width="2"/>
  <g font-family="system-ui, 'Hiragino Sans', 'Yu Gothic', Meiryo, sans-serif" fill="#1c533f">
    <rect x="35" y="35" width="730" height="313" rx="16" fill="#1c533f"/>
    <path d="M690 59l8 18 18 8-18 8-8 18-8-18-18-8 18-8z" fill="#e1c27e"/>
    <path d="M631 84h22m-11-11v22m65 14h16m-8-8v16" stroke="#e1c27e" stroke-width="2"/>
    <text x="64" y="86" font-size="20" fill="#f1d495" letter-spacing="2">FairWind · うちの班が歩んだ13週間</text>
    ${cardText(data.teamName, 64, 143, 40, 15, 1, 'fill="#fff" font-weight="700"')}
    ${cardText(`${data.projectName} ｜ ${data.schoolName}`, 64, 183, 23, 28, 1, 'fill="#e1eee5"')}
    <path d="M64 204h672" stroke="#b99f64"/>
    ${cardText(data.overallTitle, 64, 250, 33, 20, 2, 'fill="#f5d796" font-weight="700"')}
    ${cardText(data.overallNote ?? "", 64, 307, 18, 36, 2, 'fill="#fff"')}
    ${metrics}
    <text x="64" y="549" font-size="19" font-weight="700" fill="#796125">企画本番</text>
    ${cardText(data.liveResult, 64, 583, 27, 24, 2, 'font-weight="700"')}
    <text x="64" y="654" font-size="19" font-weight="700" fill="#796125">制作コンテンツ</text>
    ${cardText(data.contents.join(" ／ ") || "制作なし", 256, 654, 19, 25)}
    <text x="64" y="699" font-size="19" font-weight="700" fill="#796125">ハイライト</text>
    ${data.romance ? cardText(data.romance.title, 64, 730, 19, 34, 1, 'font-weight="700"') : ""}
    ${cardText(highlights || (data.romance ? data.romance.body : "記録なし"), 64, data.romance ? 755 : 730, 19, 34, data.romance ? 1 : 2)}
    <path d="M64 778h672" stroke="#c6b27e"/>
    <text x="64" y="806" font-size="19" font-weight="700" fill="#796125">主な歩み</text>
    ${cardTimeline(data)}
    <path d="M64 951h672" stroke="#c6b27e"/>
    <text x="64" y="985" font-size="16" letter-spacing="2">FairWind</text>
    <text x="736" y="985" font-size="17" text-anchor="end">班長の選択</text>
  </g>
</svg>`;
}

export function downloadSouvenirSVG(data: V13SouvenirData): void {
  const blob = new Blob([buildSouvenirCardSVG(data)], {
    type: "image/svg+xml",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const name = data.teamName.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").trim();
  anchor.href = url;
  anchor.download = `fairwind-${labelLines(name, 40, 1)[0] || "team"}-report.svg`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
