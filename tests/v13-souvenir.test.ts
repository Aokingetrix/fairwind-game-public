import { createV13State } from "../src/game/v13Engine";
import { describe, expect, it } from "vitest";
import {
  buildSouvenirCardSVG,
  souvenirFromGame,
  souvenirMetrics,
  souvenirWeeks,
  type V13SouvenirData,
} from "../src/results/v13Souvenir";

const data: V13SouvenirData = {
  teamName: "ひだまり班",
  projectName: "あおば本郷ツアー",
  schoolName: "あおば高校",
  overallTitle: "仲間を支えた温かい班長",
  overallNote: "班員の声に寄り添って完走！",
  liveResult: "企画本番、大成功で閉幕！",
  contents: ["PT", "CT"],
  metrics: { study: 53, bond: 74, condition: 100 },
  highlights: ["練習の成果を発揮した"],
  romance: {
    title: "合宿の帰り道に交わした約束",
    body: "また会う約束をした。",
  },
  history: Array.from({ length: 13 }, (_, index) => ({
    week: index + 1,
    title: `記録${String(index + 1).padStart(2, "0")}`,
    body: "",
    category: "",
    sceneKey: "",
  })),
};

describe("v13 souvenir", () => {
  it("includes the final results and only eight representative weeks", () => {
    const svg = buildSouvenirCardSVG(data);
    expect(svg).toContain('viewBox="0 0 800 1040"');
    for (const label of [
      data.teamName,
      data.projectName,
      data.schoolName,
      data.overallTitle,
      data.overallNote!,
      data.liveResult,
      "勉強",
      "班員の仲",
      "体調",
      "53点",
      "74点",
      "100点",
      "SSS",
      "PT",
      "CT",
      data.highlights[0],
      data.romance!.title,
      "記録01",
      "記録13",
    ]) {
      expect(svg).toContain(label);
    }
    expect(svg.match(/記録\d{2}/g)).toHaveLength(8);
    expect(souvenirMetrics(data.metrics).map(({ rank }) => rank)).toEqual([
      "B",
      "S",
      "SSS",
    ]);
  });

  it("escapes XML characters and truncates long labels without breaking Unicode", () => {
    const svg = buildSouvenirCardSVG({
      ...data,
      teamName: "<x>\"&'例\u0000",
      overallTitle: "週".repeat(100),
      liveResult: "<script>danger</script>",
      history: [
        { week: 1, title: "<x>&", body: "", category: "", sceneKey: "" },
      ],
    });
    expect(svg).toContain("&lt;x&gt;&quot;&amp;&apos;例");
    expect(svg).toContain("&lt;script&gt;danger&lt;/script&gt;");
    expect(svg).toContain("&lt;x&gt;&amp;");
    expect(svg).not.toMatch(/\u0000|<script>|週{21}/);
    expect(svg).toContain("週…");
  });

  it("shows all thirteen weeks even when the stored history is incomplete", () => {
    const game = createV13State("climax", "hongo_ct", data.teamName, 42);
    const empty = souvenirFromGame(game);
    expect(souvenirWeeks(empty.history)).toHaveLength(13);
    expect(buildSouvenirCardSVG(empty)).toContain("歩みの記録がありません");
    const entry = {
      id: "w1-meeting-0",
      calendarLabel: "5月①",
      week: 1,
      title: "初回班会",
      body: "",
      categoryLabel: "班会",
      sceneKey: "romanceEnding",
      tone: "normal",
    } as const;
    const partial = souvenirFromGame({
      ...game,
      logs: [
        entry,
        { ...entry, week: 14 },
        { ...entry, week: 13, title: "最終日" },
      ],
    });
    const weeks = souvenirWeeks(partial.history);
    expect(weeks.flatMap(({ entries }) => entries)).toHaveLength(2);
    expect(weeks[0].entries[0]).toMatchObject({ title: "初回班会", body: "" });
    expect(weeks[1].entries).toEqual([]);
    expect(weeks[12].entries[0].title).toBe("最終日");
  });
});
