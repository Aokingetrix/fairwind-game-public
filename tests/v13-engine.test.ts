import { describe, expect, it, vi } from "vitest";
import type { Tone } from "../src/game/rouletteStories";
import { renderV13SceneSVG, v13ExtraSceneKeys } from "../src/art/v13Art";
import {
  actionCountWheelForCondition,
  advanceAfterAfterparty,
  advanceAfterCamp,
  advanceAfterRomance,
  advanceAfterEpisode,
  advanceAfterFinals,
  advanceAfterLive,
  advanceAfterMidterm,
  advanceFromCutin,
  chooseEpisodeOption,
  commitWeeklyActions,
  createV13State as createSeededV13State,
  finalsWheelForStudy,
  getActionCategoryLabel,
  isExamWeek,
  LIVE_CALL_WHEEL,
  liveWheelForPrep,
  MAY_PREP_CAP,
  midtermWheelForStudy,
  prepCapForWeek,
  prepCapLabelForWeek,
  resolveActionCountRoll,
  resolveFinals,
  resolveLive,
  resolveLiveCall,
  resolveLiveDecision,
  resolveMidterm,
  resolveRomanceChoice,
} from "../src/game/v13Engine";
import {
  getWeeklyActionCards,
  SCHOOL_OPTIONS,
  V13_VARIANTS,
  WEEK_CALENDAR_LABELS,
  WEEKLY_PLAN_POOLS,
} from "../src/game/v13Events";
import { loadV13Save, saveV13Save } from "../src/storage/v13Save";
import type {
  ActionCardId,
  SchoolId,
  V13Flags,
  V13GameState,
  V13LiveScene,
  V13SceneKey,
  V13Variant,
} from "../src/game/v13Types";

function createV13State(
  variant: V13Variant,
  school: SchoolId,
  teamName = "テスト班",
  seed = 42,
) {
  return createSeededV13State(variant, school, teamName, seed);
}

const FORBIDDEN_PATTERNS = [
  /神[\p{L}]/u,
  /[()（）]/,
  /\bStep\b/,
  /フラグ/,
  /キャップ/,
  /\bR2\b/,
  /ハード前提/,
  /ソファ/,
  /プール横/,
  /下を向いていた/,
  /映画館|映画を観る|市民プール|冷やしうどん|八百屋|古本屋|大学の展示室/,
  /飲食店のバイト|記録を持ち回り|反対意見の根拠|成績表を見直|夏休みに読む本|駒場の路地/,
];

function playThroughWeeks(
  state: V13GameState,
  pickStrategy: (s: V13GameState) => ActionCardId[],
  choiceStrategy?: (s: V13GameState) => string,
  stopAtWeek?: number,
): V13GameState {
  let current = state;
  let guard = 0;

  while (current.phase !== "final_summary" && guard < 500) {
    if (stopAtWeek !== undefined && current.week > stopAtWeek) break;
    guard += 1;
    if (current.phase === "cutin") {
      current = advanceFromCutin(current);
    } else if (current.phase === "energy_roll") {
      current = resolveActionCountRoll(current, 6); // normal -> 2 actions
    } else if (current.phase === "choose_actions") {
      current = commitWeeklyActions(current, pickStrategy(current));
    } else if (current.phase === "event_play") {
      const ep = current.activeEpisode!;
      if (ep.choices && !ep.resolved) {
        const chosenId = choiceStrategy
          ? choiceStrategy(current)
          : ep.choices[0].id;
        current = chooseEpisodeOption(current, chosenId);
      } else {
        current = advanceAfterEpisode(current);
      }
    } else if (current.phase === "midterm_ready") {
      current =
        current.variant === "climax"
          ? resolveMidterm(current, 7)
          : resolveMidterm(current);
    } else if (current.phase === "midterm_result") {
      current = advanceAfterMidterm(current);
    } else if (current.phase === "finals_ready") {
      current =
        current.variant === "climax"
          ? resolveFinals(current, 7)
          : resolveFinals(current);
    } else if (current.phase === "finals_result") {
      current = advanceAfterFinals(current);
    } else if (current.phase === "live_ready") {
      current =
        current.variant === "climax"
          ? resolveLive(current, 7)
          : resolveLive(current);
    } else if (current.phase === "live_result") {
      current = advanceAfterLive(current);
    } else if (current.phase === "afterparty_result") {
      current = advanceAfterAfterparty(current);
    } else if (current.phase === "camp_result") {
      current = advanceAfterCamp(current);
    } else if (current.phase === "romance_choice") {
      current = resolveRomanceChoice(current, "confess");
    } else if (current.phase === "romance_result") {
      current = advanceAfterRomance(current);
    }
  }

  return current;
}

function assertCleanText(text: string) {
  const sanitized = text.replaceAll("（ ;  ; ）", "");
  for (const pattern of FORBIDDEN_PATTERNS) {
    expect(sanitized).not.toMatch(pattern);
  }
}

describe("v13 full 13-week engine, scenario & climax", () => {
  it("distinguishes W4 reports when study is followed by solo preparation", () => {
    const weekFour: V13GameState = {
      ...createV13State("novel", "hongo_ct"),
      week: 4,
      phase: "choose_actions",
    };
    const study = commitWeeklyActions(weekFour, ["study", "preparation"]);
    expect(study.activeEpisode?.body).toContain("レポートを締切前に提出");

    const preparation = advanceAfterEpisode(study);
    expect(
      preparation.activeEpisode?.choices?.find(({ id }) => id === "solo_ai")
        ?.preview,
    ).toContain("別の科目のレポート");
    const resolved = chooseEpisodeOption(preparation, "solo_ai");
    expect(resolved.activeEpisode?.resolved?.outcomeBody).toBe(
      "試験休み中に自分で企画資料も進めた！資料は上がったけれど、別の科目のレポートまでは手が回らずほぼAIに丸投げすることに。これ、単位くればいい方だなー。",
    );
    expect(
      resolveMidterm(advanceAfterEpisode(resolved)).midtermResult?.details,
    ).toContainEqual(
      expect.objectContaining({
        text: expect.stringContaining("別の科目のレポートがAI丸投げ"),
      }),
    );
  });

  it("distinguishes W4 reports when solo preparation is followed by study", () => {
    const weekFour: V13GameState = {
      ...createV13State("novel", "hongo_ct"),
      week: 4,
      phase: "choose_actions",
    };
    const preparation = commitWeeklyActions(weekFour, ["preparation", "study"]);
    const resolved = chooseEpisodeOption(preparation, "solo_ai");
    expect(resolved.activeEpisode?.resolved?.outcomeBody).toBe(
      "試験休み中に自分で企画資料を進めた！資料は上がったけれど、自分のレポートはほぼ全部AIに丸投げすることに。これ、単位くればいい方だなー。",
    );

    const study = advanceAfterEpisode(resolved);
    expect(study.activeEpisode?.body).toContain("別科目の2000字レポート");
    expect(study.activeEpisode?.body).toContain("締切前に提出");
  });

  it.each([
    [65, "期末テスト、納得の好成績！"],
    [40, "期末テスト、着実に単位を死守"],
    [15, "期末テスト、単位の危機……"],
  ])(
    "labels the W11 finals and W12 transition for study %i",
    (study, title) => {
      const base = createV13State("novel", "hongo_ct");
      const finals = resolveFinals({
        ...base,
        phase: "finals_ready",
        week: 11,
        metrics: { ...base.metrics, study },
      });
      expect(finals.finalsResult?.title).toBe(title);
      expect(finals.logs.at(-1)).toMatchObject({
        categoryLabel: "期末テスト",
        title,
      });

      const weekTwelve = advanceAfterFinals(finals);
      expect(weekTwelve.week).toBe(12);
      expect(
        [weekTwelve.cutinTitle, weekTwelve.cutinSubtitle].join(" "),
      ).not.toMatch(/進振り判定|期末テスト＆進振り/);
    },
  );

  it("defines a school name, project name, and genre for each of the four routes", () => {
    expect(
      SCHOOL_OPTIONS.map(({ id, name, projectName, formatLabel }) => ({
        id,
        name,
        projectName,
        formatLabel,
      })),
    ).toEqual([
      {
        id: "hongo_ct",
        name: "あおば高校",
        projectName: "あおば本郷ツアー",
        formatLabel: "ツアー",
      },
      {
        id: "oshima_hybrid",
        name: "潮風高校",
        projectName: "潮風ハイブリッド",
        formatLabel: "ハイブリッド",
      },
      {
        id: "mountain_visit",
        name: "やまびこ高校",
        projectName: "やまびこ出張",
        formatLabel: "出張",
      },
      {
        id: "online_ssh",
        name: "みらい探究高校",
        projectName: "みらい探究オンライン",
        formatLabel: "オンライン",
      },
    ]);
  });

  it("uses the fictional school name in selectable cards and the resulting run", () => {
    const school = SCHOOL_OPTIONS.find(({ id }) => id === "oshima_hybrid")!;
    expect(school.name).toBe("潮風高校");
    const initial = createV13State("novel", school.id);
    const run = playThroughWeeks(initial, (state) =>
      isExamWeek(state.week) ? ["study", "life"] : ["preparation", "life"],
    );
    const cards = Array.from({ length: 12 }, (_, index) =>
      getWeeklyActionCards(
        index + 1,
        school.id,
        run.flags,
        run.metrics.preparation,
        initial.weeklyPlanVariants,
      ),
    );
    expect(
      JSON.stringify({ schools: SCHOOL_OPTIONS, cards, run }),
    ).not.toContain("大島高校");
    expect(
      cards[0].find(({ id }) => id === "preparation")?.planTitle,
    ).toContain(school.name);
    expect(cards[0].find(({ id }) => id === "preparation")?.categoryLabel).toBe(
      "企画作成",
    );
    expect(cards[0].find(({ id }) => id === "meeting")?.categoryLabel).toBe(
      "班・交流",
    );
    expect(getActionCategoryLabel("preparation")).toBe("企画作成");
    expect(getActionCategoryLabel("meeting")).toBe("班・交流");
    const opening = commitWeeklyActions(advanceFromCutin(initial), [
      "preparation",
      "life",
    ]);
    expect(opening.activeEpisode?.body).toContain(school.name);
    expect(opening.activeEpisode?.categoryLabel).toBe("企画作成");
    const meeting = commitWeeklyActions(advanceFromCutin(initial), [
      "meeting",
      "life",
    ]);
    expect(meeting.activeEpisode?.categoryLabel).toBe("班・交流");
  });

  it("draws repeatable, distinct plans by seed and school and plays every candidate shown on its card", () => {
    const planIds = new Set<string>();
    const seen = new Set<string>();
    const openingTitles = {
      study: new Set<string>(),
      meeting: new Set<string>(),
      life: new Set<string>(),
    };
    for (const { alternatives } of WEEKLY_PLAN_POOLS) {
      for (const { id } of alternatives) {
        expect(planIds.has(id)).toBe(false);
        planIds.add(id);
      }
    }
    expect(planIds.size).toBeGreaterThan(0);
    const seed = 42;
    const draw = (school: SchoolId) =>
      createV13State("novel", school, "班", seed).weeklyPlanVariants;
    expect(draw("hongo_ct")).toEqual(draw("hongo_ct"));
    expect(draw("hongo_ct")).not.toEqual(draw("oshima_hybrid"));
    for (let seed = 0; seed < 48; seed += 1) {
      const base = createV13State("novel", "hongo_ct", "班", seed);
      const titles = new Set<string>();
      for (const { week, action } of WEEKLY_PLAN_POOLS) {
        const state = { ...base, week, phase: "choose_actions" as const };
        const card = getWeeklyActionCards(
          week,
          state.schoolId,
          state.flags,
          state.metrics.preparation,
          state.weeklyPlanVariants,
        ).find(({ id }) => id === action)!;
        expect(titles.has(card.planTitle)).toBe(false);
        titles.add(card.planTitle);
        if (week === 1) openingTitles[action].add(card.planTitle);
        const selected = base.weeklyPlanVariants[week]?.[action];
        if (selected) seen.add(selected);

        const played = commitWeeklyActions(state, [action, "preparation"]);
        const episode = played.activeEpisode!;
        const completed = episode.choices
          ? chooseEpisodeOption(played, episode.choices[0].id)
          : played;
        const result = completed.activeEpisode!.resolved!;
        expect(episode.variantId).toBe(selected);
        expect(episode.sceneKey).toBe(card.sceneKey);
        if (selected) expect(episode.title).toBe(card.planTitle);
        for (const copy of [
          card.planTitle,
          card.planSummary,
          episode.title,
          episode.body,
          result.outcomeBody,
        ]) {
          assertCleanText(copy);
          expect(copy.length).toBeLessThanOrEqual(140);
        }
        expect(episode.resultSceneKey).toBe(result.resultSceneKey);
        expect(renderV13SceneSVG(episode.sceneKey, "normal")).toContain("<svg");
        expect(
          renderV13SceneSVG(result.resultSceneKey!, result.tone),
        ).toContain("<svg");
        expect(result.beforeMetrics).toEqual(state.metrics);
        expect(result.afterMetrics).toEqual(completed.metrics);

        if (action === "life" && week === 5)
          expect(played.flags.wikiRead).toBe(!selected);
        if (action === "life" && week === 12)
          expect(played.flags.sendaiTripDone).toBe(!selected);
      }
    }
    expect(seen).toEqual(planIds);
    expect(openingTitles.study.size).toBeGreaterThan(1);
    expect(openingTitles.meeting.size).toBeGreaterThan(1);
    const weekEightMeeting = WEEKLY_PLAN_POOLS.find(
      ({ week, action }) => week === 8 && action === "meeting",
    );
    expect(weekEightMeeting?.alternatives.map(({ id }) => id)).toEqual(
      expect.arrayContaining(["rookie-slide", "kamakura-drive"]),
    );
    expect(openingTitles.life.size).toBeGreaterThan(1);
    expect(openingTitles.life).toContain("空きコマに部室で同期と人生ゲーム");
  });

  it("describes midterm and finals study results as preparation for the upcoming exam", () => {
    for (const week of [4, 11]) {
      for (const tutorBoost of [false, true]) {
        for (const study of [10, 50]) {
          const state = weekState(week);
          state.metrics.study = study;
          state.flags.tutorBoost = tutorBoost;
          const episode = commitWeeklyActions(state, [
            "study",
            "life",
          ]).activeEpisode!;
          expect(
            `${episode.body} ${episode.resolved?.outcomeBody}`,
          ).not.toMatch(/臨めた|中間試験の山を越えた|試験を受け終えた/);
          expect(episode.resolved?.outcomeBody).toMatch(
            /準備が整った|臨めそう|手応えを掴んだ/,
          );
        }
      }
    }
  });

  it("defines 13 calendar labels, exam weeks (W4 & W11), and dynamic weekly prep caps", () => {
    expect(WEEK_CALENDAR_LABELS).toHaveLength(13);
    expect(isExamWeek(4)).toBe(true);
    expect(isExamWeek(11)).toBe(true);
    expect(isExamWeek(10)).toBe(false);
    expect(isExamWeek(12)).toBe(false);

    expect(prepCapForWeek(1)).toBe(39);
    expect(prepCapForWeek(4)).toBe(39);
    expect(prepCapForWeek(5)).toBe(49);
    expect(prepCapForWeek(6)).toBe(49);
    expect(prepCapForWeek(7)).toBe(59);
    expect(prepCapForWeek(8)).toBe(69);
    expect(prepCapForWeek(9)).toBe(69);
    expect(prepCapForWeek(10)).toBe(79);
    expect(prepCapForWeek(11)).toBe(79);
    expect(prepCapForWeek(12)).toBe(99);
    expect(prepCapForWeek(13)).toBe(99);

    expect(prepCapLabelForWeek(4)).toContain("D");
    expect(prepCapLabelForWeek(6)).toContain("C");
    expect(prepCapLabelForWeek(7)).toContain("B");
    expect(prepCapLabelForWeek(9)).toContain("A");
    expect(prepCapLabelForWeek(10)).toContain("S");
    expect(prepCapLabelForWeek(12)).toContain("上限なし");
  });

  it("completes W1-W13 cleanly across all 3 variants and 4 schools", () => {
    for (const variant of V13_VARIANTS) {
      for (const school of SCHOOL_OPTIONS) {
        const initial = createV13State(variant.id, school.id, "テスト班");
        expect(initial.phase).toBe("cutin");
        expect(initial.maxWeeks).toBe(13);

        const finished = playThroughWeeks(initial, (s) => {
          const available = getWeeklyActionCards(s.week, s.schoolId, s.flags)
            .filter((c) => !c.disabled)
            .map((c) => c.id);
          return available.slice(0, s.weekActionLimit);
        });

        expect(finished.phase).toBe("final_summary");
        expect(finished.week).toBe(13);
        expect(finished.midtermResult).not.toBeNull();
        expect(finished.finalsResult).not.toBeNull();
        expect(finished.liveResult).not.toBeNull();
        expect(finished.campResult).not.toBeNull();
        expect(finished.finalSummary).not.toBeNull();
        expect(finished.logs.length).toBeGreaterThanOrEqual(13);

        const { aftermathBody, shinkansenNote } = finished.finalSummary!;
        expect(aftermathBody.length).toBeLessThanOrEqual(140);
        assertCleanText(aftermathBody);
        expect(shinkansenNote).toBeNull();
      }
    }
  });

  it("enforces dynamic weekly prep caps (D -> C -> B -> A -> S -> SS/SSS) across W1-W12", () => {
    let state = createV13State("novel", "hongo_ct");
    const seenPrepByWeek = new Map<number, number>();

    let guard = 0;
    while (state.phase !== "final_summary" && guard < 500) {
      guard += 1;
      if (state.phase === "cutin") {
        state = advanceFromCutin(state);
      } else if (state.phase === "choose_actions") {
        state = commitWeeklyActions(state, ["preparation", "life"]);
      } else if (state.phase === "event_play") {
        const ep = state.activeEpisode!;
        if (ep.choices && !ep.resolved) {
          state = chooseEpisodeOption(state, ep.choices[0].id);
        } else {
          const cap = prepCapForWeek(state.week);
          expect(state.metrics.preparation).toBeLessThanOrEqual(cap);
          seenPrepByWeek.set(state.week, state.metrics.preparation);
          state = advanceAfterEpisode(state);
        }
      } else if (state.phase === "midterm_ready") {
        state = resolveMidterm(state);
      } else if (state.phase === "midterm_result") {
        state = advanceAfterMidterm(state);
      } else if (state.phase === "finals_ready") {
        state = resolveFinals(state);
      } else if (state.phase === "finals_result") {
        state = advanceAfterFinals(state);
      } else if (state.phase === "live_ready") {
        state = resolveLive(state);
      } else if (state.phase === "live_result") {
        state = advanceAfterLive(state);
      } else if (state.phase === "afterparty_result") {
        state = advanceAfterAfterparty(state);
      } else if (state.phase === "camp_result") {
        state = advanceAfterCamp(state);
      } else if (state.phase === "romance_choice") {
        state = resolveRomanceChoice(state, "confess");
      } else if (state.phase === "romance_result") {
        state = advanceAfterRomance(state);
      }
    }

    expect(state.phase).toBe("final_summary");
    expect(seenPrepByWeek.get(4)!).toBeLessThanOrEqual(MAY_PREP_CAP);
    expect(seenPrepByWeek.get(6)!).toBeLessThanOrEqual(49);
    expect(seenPrepByWeek.get(7)!).toBeLessThanOrEqual(59);
    expect(seenPrepByWeek.get(9)!).toBeLessThanOrEqual(69);
    expect(seenPrepByWeek.get(10)!).toBeLessThanOrEqual(79);
    expect(seenPrepByWeek.get(12)!).toBeGreaterThan(79);
    expect(seenPrepByWeek.get(12)!).toBeLessThanOrEqual(99);

    // Without W12 readthrough, W12 life (+5 prep) must NOT exceed S cap (79)
    const noReadthrough = createV13State("novel", "hongo_ct");
    noReadthrough.week = 12;
    noReadthrough.phase = "choose_actions";
    noReadthrough.metrics.preparation = 79;
    noReadthrough.metrics.condition = 80;
    const afterLifeOnly = commitWeeklyActions(noReadthrough, ["life", "study"]);
    expect(afterLifeOnly.metrics.preparation).toBe(79);
  });

  it("handles W10 automatic branching (zero, one, or two actual contents)", () => {
    // 0 drafts -> outline rush crisis
    const zeroDraft = createV13State("novel", "mountain_visit");
    zeroDraft.week = 10;
    zeroDraft.phase = "choose_actions";
    zeroDraft.metrics.condition = 80;
    zeroDraft.flags.contentDraftCount = 0;
    const epZero = commitWeeklyActions(zeroDraft, [
      "preparation",
      "life",
    ]).activeEpisode!;
    expect(epZero.title).toContain("白紙");
    expect(epZero.choices?.map((c) => c.id)).toEqual([
      "w10_rush_outline",
      "w10_rush_talk",
    ]);

    // One content yields provisional practice even with a higher historical draft count.
    const twoDrafts = createV13State("novel", "hongo_ct");
    twoDrafts.week = 10;
    twoDrafts.phase = "choose_actions";
    twoDrafts.metrics.condition = 80;
    twoDrafts.flags.contentDraftCount = 2;
    twoDrafts.flags.selectedContents = ["CT"];
    const startedProv = commitWeeklyActions(twoDrafts, ["preparation", "life"]);
    expect(startedProv.activeEpisode!.title).toContain("仮資料");
    expect(startedProv.activeEpisode!.choices?.map((c) => c.id)).toEqual([
      "w10_provisional_student",
      "w10_provisional_timing",
    ]);
    const resolvedProv = chooseEpisodeOption(
      startedProv,
      "w10_provisional_timing",
    );
    expect(startedProv.activeEpisode!.choices).toHaveLength(2);
    for (const choice of startedProv.activeEpisode!.choices!) {
      expect([choice.label, choice.preview].join(" ")).not.toMatch(
        /12分|超過|巻き位置/,
      );
    }
    expect(resolvedProv.activeEpisode?.resolved?.outcomeBody).toMatch(
      /12分.*超過/,
    );
    expect(resolvedProv.flags.provisionalPracticeDone).toBe(true);
    expect(resolvedProv.flags.practiceDone).toBe(false);

    // Two contents yield school-specific full practice.
    const fullPracticeArt = {
      hongo_ct: "map",
      oshima_hybrid: "practiceHybridDone",
      mountain_visit: "practiceOfflineDone",
      online_ssh: "practiceOnlineDone",
    } satisfies Record<SchoolId, V13SceneKey>;
    for (const school of SCHOOL_OPTIONS) {
      const full = createV13State("novel", school.id);
      full.week = 10;
      full.phase = "choose_actions";
      full.metrics.condition = 80;
      full.flags.contentDraftCount = 2;
      full.flags.selectedContents = [
        school.id === "hongo_ct" ? "CT" : "PT",
        "WS",
      ];
      const started = commitWeeklyActions(full, ["preparation", "life"]);
      if (school.id === "mountain_visit" || school.id === "oshima_hybrid") {
        expect(started.activeEpisode?.body).toMatch(/6月.*7月頭.*確定/);
        expect(started.activeEpisode?.body).toMatch(/出張メンバー.*宿.*確認/);
      }
      const resolved = chooseEpisodeOption(
        started,
        started.activeEpisode!.choices![0].id,
      );
      expect(resolved.flags.practiceDone).toBe(true);
      expect(resolved.activeEpisode?.resolved?.resultSceneKey).toBe(
        fullPracticeArt[school.id],
      );
      for (const choice of started.activeEpisode!.choices!) {
        expect([choice.label, choice.preview].join(" ")).not.toMatch(
          /12分|超過|巻き位置/,
        );
      }
      expect(
        chooseEpisodeOption(started, "w10_practice_timing").activeEpisode
          ?.resolved,
      ).toMatchObject({
        resultSceneKey: "practiceTimingDone",
        outcomeBody: expect.stringMatching(/12分.*超過/),
      });
      if (school.id === "mountain_visit") {
        expect(resolved.flags.localBackupDone).toBe(true);
      }
    }
  });

  it("enforces W11 exam break #2 (meeting disabled, finals wheel ◎=0 when under-studied, clean W12 transition)", () => {
    const w11Cards = getWeeklyActionCards(11, "online_ssh");
    const meetingCard = w11Cards.find((c) => c.id === "meeting");
    expect(meetingCard?.disabled).toBe(true);
    expect(meetingCard?.disabledReason).toBe("試験休み中");

    const lowStudy = createV13State("climax", "online_ssh");
    lowStudy.week = 11;
    lowStudy.metrics.study = 20;
    const finalsWheel = finalsWheelForStudy(lowStudy);
    expect(finalsWheel.wheel.filter((t) => t === "good")).toHaveLength(0);
    if (finalsWheel.capNote) assertCleanText(finalsWheel.capNote);

    // Forcing prep on W11 sets brokeFinalExamBreak and flows to finals_ready -> finals_result -> W12 cutin
    let state = createV13State("climax", "online_ssh");
    state.week = 11;
    state.phase = "choose_actions";
    state.metrics.condition = 80;
    state = commitWeeklyActions(state, ["preparation", "study"]);
    state = chooseEpisodeOption(state, "w11_force_slides");
    expect(state.flags.brokeFinalExamBreak).toBe(true);
    state = advanceAfterEpisode(state); // -> W11 study
    state = advanceAfterEpisode(state); // -> finals_ready
    expect(state.phase).toBe("finals_ready");
    state = resolveFinals(state, 5);
    expect(state.phase).toBe("finals_result");
    expect(state.finalsResult).not.toBeNull();
    state = advanceAfterFinals(state);
    expect(state.phase).toBe("cutin");
    expect(state.week).toBe(12);
  });

  it("caps W13 live wheel ◎ to 0 when incomplete, skips action selection on W13 climax cutin, and pays off school/flag arcs", () => {
    // Incomplete prep -> 0 ◎ slots on live wheel
    const incomplete = createV13State("climax", "mountain_visit");
    incomplete.week = 13;
    incomplete.metrics.preparation = 40;
    incomplete.flags.contentDraftCount = 1;
    const incompleteWheel = liveWheelForPrep(incomplete);
    expect(incompleteWheel.wheel.filter((t) => t === "good")).toHaveLength(0);
    if (incompleteWheel.capNote) assertCleanText(incompleteWheel.capNote);

    // Mountain visit full run with Sendai trip + W10 offline backup + W12 readthrough
    const mountainRun = playThroughWeeks(
      { ...createV13State("climax", "mountain_visit"), weeklyPlanVariants: {} },
      (s) => {
        if (s.week === 4 || s.week === 11) return ["study", "life"];
        return ["preparation", "life"];
      },
      (s) => {
        const ep = s.activeEpisode!;
        if (s.week === 10 && ep.actionId === "preparation") {
          return "w10_practice_offline";
        }
        if (s.week === 12 && ep.actionId === "preparation") {
          return "w12_align_pages";
        }
        return ep.choices![0].id;
      },
    );

    expect(mountainRun.phase).toBe("final_summary");
    expect(mountainRun.flags.practiceDone).toBe(true);
    expect(mountainRun.flags.readthroughDone).toBe(true);
    expect(mountainRun.flags.noContradiction).toBe(true);
    expect(mountainRun.flags.localBackupDone).toBe(true);
    expect(mountainRun.flags.sendaiTripDone).toBe(true);
    expect(mountainRun.flags.polishTextDone).toBe(true);
    const links = mountainRun.finalSummary!.causalLinks;
    expect(links.length).toBeGreaterThanOrEqual(3);
    expect(links.length).toBeLessThanOrEqual(5);
    expect(links).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "format",
          weekLabel: "W10・7月",
          cause: expect.stringContaining("端末に保存"),
          tone: "good",
        }),
        expect.objectContaining({
          id: "content",
          weekLabel: "W9・7月",
          cause: expect.stringContaining("文字を大きく"),
          tone: "good",
        }),
        expect.objectContaining({
          id: "prep-check",
          weekLabel: "W12・7月",
          cause: expect.stringContaining("1ページずつ照合"),
          tone: "good",
        }),
        expect.objectContaining({
          id: "extra",
          cause: expect.stringContaining("仙台"),
          tone: "good",
        }),
      ]),
    );

    const liveTexts = mountainRun
      .liveResult!.details.map((d) => d.text)
      .join(" ");
    expect(liveTexts).toContain("山の中の会場");
    expect(liveTexts).toContain("ローカル保存版");
    expect(liveTexts).toContain("仙台大回り旅");
    expect(liveTexts).toContain("1ページずつ突き合わせた");
    assertCleanText(liveTexts);

    // Verify W12 -> W13 climax cutin skips choose_actions straight to live_ready
    let w12State = {
      ...createV13State("energy", "hongo_ct"),
      weeklyPlanVariants: {},
    };
    w12State.week = 12;
    w12State.phase = "choose_actions";
    w12State.flags.selectedContents = ["CT"];
    w12State.flags.contentDraftCount = 1;
    w12State.metrics.condition = 15; // even with low condition, W13 must be climax (not cold)
    w12State = commitWeeklyActions(w12State, ["preparation", "life"]);
    w12State = chooseEpisodeOption(w12State, "w12_local_backup");
    expect(w12State.flags.localBackupDone).toBe(true);
    w12State = advanceAfterEpisode(w12State); // -> life (Sendai trip)
    expect(w12State.flags.sendaiTripDone).toBe(true);
    w12State = advanceAfterEpisode(w12State); // -> W13 climax cutin
    expect(w12State.week).toBe(13);
    expect(w12State.phase).toBe("cutin");
    expect(w12State.cutinKind).toBe("climax");
    w12State = advanceFromCutin(w12State);
    expect(w12State.phase).toBe("live_ready");
  });

  it("supports romance route ON (W6 -> W10 -> W12 -> W13 epilogue) and OFF (completely hidden)", () => {
    const runFullWithRomance = (enableRomance: boolean) =>
      playThroughWeeks(
        createV13State("novel", "hongo_ct"),
        (s) => {
          if (s.week === 4 || s.week === 11) return ["study", "life"];
          if (s.week === 6 || s.week === 10 || s.week === 12) {
            return ["preparation", "meeting"];
          }
          return ["preparation", "life"];
        },
        (s) => {
          const ep = s.activeEpisode!;
          if (s.week === 6 && ep.actionId === "meeting") {
            return enableRomance ? "invite_dinner" : "focus_project";
          }
          return ep.choices![0].id;
        },
      );

    const romanceOn = runFullWithRomance(true);
    expect(romanceOn.flags.romanceRoute).toBe(true);
    expect(romanceOn.flags.romanceDeepened).toBe(true);
    expect(romanceOn.flags.romanceSealed).toBe(true);
    expect(romanceOn.romanceEpilogue).not.toBeNull();
    expect(romanceOn.romanceEpilogue?.body).toMatch(/合宿の夜|夜道|夜風/);
    assertCleanText(romanceOn.romanceEpilogue!.body);

    const romanceOff = runFullWithRomance(false);
    expect(romanceOff.flags.romanceRoute).toBe(false);
    expect(romanceOff.flags.romanceDeepened).toBe(false);
    expect(romanceOff.flags.romanceSealed).toBe(false);
    expect(romanceOff.romanceEpilogue).toBeNull();
  });

  it("verifies hongo_ct cicadas at Yasuda Auditorium during campus tour and all extra SVGs separate translate & CSS animation groups", () => {
    const hongoRun = playThroughWeeks(
      createV13State("novel", "hongo_ct"),
      (s) =>
        s.week === 4 || s.week === 11
          ? ["study", "life"]
          : ["preparation", "life"],
    );
    const liveTexts = hongoRun.liveResult!.details.map((d) => d.text).join(" ");
    expect(liveTexts).toContain("キャンパス見学");
    expect(liveTexts).toContain("安田講堂前");
    assertCleanText(liveTexts);

    // Ensure every v13 extra SVG renders valid SVG and never mixes transform="translate..." with CSS animation class on the same tag
    for (const key of v13ExtraSceneKeys) {
      const svg = renderV13SceneSVG(key, "good");
      expect(svg).toContain("<svg");
      expect(svg).not.toMatch(/<g[^>]*class="[^"]+"[^>]*transform="translate/);
      expect(svg).not.toMatch(/<g[^>]*transform="translate[^"]*"[^>]*class="/);
    }
  });

  it("ensures every W1-W12 episode has valid beforeMetrics, afterMetrics, resultSceneKey, clean text <= 140 chars, and renderable SVGs", () => {
    const actions: ActionCardId[] = ["preparation", "meeting", "study", "life"];

    for (let week = 1; week <= 12; week += 1) {
      for (const romanceRoute of week === 10 || week === 12
        ? [false, true]
        : [false]) {
        const cards = getWeeklyActionCards(week, "hongo_ct", {
          romanceRoute,
          contentDraftCount: 3,
        });
        expect(cards).toHaveLength(4);
        for (const card of cards) {
          expect(renderV13SceneSVG(card.sceneKey, "normal")).toContain("<svg");
          assertCleanText(card.planTitle);
          assertCleanText(card.planSummary);
        }

        for (const actionId of actions) {
          if (isExamWeek(week) && actionId === "meeting") continue;
          const base = createV13State("novel", "hongo_ct");
          base.weeklyPlanVariants = {};
          base.week = week;
          base.phase = "choose_actions";
          base.metrics.condition = 80;
          base.flags.surveySent = true;
          base.flags.surveyStyle = "structured";
          base.flags.romanceRoute = romanceRoute;
          base.metrics.preparation = 60;
          if (week >= 8) {
            base.flags.selectedContents = week >= 10 ? ["CT", "WS"] : ["CT"];
            base.flags.contentDraftCount = base.flags.selectedContents.length;
          }

          const otherAction: ActionCardId =
            actionId === "life" ? "study" : "life";
          const started = commitWeeklyActions(base, [actionId, otherAction]);
          const ep = started.activeEpisode!;
          expect(ep).toBeTruthy();
          expect(ep.sceneKey).toBeTruthy();
          expect(ep.resultSceneKey).toBeTruthy();
          expect(renderV13SceneSVG(ep.sceneKey, "normal")).toContain("<svg");
          expect(ep.body.length).toBeLessThanOrEqual(140);
          assertCleanText(ep.title);
          assertCleanText(
            week === 7 && actionId === "life"
              ? ep.body.replace("（ ;  ; ）", "")
              : ep.body,
          );

          if (ep.choices) {
            for (const choice of ep.choices) {
              assertCleanText(choice.label);
              assertCleanText(choice.preview);
              const resolvedState = chooseEpisodeOption(started, choice.id);
              const res = resolvedState.activeEpisode!.resolved!;
              expect(res).toBeTruthy();
              expect(res.beforeMetrics).toBeDefined();
              expect(res.afterMetrics).toBeDefined();
              expect(res.resultSceneKey).toBeTruthy();
              expect(res.outcomeBody.length).toBeLessThanOrEqual(140);
              expect(
                renderV13SceneSVG(res.resultSceneKey!, res.tone),
              ).toContain("<svg");
              assertCleanText(res.outcomeBody);
            }
          } else {
            const res = ep.resolved!;
            expect(res).toBeTruthy();
            expect(res.beforeMetrics).toBeDefined();
            expect(res.afterMetrics).toBeDefined();
            expect(res.resultSceneKey).toBeTruthy();
            expect(res.outcomeBody.length).toBeLessThanOrEqual(140);
            expect(renderV13SceneSVG(res.resultSceneKey!, res.tone)).toContain(
              "<svg",
            );
            assertCleanText(res.outcomeBody);
          }
        }
      }
    }
  });

  it("handles 0 May preparation (W4->W5 fallback + K8 branch) and 0 June preparation (W6->W7 fallback)", () => {
    const state = playThroughWeeks(
      createV13State("novel", "mountain_visit"),
      (s) => {
        if (s.week <= 6) {
          return s.week === 4 ? ["study", "life"] : ["meeting", "life"];
        }
        return s.week === 11 ? ["study", "life"] : ["preparation", "life"];
      },
    );

    expect(state.flags.mayPrepCount).toBe(0);
    expect(state.flags.mayAutoFallback).toBe(true);
    expect(state.flags.junePrepCount).toBe(0);
    expect(state.flags.juneAutoFallback).toBe(true);
    expect(state.flags.conceptAxis).toBe("todai");
    expect(state.logs.some((l) => l.id === "w6-june-fallback")).toBe(true);

    // K8 fallback check at W5
    let k8State = createV13State("novel", "mountain_visit");
    k8State = playThroughWeeks(
      k8State,
      (s) => (s.week === 4 ? ["study", "life"] : ["meeting", "life"]),
      undefined,
      4,
    );
    k8State = advanceFromCutin(k8State);
    k8State = commitWeeklyActions(k8State, ["preparation", "life"]);
    expect(k8State.activeEpisode?.title).toContain("データ不足");
    expect(k8State.activeEpisode?.choices?.map((c) => c.id)).toEqual([
      "imagine_forward",
      "extra_survey",
    ]);
  });

  it("triggers cold rest week when condition drops to <= 20", () => {
    let state = createV13State("novel", "hongo_ct");
    state = advanceFromCutin(state);
    state = commitWeeklyActions(state, ["preparation", "study"]);
    state = chooseEpisodeOption(state, "deep_list");
    state = advanceAfterEpisode(state);
    state = advanceAfterEpisode(state);
    expect(state.week).toBe(2);
    expect(state.cutinKind).toBe("normal");

    state = advanceFromCutin(state);
    state = commitWeeklyActions(state, ["preparation", "study"]);
    expect(state.activeEpisode?.body).toContain(
      "どうやら生徒は勉強のコツや日常の悩みを聞きたいらしい。",
    );
    expect(state.activeEpisode?.body).not.toContain("普段の生徒は勉強のコツ");
    state = chooseEpisodeOption(state, "listen_teacher");
    state = advanceAfterEpisode(state);
    state = advanceAfterEpisode(state);

    expect(state.week).toBe(3);
    expect(state.cutinKind).toBe("cold");

    state = advanceFromCutin(state);
    expect(state.flags.caughtCold).toBe(true);
    expect(state.weekActionLimit).toBe(0);
    expect(state.metrics.condition).toBeGreaterThan(30);
    const episode = state.activeEpisode!;
    const result = episode.resolved!;
    const entry = state.logs.at(-1)!;
    expect(episode.sceneKey).toBe("coldRest");
    expect(renderV13SceneSVG(episode.sceneKey, "normal")).toContain(
      "ここは任せて休んで",
    );
    expect(renderV13SceneSVG(episode.sceneKey, "normal")).not.toContain(
      "体調回復！",
    );
    expect(result).toMatchObject({ resultSceneKey: "coldRest", tone: "good" });
    expect(entry).toMatchObject({ sceneKey: "coldRest", tone: "good" });
    expect(entry.body).toContain(result.outcomeBody);
    expect(renderV13SceneSVG(entry.sceneKey, entry.tone)).toContain(
      "体調回復！",
    );
  });

  it("scales Variant 2 action count wheel with condition and caps zero-study midterm ◎ to 0", () => {
    const lowWheel = actionCountWheelForCondition(20).wheel;
    const highWheel = actionCountWheelForCondition(90).wheel;
    const lowGood = lowWheel.filter((t) => t === "good").length;
    const highGood = highWheel.filter((t) => t === "good").length;
    expect(highGood).toBeGreaterThan(lowGood);

    const zeroStudy = createV13State("climax", "online_ssh");
    const midtermWheel = midtermWheelForStudy(zeroStudy).wheel;
    expect(midtermWheel.filter((t) => t === "good").length).toBe(0);
  });
});

function weekState(week: number, school: SchoolId = "oshima_hybrid") {
  const state = createV13State("novel", school);
  state.weeklyPlanVariants = {};
  state.week = week;
  state.phase = "choose_actions";
  state.metrics.condition = 100;
  return state;
}

function playPreparation(state: V13GameState, choice: string) {
  return chooseEpisodeOption(
    commitWeeklyActions(state, ["preparation", "life"]),
    choice,
  );
}

describe("v13 W5 Wiki onboarding", () => {
  it.each([
    ["wiki_screen_share", "ログインできた", { bond: 12, condition: 12 }],
    [
      "wiki_doc_guide",
      "Slackに共有",
      { bond: 8, preparation: 6, condition: 8 },
    ],
  ] as const)(
    "resolves %s after the player chooses how to help",
    (id, text, deltas) => {
      const week = weekState(5);
      week.metrics.condition = 60;
      const pending = commitWeeklyActions(week, ["meeting", "life"]);
      expect(
        pending.activeEpisode?.choices?.map((choice) => choice.id),
      ).toEqual(["wiki_screen_share", "wiki_doc_guide"]);
      expect(pending.activeEpisode?.resolved).toBeUndefined();
      expect(pending.metrics).toEqual(week.metrics);

      const result = chooseEpisodeOption(pending, id);
      expect(result.activeEpisode?.resolved).toMatchObject({
        outcomeBody: expect.stringContaining(text),
        deltas,
      });
      expect(result.flags.wikiRead).toBe(false);
      expect(advanceAfterEpisode(result).activeEpisode?.actionId).toBe("life");
    },
  );
});

describe("v13 weekly story revisions", () => {
  it.each([
    ["online_ssh", /東大も進路の視野/, /地方国公立に推薦/],
    ["oshima_hybrid", /島の外の大学にも興味/, /島内で就職|島の中で働く/],
  ] as const)(
    "carries %s's teacher and student priorities through the meeting, survey and concept",
    (school, teacher, student) => {
      const episode = (state: V13GameState) =>
        commitWeeklyActions(state, ["preparation", "life"]).activeEpisode!;
      const meeting = episode(weekState(2, school));
      const survey = weekState(5, school);
      survey.flags.surveySent = true;
      for (const style of ["structured", "freeform"] as const) {
        survey.flags.surveyStyle = style;
        const concept = weekState(6, school);
        concept.flags.surveyInsight =
          style === "structured" ? "daily" : "meaning";
        for (const phase of [meeting, episode(survey), episode(concept)]) {
          expect(phase.body).toMatch(teacher);
          expect(phase.body).toMatch(student);
        }
      }
      if (school === "online_ssh") {
        expect(meeting.body).toContain("通信環境や時間枠");
        expect(meeting.body).not.toContain("会場");
      }
    },
  );

  it("keeps W2 tutoring and its midterm and finals payoff", () => {
    const tutored = commitWeeklyActions(weekState(2), ["life", "study"]);
    expect(tutored.activeEpisode?.body).toMatch(/小学3年生|小3/);
    expect(tutored.flags.tutorBoost).toBe(true);
    const midterm = { ...tutored, week: 4, phase: "midterm_ready" as const };
    expect(resolveMidterm(midterm).midtermResult?.details).toContainEqual(
      expect.objectContaining({ text: expect.stringContaining("家庭教師") }),
    );
    const finals = { ...tutored, week: 11, phase: "finals_ready" as const };
    expect(resolveFinals(finals).finalsResult?.details).toContainEqual(
      expect.objectContaining({ text: expect.stringContaining("家庭教師") }),
    );
  });

  it("hosts the final W12 readthrough online two nights before the event", () => {
    const state = weekState(12);
    state.flags.selectedContents = ["PT"];
    const rehearsal = commitWeeklyActions(state, ["preparation", "life"]);
    expect(rehearsal.activeEpisode?.body).toMatch(
      /本番2日前の夜.*オンライン.*全員/,
    );
    const resolved = chooseEpisodeOption(rehearsal, "w12_align_pages");
    expect(resolved.activeEpisode?.resolved?.outcomeBody).toMatch(
      /配布資料.*台本/,
    );
    expect(resolved.activeEpisode?.resolved?.outcomeBody).not.toMatch(
      /ワークシート|設問番号/,
    );
  });

  it.each([null, "daily", "meaning", "followup"] as const)(
    "keeps the W6 concept outcomes consistent with survey insight %s",
    (surveyInsight) => {
      const state = weekState(6);
      state.flags.surveyInsight = surveyInsight;
      const meeting = commitWeeklyActions(state, ["preparation", "life"]);
      const outcomes = meeting.activeEpisode!.choices!.map(
        ({ id }) =>
          chooseEpisodeOption(meeting, id).activeEpisode!.resolved!.outcomeBody,
      );
      expect(outcomes).toHaveLength(3);
      expect(outcomes[0]).toContain("作成で工夫");
      expect(outcomes.join("")).not.toContain("制作");

      const returnTrip = chooseEpisodeOption(
        commitWeeklyActions(state, ["meeting", "life"]),
        "focus_project",
      );
      expect(returnTrip.activeEpisode!.resolved!.outcomeBody).toContain(
        "作成も心強く進められそう",
      );
    },
  );

  it.each(SCHOOL_OPTIONS)(
    "uses school-specific W7/W8 content choices for $id",
    ({ id }) => {
      const tour = id === "hongo_ct";
      const choice = tour ? "pick_CT" : "pick_PT";
      const outcomeBody = tour
        ? "安田講堂をメインに閉じた赤門も紹介することにした。そういえば、CT担当の農学部の上級生が、弥生もルートに組み込んでくれないかとコン担に懇願していた。"
        : "高校生の日常に近い例から話を始める構成に決めた。次のmtgまでに初稿を持ち寄る。";
      for (const week of [7, 8]) {
        const state = weekState(week, id);
        const setup = commitWeeklyActions(state, ["preparation", "life"]);
        const ids = setup.activeEpisode!.choices!.map(({ id }) => id);
        expect(ids).toContain(choice);
        expect(ids).not.toContain(tour ? "pick_PT" : "pick_CT");
        expect(
          chooseEpisodeOption(setup, choice).activeEpisode!.resolved!
            .outcomeBody,
        ).toBe(outcomeBody);
        if (week === 7 && (id === "mountain_visit" || id === "oshima_hybrid")) {
          expect(setup.activeEpisode!.body).toMatch(
            /届ける内容を作成.*構成と担当/,
          );
        }
      }
    },
  );

  it("keeps the standard Hongo campus tour when both prepared slots are indoor content", () => {
    const tour = playThroughWeeks(
      weekState(1, "hongo_ct"),
      (state) =>
        [4, 11].includes(state.week)
          ? ["study", "life"]
          : ["preparation", "life"],
      (state) => {
        const episode = state.activeEpisode!;
        if (episode.actionId !== "preparation") return episode.choices![0].id;
        if (state.week === 7) {
          expect(episode.body).toMatch(/見学.*定番|定番.*見学/);
          return "pick_WS";
        }
        if (state.week === 8) {
          expect(episode.body).toMatch(/見学.*定番|定番.*見学/);
          return "second_pd_rookie";
        }
        if (state.week === 10) {
          expect(episode.body).toContain("試し歩き");
          return "w10_practice_route";
        }
        return episode.choices![0].id;
      },
    );
    expect(tour.phase).toBe("final_summary");
    expect(tour.flags.selectedContents).toEqual(["WS", "PD"]);
    expect(tour.flags.contentDraftCount).toBe(2);
    expect(
      tour.liveResult?.scenes.find(({ id }) => id === "format")?.text,
    ).toMatch(/定番ルート.*見学/);
  });

  it("describes W6 presentation practice in intermediate Chinese", () => {
    const state = {
      ...weekState(6),
      weeklyPlanVariants: { 6: { study: "train-presentation" } },
    };
    const card = getWeeklyActionCards(
      state.week,
      state.schoolId,
      state.flags,
      state.metrics.preparation,
      state.weeklyPlanVariants,
    ).find(({ id }) => id === "study")!;
    expect(card.planTitle).toBe("通学電車で中国語中級の発表練習");
    expect(card.planSummary).toContain("中国語中級の発表当番");
    const episode = commitWeeklyActions(state, [
      "study",
      "life",
    ]).activeEpisode!;
    expect(episode.body).toContain(
      "中国語中級の発表当番に向けて、通学電車で出だしを頭の中で練習していたら",
    );
    expect(episode.resolved?.outcomeBody).toBe(
      "中国語中級の発表当番を落ち着いてクリアできた！",
    );
  });

  it("uses Sセメ for the study and finals copy without referring to autumn grades", () => {
    const study = weekState(7);
    expect(
      getWeeklyActionCards(7, study.schoolId, study.flags).find(
        ({ id }) => id === "study",
      )?.planTitle,
    ).toBe("Sセメレポートと課題の消化");
    expect(
      commitWeeklyActions(study, ["study", "life"]).activeEpisode?.title,
    ).toBe("Sセメレポート提出ラッシュ");

    const ready = { ...weekState(11), phase: "finals_ready" as const };
    const summaries = [15, 40, 65].map(
      (study) =>
        resolveFinals({ ...ready, metrics: { ...ready.metrics, study } })
          .finalsResult!,
    );
    expect(summaries[0].summary).toBe(
      "進振りの点数が頭をよぎる苦しい結果に。「希望の学科に届くか……！」と冷や汗を拭いつつ、気持ちを企画本番へ切り替えた。",
    );
    expect(summaries[2].summary).toContain("Sセメのテストを堂々クリア！");
    expect(JSON.stringify(summaries)).not.toMatch(/夏学期|秋学期/);
  });

  it.each([8, 10])("uses general past exams in W%i study", (week) => {
    const state = weekState(week);
    const card = getWeeklyActionCards(week, state.schoolId, state.flags).find(
      ({ id }) => id === "study",
    )!;
    const episode = commitWeeklyActions(state, [
      "study",
      "life",
    ]).activeEpisode!;
    if (week === 8) {
      expect(card.planTitle).toBe("テストの過去問チェック");
      expect(episode.title).toBe(card.planTitle);
    }
    expect(
      [card.planTitle, card.planSummary, episode.body].join(""),
    ).not.toContain("必修科目の");
  });

  it.each([
    {
      week: 7,
      title: "部室でぬいぐるみと休憩",
      summary: "空きコマに部室でくつろいでいたら、ぬいぐるみの異変に気づいた。",
      body: "最近部室にぬいぐるみが増えたなぁ〜と思ってよく見てみたら、いぬはしのお腹が破れてる（ ;  ; ）簡易の裁縫セットで修復しておいた。",
      outcome:
        "ちくちく縫って元どおり！部室のぬいぐるみたちにも癒やされて、肩の力がすっと抜けた。",
      scene: "clubBreakStory",
      result: "clubBreakDone",
    },
    {
      week: 8,
      title: "駒場食堂の期間限定メニューを食べる",
      summary: "空きコマに駒場食堂へ寄り、限定300食の150円丼を狙ってみる。",
      body: "空きコマに駒場食堂へ。限定300食の150円丼をゲットできてラッキー！次の授業のモチベーションも出てきたぞ！",
      outcome:
        "お得でおいしい150円丼に大満足！午後の授業や準備に向けて元気をチャージできた。",
      scene: "cafeteriaMenuStory",
      result: "cafeteriaMenuDone",
    },
    {
      week: 12,
      title: "同期と旅行",
      summary:
        "試験明けに同期たちとキャンプへ！みんなそれぞれの課題を背負っている様子。",
      body: "試験明けに同期たちとキャンプに来たけど、なんかみんなへとへとだ。PC開いて締切間近のレポートを書いてる人、企画の参加要項を作っている人、テストの徹夜明けで爆睡している人。こりゃ日程を間違った〜。でも満天の星空は最高だったよね！！",
      outcome:
        "日程はハードだったけど、みんなで笑いながら見上げた満天の星空で心がすっかり軽くなった！",
      scene: "syncCampStory",
      result: "syncCampDone",
    },
  ])(
    "plays the revised W$week hobby with its advertised story and result art",
    ({ week, title, summary, body, outcome, scene, result }) => {
      const state = weekState(week);
      if (week === 12) {
        expect(
          WEEKLY_PLAN_POOLS.find(
            (pool) => pool.week === 12 && pool.action === "life",
          )?.alternatives.map(({ id }) => id),
        ).toEqual(["post-exam-sleep", "sync-camp-trip"]);
        state.weeklyPlanVariants = { 12: { life: "sync-camp-trip" } };
        const legacy = {
          ...state,
          weeklyPlanVariants: { 12: { life: "travel-net-cafe" } },
        };
        expect(
          commitWeeklyActions(legacy, ["life", "study"]).activeEpisode,
        ).toMatchObject({ variantId: "sync-camp-trip", sceneKey: scene });
      }
      const card = getWeeklyActionCards(
        week,
        state.schoolId,
        state.flags,
        state.metrics.preparation,
        state.weeklyPlanVariants,
      ).find(({ id }) => id === "life");
      expect(card).toMatchObject({
        planTitle: title,
        planSummary: summary,
        sceneKey: scene,
      });
      expect(
        commitWeeklyActions(state, ["life", "study"]).activeEpisode,
      ).toMatchObject({
        title,
        body,
        sceneKey: scene,
        resolved: { outcomeBody: outcome, resultSceneKey: result },
      });
    },
  );
});

function liveReady(school: SchoolId, prepared: boolean, withCT = false) {
  const state = weekState(13, school);
  state.phase = "live_ready";
  state.metrics = {
    ...state.metrics,
    preparation: prepared ? 90 : 25,
    study: 65,
    bond: 65,
  };
  if (prepared) {
    state.flags = {
      ...state.flags,
      selectedContents: [withCT ? "CT" : "WS", "PD"],
      pdSpeaker: "rookie",
      practiceDone: true,
      polishTimeDone: true,
      readthroughDone: true,
      localBackupDone: true,
    };
  } else if (withCT) {
    state.flags.selectedContents = ["CT"];
  }
  return state;
}

describe("v13 W13 story and decision paths", () => {
  it.each(SCHOOL_OPTIONS)(
    "balances fully prepared, 2–3 skipped weeks and zero-content routes for $id",
    ({ id }) => {
      for (const [skipped, draftCount] of [
        [[], 2],
        [[2], 2],
        [[10, 12], 2],
        [[9, 10, 12], 2],
        [[7, 8], 1],
        [[7, 8, 12], 1],
        [[7, 8, 9, 10], 0],
      ] as const) {
        const run = playThroughWeeks(
          { ...createV13State("novel", id), weeklyPlanVariants: {} },
          (state) =>
            [4, 11, ...skipped].includes(state.week)
              ? ["study", "life"]
              : ["preparation", "life"],
        );
        expect(run.phase).toBe("final_summary");
        const { tone, decision, scenes } = run.liveResult!;
        expect(scenes[0].kicker).toBe("当日の運営");
        expect(
          run.flags.selectedContents,
          `Skipped weeks: ${skipped}`,
        ).toHaveLength(draftCount);
        if (draftCount === 0) {
          expect(tone).toBe("bad");
          expect(scenes.find(({ id }) => id === "content")?.outcome).toBe(
            "bad",
          );
        } else {
          expect(tone, `Skipped weeks: ${skipped}`).toMatch(/^(normal|good)$/);
        }
        const aftermath = run.finalSummary!.aftermathBody;
        if (skipped.length <= 1) {
          expect(aftermath).toContain("地元新聞社");
          if (id === "hongo_ct" || id === "mountain_visit") {
            expect(decision?.choices.map(({ id }) => id)).toEqual([
              "sign_cursive",
              "sign_kaisho",
            ]);
          }
        } else {
          expect(aftermath).not.toContain("地元新聞社");
        }
        if (id === "online_ssh" || id === "oshima_hybrid") {
          expect(decision).toBeUndefined();
        }
      }
    },
  );

  it.each([
    ["hongo_ct", true, true, ["liveAkamonRamenScene"]],
    ["hongo_ct", true, false, ["liveAkamonRamenScene"]],
    ["hongo_ct", false, true, ["liveAkamonRamenScene"]],
    ["hongo_ct", false, false, ["liveAkamonRamenScene"]],
    [
      "oshima_hybrid",
      true,
      false,
      ["liveFastFoodSlackScene", "livePhotoFlipScene"],
    ],
    [
      "oshima_hybrid",
      false,
      false,
      ["liveFastFoodSlackScene", "livePhotoFlipScene"],
    ],
    ["online_ssh", true, false, ["livePhotoFlipScene"]],
    ["mountain_visit", true, false, ["liveStageDone"]],
    ["mountain_visit", false, false, ["liveStageDone"]],
  ] as const)(
    "draws only the eligible, distinct snapshots for %s (prepared %s, CT %s)",
    (school, prepared, withCT, expectedKeys) => {
      const ready = liveReady(school, prepared, withCT);
      const seen = new Set<V13SceneKey>();
      for (let seed = 0; seed < 32; seed += 1) {
        const state = { ...ready, seed };
        const { liveResult } = resolveLive(state);
        expect(resolveLive(state).liveResult).toEqual(liveResult);
        const { decision, scenes, tone } = liveResult!;
        expect(scenes.map(({ id }) => id)).toEqual([
          "format",
          "content",
          "prep-check",
          "extra",
          "snapshot",
        ]);
        const snapshot = scenes[4];
        expect(snapshot.title).toBe("当日のワンシーン");
        expect(snapshot.outcome).toBe(
          snapshot.sceneKey === "liveStageDone" ? "neutral" : "good",
        );
        expect(snapshot.text).not.toMatch(/2024年|諫早/);
        expect(decision?.sceneKey).toBe(
          prepared && (school === "hongo_ct" || school === "mountain_visit")
            ? "liveAutographScene"
            : undefined,
        );
        expect(snapshot.sceneKey).not.toBe(decision?.sceneKey);
        expect(
          scenes.some(
            ({ sceneKey }) => sceneKey === liveResult?.phoneCall?.sceneKey,
          ),
        ).toBe(false);
        if (prepared) expect(tone).toMatch(/^(normal|good)$/);
        else expect(tone).toBe("bad");
        seen.add(snapshot.sceneKey);
      }
      expect(seen).toEqual(new Set(expectedKeys));
    },
  );

  it.each([
    ["PT", /プロジェクタ/],
    ["PD", /プロジェクタ/],
    ["WS", /各自.*端末/],
  ] as const)(
    "matches online classroom equipment to %s",
    (content, equipment) => {
      const ready = liveReady("online_ssh", true);
      ready.flags.selectedContents = [content];
      const { scenes } = resolveLive(ready).liveResult!;
      expect(scenes[0].text).toMatch(equipment);
      expect(scenes[0].text).not.toContain("文房具紹介");
    },
  );

  it("offers signatures when all four scene checks pass even with a normal live tone", () => {
    const ready = liveReady("mountain_visit", true);
    ready.flags.selectedContents = ["PT"];
    ready.flags.polishTextDone = true;
    const result = resolveLive(ready).liveResult!;
    expect(result.tone).toBe("normal");
    expect(result.decision?.title).toBe(
      "高校生が「サインください！」と駆け寄ってきた！",
    );
  });

  it.each([
    ["hongo_ct", /本郷三丁目/, [/改札.*ダッシュ/, /飛び起き/, /留守番電話/]],
    [
      "mountain_visit",
      /ホテル/,
      [/ロビー.*ダッシュ|ダッシュ.*ロビー/, /ノック.*鬼電/, /フロント.*班長/],
    ],
    ["online_ssh", /Zoom/, [/2コール目.*Zoom/, /シャツ.*入室/, /画面共有/]],
    [
      "oshima_hybrid",
      /東京.*Zoom/,
      [/東京側.*Zoom/, /東京側.*Zoom/, /東京.*画面共有/],
    ],
  ] as const)(
    "writes the call setup and all three outcomes for %s",
    (school, setupText, outcomeTexts) => {
      const live = resolveLive(liveReady(school, true, true));
      const phone = live.liveResult?.phoneCall;
      expect(phone?.body).toMatch(setupText);
      expect(phone?.result).toBeUndefined();
      expect(LIVE_CALL_WHEEL.filter((slot) => slot === "good")).toHaveLength(4);
      expect(LIVE_CALL_WHEEL.filter((slot) => slot === "normal")).toHaveLength(
        4,
      );
      expect(LIVE_CALL_WHEEL.filter((slot) => slot === "bad")).toHaveLength(2);
      const faces = [
        [
          1,
          "good",
          school === "hongo_ct" ? "livePhoneCallGoodDone" : "liveStageReady",
        ],
        [2, "normal", "livePhoneCallNormalDone"],
        [4, "bad", "livePhoneCallBadDone"],
      ] as const;
      faces.forEach(([face, tone, sceneKey], index) => {
        const resolved = resolveLiveCall(live, face);
        const result = resolved.liveResult?.phoneCall?.result;
        expect(result).toMatchObject({ face, tone, sceneKey });
        expect([result?.title, result?.body].join(" ")).toMatch(
          outcomeTexts[index],
        );
        expect(resolved.logs.at(-1)).toMatchObject({
          id: "w13-live-call",
          week: 13,
          tone,
          sceneKey,
          body: result?.body,
        });
        expect(resolved.metrics).toEqual(live.metrics);
        expect(resolved.liveResult?.tone).toBe(live.liveResult?.tone);
        expect(resolveLiveCall(resolved, 10)).toBe(resolved);
      });
    },
  );

  it.each([
    ["hongo_ct", false],
    ["online_ssh", true],
  ] as const)(
    "offers the call without the sign for %s (prepared %s)",
    (school, prepared) => {
      const live = resolveLive(liveReady(school, prepared));
      expect(live.liveResult?.decision).toBeUndefined();
      expect(resolveLiveCall(live, 1).liveResult?.phoneCall?.result?.tone).toBe(
        "good",
      );
    },
  );

  it("restores the saved call outcome and can continue older saves without it", () => {
    const live = resolveLive(liveReady("hongo_ct", false));
    const resolved = resolveLiveCall(live, 4);
    const { phoneCall: _phoneCall, ...legacyResult } = live.liveResult!;
    const legacy = { ...live, liveResult: legacyResult };
    const data = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
    });
    try {
      for (const game of [resolved, legacy]) {
        expect(saveV13Save(game)).toBeTruthy();
        const restored = loadV13Save()!.game;
        expect(restored.liveResult).toEqual(game.liveResult);
        expect(resolveLiveCall(restored, 1)).toBe(restored);
        expect(advanceAfterLive(restored).phase).toBe("afterparty_result");
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it.each([
    ["sign_cursive", "liveAutographCursiveDone", "★"],
    ["sign_kaisho", "liveAutographKaishoDone", "班長"],
  ] as const)(
    "records the %s signature with the team name in text and art",
    (id, sceneKey, suffix) => {
      const teamName = "あおば＆ゆらぎ班";
      const live = resolveLive({
        ...liveReady("hongo_ct", true, true),
        teamName,
      });
      const decision = live.liveResult!.decision!;
      expect(decision.choices.map(({ id }) => id)).toEqual([
        "sign_cursive",
        "sign_kaisho",
      ]);
      expect(resolveLiveDecision(live, "unknown")).toBe(live);
      const resolved = resolveLiveDecision(live, id);
      const choice = decision.choices.find((choice) => choice.id === id)!;
      expect(resolved.liveResult?.decision).toMatchObject({
        resolvedChoiceId: id,
        resolvedBody: choice.outcomeBody,
        resolvedSceneKey: sceneKey,
        resolvedTone: "good",
      });
      expect(choice.outcomeBody).toContain(`${teamName} ${suffix}`);
      expect(renderV13SceneSVG(sceneKey, "good", { teamName })).toContain(
        teamName,
      );
      expect(resolved.logs).toHaveLength(live.logs.length + 1);
      expect(resolved.logs.at(-1)).toMatchObject({
        id: "w13-live-decision",
        week: 13,
        body: `${choice.label} → ${choice.outcomeBody}`,
        sceneKey,
        tone: "good",
      });
      expect(resolveLiveDecision(resolved, id)).toBe(resolved);
      expect(resolved.metrics).toEqual(live.metrics);
      const finish = (state: V13GameState) =>
        advanceAfterCamp(advanceAfterAfterparty(advanceAfterLive(state)));
      expect(finish(resolved).finalSummary).toEqual(finish(live).finalSummary);
    },
  );

  it.each([
    ["hongo_ct", /本郷.*ゆかり.*Tシャツ|Tシャツ.*本郷.*ゆかり/, /現地|Zoom/],
    ["online_ssh", /各自.*本郷.*ゆかり/, /片付け/],
    ["mountain_visit", /出張組.*現地.*夜ごはん/, /ゆかり|本郷/],
    ["oshima_hybrid", /東京組.*ゆかり.*後日.*出張組/, /会場の片付け/],
  ] as const)(
    "writes the afterparty for %s and preserves mediation, rookie and bond details",
    (school, setting, incompatible) => {
      const ready = liveReady(school, true);
      ready.flags.mediationDone = true;
      ready.flags.rookieFollowUp = true;
      for (let seed = 0; seed < 16; seed += 1) {
        const live = resolveLive({ ...ready, seed });
        const party = advanceAfterLive(live);
        const result = party.afterpartyResult!;
        expect(advanceAfterLive(live).afterpartyResult).toEqual(result);
        expect(result.tone).toBe("good");
        expect(result.sceneKey).toBe(
          school === "mountain_visit"
            ? "afterpartyDone"
            : "afterpartyYukariDone",
        );
        expect(result.summary).toMatch(setting);
        expect(result.summary).not.toMatch(incompatible);
        expect(result.details[0].text).toContain(
          "統括とコン担、復帰してくれた新入生",
        );
        expect(result.details[1].text).toContain("この班で班長をやれて");
        expect(party.logs.at(-1)).toMatchObject({
          body: result.summary,
          sceneKey: result.sceneKey,
        });
      }
    },
  );

  it.each([
    [55, true, false, "confess", "good", "私もずっと話したかった"],
    [55, false, true, "confess", "good", "私もずっと話したかった"],
    [54, true, true, "confess", "normal", "まずはまたゆっくりご飯行こう"],
    [55, false, false, "confess", "normal", "まずはまたゆっくりご飯行こう"],
    [55, true, true, "keep", "normal", "約束"],
  ] as const)(
    "resolves romance at bond %i (deepened %s, sealed %s) with %s",
    (bond, romanceDeepened, romanceSealed, choice, tone, line) => {
      const ready = liveReady("hongo_ct", true, true);
      ready.metrics.bond = bond;
      ready.flags = {
        ...ready.flags,
        romanceRoute: true,
        romanceDeepened,
        romanceSealed,
      };
      const camp = advanceAfterAfterparty(advanceAfterLive(resolveLive(ready)));
      const introduction = advanceAfterCamp(camp);
      expect(introduction.phase).toBe("romance_choice");
      expect(introduction.romanceChoice).toMatchObject({
        sceneKey: "romanceChoiceStory",
        body: expect.stringMatching(/宴会.*BBQ.*夜風.*統括/),
      });
      expect(introduction.romanceChoice?.choices.map(({ id }) => id)).toEqual([
        "confess",
        "keep",
      ]);
      expect(introduction.romanceEpilogue).toBeNull();
      expect(advanceAfterRomance(introduction)).toBe(introduction);
      const resolution = resolveRomanceChoice(introduction, choice);
      expect(resolution.phase).toBe("romance_result");
      expect(resolution.romanceEpilogue).toMatchObject({
        tone,
        sceneKey: "romanceEnding",
        body: expect.stringContaining(line),
      });
      expect(resolution.romanceEpilogue?.body).toMatch(/夜道|夜風|夜の散歩/);
      expect(resolution.romanceEpilogue?.body).not.toMatch(/駅|夏合宿の帰り道/);
      expect(resolution.logs).toHaveLength(introduction.logs.length + 1);
      expect(resolution.logs.at(-1)).toMatchObject(resolution.romanceEpilogue!);
      expect(resolveRomanceChoice(resolution, choice)).toBe(resolution);
      expect(advanceAfterRomance(resolution).phase).toBe("final_summary");
    },
  );
});

describe("v13 episode artwork invariants", () => {
  function* weeklyEpisodes() {
    for (const { id: school } of SCHOOL_OPTIONS) {
      const primary = school === "hongo_ct" ? "CT" : "PT";
      const romance: Partial<V13Flags> = {
        romanceRoute: true,
        selectedContents: [primary],
      };
      const prepBranches: Partial<Record<number, Partial<V13Flags>[]>> = {
        2: [{ mayPrepCount: 1 }, { mayPrepCount: 1, thoroughAnalysis: true }],
        3: [{ zoomChecked: true }],
        5: [
          { mayAutoFallback: true, surveySent: true, surveyStyle: "freeform" },
          { surveySent: true, surveyStyle: "structured" },
          { surveySent: true, surveyStyle: "freeform" },
        ],
        6: [
          { surveyInsight: "daily" },
          { surveyInsight: "meaning" },
          { surveyInsight: "followup" },
          { surveyInsight: "fallback" },
        ],
        7: [{ juneAutoFallback: true }],
        8: [
          { selectedContents: [primary] },
          { selectedContents: ["WS"] },
          { selectedContents: ["PD"] },
          { selectedContents: ["PD"], pdSpeaker: "rookie" },
          { selectedContents: ["PD"], pdSpeaker: "senior" },
        ],
        9: [
          { selectedContents: [primary] },
          { selectedContents: ["PD"] },
          { selectedContents: ["WS"] },
        ],
        10: [
          { selectedContents: [primary] },
          { selectedContents: ["PD"] },
          { selectedContents: ["WS"] },
          { selectedContents: [primary, "PD"] },
        ],
        12: [{ selectedContents: [primary] }],
      };

      for (let week = 1; week <= 12; week += 1) {
        const base = weekState(week, school);
        base.weekActionLimit = 1;
        base.metrics.preparation = 65;
        for (const card of getWeeklyActionCards(week, school, base.flags)) {
          if (card.disabled) continue;
          yield commitWeeklyActions(base, [card.id]);
        }

        for (const flags of prepBranches[week] ?? []) {
          yield commitWeeklyActions(
            { ...base, flags: { ...base.flags, ...flags } },
            ["preparation"],
          );
        }

        if (week === 4 || week === 11) {
          const studied = commitWeeklyActions(
            {
              ...base,
              weekActionLimit: 2,
              flags: { ...base.flags, tutorBoost: true },
              metrics: { ...base.metrics, study: 45 },
            },
            ["study", "preparation"],
          );
          yield studied;
          yield advanceAfterEpisode(studied);
        }

        if (week === 10 || week === 12) {
          yield commitWeeklyActions(
            { ...base, flags: { ...base.flags, ...romance } },
            ["meeting"],
          );
        }
        if (week === 10) {
          for (const practice of [
            { practiceDone: true },
            { provisionalPracticeDone: true },
          ]) {
            yield commitWeeklyActions(
              { ...base, flags: { ...base.flags, ...romance, ...practice } },
              ["meeting"],
            );
          }
        }
      }

      for (const { week, action, alternatives } of WEEKLY_PLAN_POOLS) {
        for (const { id } of alternatives) {
          const state = weekState(week, school);
          state.weekActionLimit = 1;
          state.weeklyPlanVariants = { [week]: { [action]: id } };
          const started = commitWeeklyActions(state, [action]);
          expect(started.activeEpisode?.variantId).toBe(id);
          yield started;
        }
      }
    }
  }

  it("renders distinct result keys and SVGs for every choice within each weekly episode", () => {
    for (const state of weeklyEpisodes()) {
      const ep = state.activeEpisode!;
      if ((ep.choices?.length ?? 0) < 2) continue;

      const context = `W${state.week} ${state.schoolId} ${ep.title}`;
      const resultKeys = new Set<V13SceneKey>();
      const resultSVGs = new Set<string>();
      for (const { id } of ep.choices!) {
        const resolved = chooseEpisodeOption(state, id).activeEpisode?.resolved;
        const key = resolved?.resultSceneKey;
        expect(key, `${context} / ${id}`).toBeDefined();
        expect(resultKeys.has(key!), `${context} / ${id}: ${key}`).toBe(false);
        resultKeys.add(key!);

        const svg = renderV13SceneSVG(key!, resolved!.tone);
        expect(svg, `${context} / ${id}`).toMatch(/^<svg\b/);
        expect(resultSVGs.has(svg), `${context} / ${id}: ${key}`).toBe(false);
        resultSVGs.add(svg);
      }
    }
  });

  it("renders distinct setup and result keys and SVGs for every weekly episode and random alternative", () => {
    for (const state of weeklyEpisodes()) {
      const ep = state.activeEpisode!;
      const setupSVG = renderV13SceneSVG(ep.sceneKey, "normal");
      const context = `W${state.week} ${state.schoolId} ${ep.title}`;
      expect(setupSVG, context).toMatch(/^<svg\b/);

      for (const choice of ep.choices ?? [undefined]) {
        const resolved = choice
          ? chooseEpisodeOption(state, choice.id).activeEpisode?.resolved
          : ep.resolved;
        const key = resolved?.resultSceneKey;
        const outcome = `${context}${choice ? ` / ${choice.id}` : ""}`;
        expect(key, outcome).toBeDefined();
        expect(key, outcome).not.toBe(ep.sceneKey);
        const svg = renderV13SceneSVG(key!, resolved!.tone);
        expect(svg, outcome).toMatch(/^<svg\b/);
        expect(svg === setupSVG, outcome).toBe(false);
      }
    }

    const cold = advanceFromCutin({
      ...weekState(10),
      phase: "cutin",
      cutinKind: "cold",
    }).activeEpisode!;
    expect(cold.sceneKey).toBe("coldRest");
    expect(cold.resolved).toMatchObject({
      resultSceneKey: "coldRest",
      tone: "good",
    });
    expect(
      renderV13SceneSVG(cold.sceneKey, "normal") ===
        renderV13SceneSVG("coldRest", cold.resolved!.tone),
    ).toBe(false);
  });
});

describe("v13 Batch 2 artwork follows the chosen route", () => {
  function liveArt({ sceneKey, outcome }: V13LiveScene) {
    return renderV13SceneSVG(
      sceneKey,
      outcome === "neutral" ? "normal" : outcome,
    );
  }

  it.each([
    ["hongo_ct", "liveFormatTour", "赤門", "木陰ルート"],
    ["mountain_visit", "liveFormatTrip", "黒板と口頭", "ローカルPDF"],
    [
      "oshima_hybrid",
      "liveFormatScene",
      "接続再試行中",
      "会場＆オンライン接続",
    ],
    ["online_ssh", "liveFormatOnline", "予備端末", "チャット欄"],
  ] as const)(
    "uses school-specific artwork for %s",
    (schoolId, key, bad, good) => {
      const state = weekState(13, schoolId);
      state.phase = "live_ready";
      for (const [prepared, label] of [
        [false, bad],
        [true, good],
      ] as const) {
        state.flags.practiceDone = prepared;
        state.flags.localBackupDone = prepared;
        const scene = resolveLive(state).liveResult!.scenes[0];
        expect(scene).toMatchObject({
          sceneKey: key,
          outcome: prepared ? "good" : "bad",
        });
        const art = liveArt(scene);
        expect(art).toContain(label);
        if (schoolId === "hongo_ct")
          expect(art).not.toContain("オンライン中継");
        if (schoolId === "online_ssh") expect(art).not.toContain("SIGNAL LOST");
      }
    },
  );

  it.each([
    [0, false, "liveContentZero", "livePrepCheckZero", "資料と進行の確認"],
    [1, false, "liveContentScene", "livePrepCheckScene", "資料と進行の確認"],
    [1, true, "liveContentScene", "livePrepCheckScene", "読み合わせの成果"],
  ] as const)(
    "matches the live content and prep scenes to %i contents and readthrough=%s",
    (count, readthroughDone, contentKey, prepKey, title) => {
      const state = weekState(13);
      state.phase = "live_ready";
      state.flags.selectedContents = count === 0 ? [] : ["PT"];
      state.flags.readthroughDone = readthroughDone;
      const [, content, prep] = resolveLive(state).liveResult!.scenes;

      expect(content.sceneKey).toBe(contentKey);
      expect(prep).toMatchObject({
        sceneKey: prepKey,
        kicker: "準備と確認",
        title,
      });
      if (count === 0) {
        expect(liveArt(content)).toContain("自己紹介と質問会");
        expect(liveArt(prep)).toContain("口頭進行＆役割メモ");
        expect(liveArt(content) + liveArt(prep)).not.toMatch(
          /\+10分 OVER|配布資料 P\.4/,
        );
      } else {
        expect(liveArt(prep)).toContain("配布資料 P.4");
      }
    },
  );

  it.each([
    [
      "Sendai trip",
      { sendaiTripDone: true },
      "仙台大回り旅",
      "liveExtraLocal",
      "地元トーク",
    ],
    [
      "analysis and local advice",
      { thoroughAnalysis: true, localInsiderInfo: true },
      "地元情報",
      "liveExtraLocal",
      "地元トーク",
    ],
    [
      "mediation and rookie support",
      { mediationDone: true, rookieFollowUp: true },
      "新入生フォロー",
      "liveExtraScene",
      "チーム連携",
    ],
    [
      "ordinary thanks",
      { localInsiderInfo: true },
      "先生からも感謝",
      "liveExtraScene",
      "チーム連携",
    ],
    [
      "late preparation",
      { mayAutoFallback: true },
      "出遅れた",
      "liveExtraScene",
      "準備不足",
    ],
  ] as const)(
    "shows the live payoff for %s",
    (_route, flags, body, key, label) => {
      const state = weekState(13);
      state.phase = "live_ready";
      Object.assign(state.flags, flags);
      const scene = resolveLive(state).liveResult!.scenes[3];
      expect(scene.sceneKey).toBe(key);
      expect(scene.text).toContain(body);
      expect(liveArt(scene)).toContain(label);
      if (key === "liveExtraScene")
        expect(liveArt(scene)).not.toContain("地元トーク");
    },
  );

  it.each(
    [7, 8].flatMap((week) =>
      (
        [
          ["hongo_ct", "CT", "contentMakeCT", "見学ルート設計"],
          ["oshima_hybrid", "PT", "contentMakePT", "プレゼン構成"],
          ["oshima_hybrid", "PD", "contentMakePD", "質問カード"],
          ["oshima_hybrid", "WS", "contentMakeWS", "高校生ワークシート"],
        ] as const
      ).map((entry) => [week, ...entry] as const),
    ),
  )("uses W%i %s main content art for %s", (week, school, type, key, label) => {
    const state = playPreparation(weekState(week, school), `pick_${type}`);
    const { resultSceneKey, tone } = state.activeEpisode!.resolved!;
    expect(state.flags.selectedContents).toEqual([type]);
    expect(resultSceneKey).toBe(key);
    expect(renderV13SceneSVG(resultSceneKey!, tone)).toContain(label);
    expect(state.logs.at(-1)?.sceneKey).toBe(key);
  });

  it.each([
    [
      8,
      ["PD"],
      "pd_rookie_pair",
      "pdSpeakerStory",
      "pdSpeakerRookieDone",
      "新入生登壇の布陣で決定",
    ],
    [
      8,
      ["PD"],
      "pd_senior_pair",
      "pdSpeakerStory",
      "pdSpeakerSeniorDone",
      "上級生登壇の布陣で決定",
    ],
    [
      8,
      ["PT"],
      "second_pd_rookie",
      "mediationStory",
      "pdSpeakerRookieDone",
      "新入生登壇の布陣で決定",
    ],
    [
      8,
      ["PT"],
      "second_pd_senior",
      "mediationStory",
      "pdSpeakerSeniorDone",
      "上級生登壇の布陣で決定",
    ],
    [
      9,
      [],
      "rush_primary",
      "contentMakeStory",
      "contentMakeRushPrimary",
      "白紙を回避",
    ],
    [
      9,
      [],
      "rush_ws",
      "contentMakeStory",
      "contentMakeRushWS",
      "WSの枠を突貫で死守",
    ],
    [
      10,
      [],
      "w10_rush_outline",
      "provisionalPracticeStory",
      "practiceZeroFrameDone",
      "骨組み確保",
    ],
    [
      10,
      [],
      "w10_rush_talk",
      "provisionalPracticeStory",
      "practiceZeroOralDone",
      "台本なし",
    ],
    [
      10,
      ["PT"],
      "w10_provisional_student",
      "provisionalPracticeStory",
      "practiceProvStudentDone",
      "進行の難所を発見",
    ],
    [
      10,
      ["PT"],
      "w10_provisional_timing",
      "provisionalPracticeStory",
      "practiceProvTimingDone",
      "巻き位置確定",
    ],
    [
      12,
      [],
      undefined,
      "readthroughOralStory",
      "readthroughOralDone",
      "役割の最終確認",
    ],
    [
      12,
      ["PT"],
      "w12_align_pages",
      "readthroughStory",
      "readthroughPagesDone",
      "ページ完全一致",
    ],
    [
      12,
      ["PT"],
      "w12_local_backup",
      "readthroughStory",
      "readthroughBackupDone",
      "ローカルPDF保存",
    ],
  ] as const)(
    "matches W%i with contents %j and choice %s to its result art",
    (week, contents, choice, setupKey, key, label) => {
      const state = weekState(week);
      state.flags.selectedContents = [...contents];
      const setup = commitWeeklyActions(state, ["preparation", "life"]);
      const episode = setup.activeEpisode!;
      expect(episode.sceneKey).toBe(setupKey);
      if (setupKey === "pdSpeakerStory") {
        expect(renderV13SceneSVG(episode.sceneKey, "normal")).toContain(
          "PD登壇者、誰に任せる？",
        );
      }
      const next = choice ? chooseEpisodeOption(setup, choice) : setup;
      const { resultSceneKey, tone } = next.activeEpisode!.resolved!;
      expect(resultSceneKey).toBe(key);
      expect(renderV13SceneSVG(resultSceneKey!, tone)).toContain(label);
      expect(next.logs.at(-1)?.sceneKey).toBe(key);
    },
  );

  it.each([
    [
      "online_ssh",
      false,
      "epilogueSurvey",
      /アンケート/,
      "事後アンケート · 高校生の感想",
    ],
    ["hongo_ct", false, "epilogueReport", /統括.*実施報告書/, "提出完了"],
    ["oshima_hybrid", true, "epilogueWiki", /Wiki/, "来年の後輩へ"],
    ["mountain_visit", false, "epilogueShinkansen", /新幹線/, "新幹線の車窓"],
    ["mountain_visit", false, "epilogueNightBus", /夜行バス/, "渋滞12時間"],
  ] as const)(
    "restores %s with Wiki %s and stored aftermath key %s",
    (school, wikiRead, key, body, label) => {
      const state = weekState(13, school);
      state.phase = "camp_result";
      state.flags.wikiRead = wikiRead;
      const candidates = Array.from({ length: 16 }, (_, seed) =>
        advanceAfterCamp({ ...state, seed }),
      );
      const game = candidates.find(
        ({ aftermathSceneKey }) => aftermathSceneKey === key,
      );
      expect(game?.aftermathSceneKey).toBe(key);
      const legacy = { ...game! };
      delete legacy.aftermathSceneKey;

      const data = new Map<string, string>();
      vi.stubGlobal("localStorage", {
        getItem: (storageKey: string) => data.get(storageKey) ?? null,
        setItem: (storageKey: string, value: string) =>
          data.set(storageKey, value),
      });
      try {
        for (const candidate of [game!, legacy]) {
          expect(saveV13Save(candidate)).toBeTruthy();
          const restored = loadV13Save()!.game;
          expect(restored.finalSummary?.aftermathBody).toMatch(body);
          expect(restored.aftermathSceneKey).toBe(candidate.aftermathSceneKey);
          expect(
            renderV13SceneSVG(
              restored.aftermathSceneKey ?? "epilogueDigest",
              "good",
            ),
          ).toContain(
            candidate.aftermathSceneKey ? label : "実施報告書＆振り返りWiki",
          );
        }
      } finally {
        vi.unstubAllGlobals();
      }
    },
  );
});

describe("v13 Batch 3 artwork follows the weekly action and its result", () => {
  function startAction(
    state: V13GameState,
    action: ActionCardId,
    setupKey: V13SceneKey,
  ) {
    const card = getWeeklyActionCards(
      state.week,
      state.schoolId,
      state.flags,
      state.metrics.preparation,
      state.weeklyPlanVariants,
    ).find(({ id }) => id === action)!;
    expect(card.sceneKey).toBe(setupKey);
    const started = commitWeeklyActions(state, [
      action,
      action === "life" ? "study" : "life",
    ]);
    expect(started.activeEpisode?.sceneKey).toBe(setupKey);
    return started;
  }

  function expectResultArt(
    state: V13GameState,
    resultSceneKey: V13SceneKey,
    tone: Tone,
    label: string,
  ) {
    expect(state.activeEpisode?.resultSceneKey).toBe(resultSceneKey);
    expect(state.activeEpisode?.resolved).toMatchObject({
      resultSceneKey,
      tone,
    });
    expect(state.logs.at(-1)).toMatchObject({ sceneKey: resultSceneKey, tone });
    expect(renderV13SceneSVG(resultSceneKey, tone)).toContain(label);
  }

  it.each<
    [
      week: number,
      action: ActionCardId,
      setupKey: V13SceneKey,
      resultKey: V13SceneKey,
      label: string,
      variantId?: string,
    ]
  >([
    [1, "meeting", "izakayaStory", "celebration", "結束UP!!"],
    [
      1,
      "life",
      "inokashiraWalkStory",
      "inokashiraWalkDone",
      "目的駅 到着！",
      "spring-run",
    ],
    [
      1,
      "life",
      "boardGameStory",
      "soloRefreshDone",
      "リフレッシュして元気回復！",
    ],
    [2, "meeting", "yakiniku", "celebration", "結束UP!!"],
    [2, "study", "chinesePairStory", "chinesePairDone", "ペア発表成功！"],
    [
      2,
      "life",
      "tutoringStory",
      "tutoringDone",
      "自分の基礎までスッキリ復習！",
    ],
    [
      3,
      "life",
      "bicycleParkStory",
      "soloRefreshDone",
      "リフレッシュして元気回復！",
    ],
    [
      5,
      "meeting",
      "muskanCurryStory",
      "muskanCurryDone",
      "ムスカンのカレー＆ビリヤニ",
      "welcome-yakiniku",
    ],
    [
      5,
      "study",
      "resumeStudyStory",
      "resumeStudyDone",
      "レジュメ発表＆質問クリア",
    ],
    [6, "study", "langQuizStory", "langQuizDone", "単語・熟語セクション満点"],
    [
      6,
      "study",
      "commutePracticeStory",
      "commutePracticeDone",
      "中国語中級の発表当番",
      "train-presentation",
    ],
    [7, "study", "reportRushStory", "reportRushDone", "締切より早めに提出完了"],
    [
      8,
      "meeting",
      "teamLunchStory",
      "teamLunchDone",
      "食後の雑談で大盛り上がり",
    ],
    [
      8,
      "meeting",
      "rookieSlideStory",
      "rookieSlideDone",
      "見本スライド 1枚完成！",
      "rookie-slide",
    ],
    [
      10,
      "meeting",
      "slackRemindStory",
      "slackRemindDone",
      "返信が続々到着",
      "slack-reminder",
    ],
    [
      10,
      "life",
      "komabaWalkStory",
      "soloRefreshDone",
      "リフレッシュして元気回復！",
    ],
  ])(
    "uses W%i %s art from %s to %s",
    (week, action, setupKey, resultKey, label, variantId) => {
      const state = weekState(week);
      if (variantId)
        state.weeklyPlanVariants = { [week]: { [action]: variantId } };
      const started = startAction(state, action, setupKey);
      expect(started.activeEpisode?.variantId).toBe(variantId);
      expectResultArt(started, resultKey, "good", label);
    },
  );

  it.each([
    [
      2,
      "listen_teacher",
      "preparation",
      "zoomStory",
      "zoomDone",
      "good",
      "確認メール送信済み",
    ],
    [
      2,
      "focus_student",
      "preparation",
      "zoomStory",
      "zoomStudentDone",
      "good",
      "生徒目線で合意！",
    ],
    [
      3,
      "structured",
      "preparation",
      "surveyStory",
      "surveyStructuredDone",
      "good",
      "選択式で送付完了！",
    ],
    [
      4,
      "solo_ai",
      "preparation",
      "examForceStory",
      "examForceSoloDone",
      "bad",
      "企画資料（ひとりで完成）",
    ],
    [
      4,
      "empty_mtg",
      "preparation",
      "examForceStory",
      "examForceMtgDone",
      "bad",
      "来たのは1年生ひとり",
    ],
    [
      6,
      "concept_todai",
      "preparation",
      "conceptStory",
      "conceptDoneTodai",
      "good",
      "いざ行こう、東大へ！",
    ],
    [
      6,
      "concept_daily",
      "preparation",
      "conceptStory",
      "conceptDoneDaily",
      "good",
      "日常の悩みに寄り添う",
    ],
    [
      6,
      "concept_career",
      "preparation",
      "conceptStory",
      "conceptDoneCareer",
      "good",
      "進路の選択肢を広げる",
    ],
    [
      6,
      "invite_dinner",
      "meeting",
      "walkHomeStory",
      "romanceDinnerDone",
      "good",
      "距離がぐっと縮まった",
    ],
    [
      6,
      "focus_project",
      "meeting",
      "walkHomeStory",
      "walkHomeStationDone",
      "good",
      "駅前で見送り",
    ],
    [
      11,
      "w11_force_light",
      "preparation",
      "finalsForceStory",
      "finalsForceShortDone",
      "good",
      "連絡とファイル整理だけ完了",
    ],
    [
      11,
      "w11_force_slides",
      "preparation",
      "finalsForceStory",
      "examPanic",
      "bad",
      "ピンチ発生…",
    ],
  ] as const)(
    "resolves W%i choice %s with its matching artwork",
    (week, choice, action, setupKey, resultKey, tone, label) => {
      const started = startAction(weekState(week), action, setupKey);
      const resolved = chooseEpisodeOption(started, choice);
      expectResultArt(resolved, resultKey, tone, label);
    },
  );

  it.each([
    [
      "unsent",
      { surveySent: false },
      "surveyUncollectedStory",
      ["imagine_forward", "extra_survey"],
    ],
    [
      "too few responses",
      { surveySent: false, mayAutoFallback: true },
      "surveyUncollectedStory",
      ["imagine_forward", "extra_survey"],
    ],
    [
      "structured",
      { surveySent: true, surveyStyle: "structured" },
      "surveyAnalysisStory",
      ["focus_daily", "focus_meaning"],
    ],
    [
      "freeform",
      { surveySent: true, surveyStyle: "freeform" },
      "surveyAnalysisStory",
      ["face_meaning", "pick_daily"],
    ],
  ] as const)(
    "uses W5 analysis artwork for a survey with %s",
    (_, flags, setupKey, choices) => {
      const expectedArt = {
        imagine_forward: ["surveyHypothesisDone", "normal", "仮説整理"],
        extra_survey: ["surveyFollowupSentDone", "good", "追加回答を回収"],
        focus_daily: ["surveyInsightDailyDone", "good", "日常悩み軸を抽出"],
        focus_meaning: [
          "surveyInsightCareerDone",
          "good",
          "進路と将来像の全体整理",
        ],
        face_meaning: [
          "surveyFreeformMeaningDone",
          "good",
          "進路の問いを深掘り",
        ],
        pick_daily: ["surveyFreeformCampusDone", "good", "等身大の話題を回収"],
      } as const;
      const state = weekState(5);
      Object.assign(state.flags, flags);
      const started = startAction(state, "preparation", setupKey);
      expect(started.activeEpisode?.choices?.map(({ id }) => id)).toEqual(
        choices,
      );
      for (const choice of choices) {
        const [key, tone, label] = expectedArt[choice];
        expectResultArt(chooseEpisodeOption(started, choice), key, tone, label);
      }
    },
  );

  it.each([4, 11])(
    "uses exam break artwork on the disabled W%i meeting card",
    (week) => {
      const { schoolId, flags } = weekState(week);
      const card = getWeeklyActionCards(week, schoolId, flags).find(
        ({ id }) => id === "meeting",
      );
      expect(card).toMatchObject({
        disabled: true,
        sceneKey: "examBreakMeetingCard",
      });
      expect(renderV13SceneSVG("examBreakMeetingCard", "normal")).toContain(
        "班会はお休み",
      );
    },
  );
});

describe("v13 text and art follow the weekly action history", () => {
  it.each(SCHOOL_OPTIONS)(
    "introduces the W1 notes used in the W2 Zoom for $name",
    ({ id, name }) => {
      const prepared = playPreparation(
        { ...weekState(1), schoolId: id },
        "deep_list",
      );
      expect(prepared.activeEpisode?.body).toContain("議事録");
      const nextWeek = advanceAfterEpisode(advanceAfterEpisode(prepared));
      const zoom = commitWeeklyActions(advanceFromCutin(nextWeek), [
        "preparation",
        "life",
      ]).activeEpisode;
      expect(zoom?.body).toContain(`先週作った議事録をもとに、${name}`);
    },
  );

  it.each([
    ["structured", false],
    ["structured", true],
    ["freeform", false],
    ["freeform", true],
  ] as const)(
    "shows the sent survey for W3 %s, Zoom completed %s",
    (choice, zoomChecked) => {
      const state = weekState(3);
      state.flags.zoomChecked = zoomChecked;
      const sent = playPreparation(state, choice);
      const episode = sent.activeEpisode!;
      expect(episode.sceneKey).toBe("surveyStory");
      expect(
        episode.body.includes("先生にメールで生徒への配布をお願いした"),
      ).toBe(!zoomChecked);
      expect(sent.flags.surveySent).toBe(true);
      expect(sent.flags.surveyStyle).toBe(choice);
      const key =
        choice === "structured" ? "surveyStructuredDone" : "surveyFreeformDone";
      expect(episode.resolved?.resultSceneKey).toBe(key);
      expect(sent.logs.at(-1)?.sceneKey).toBe(key);
    },
  );

  it("handles W5 recovery when W1 was done and the W3 survey was skipped", () => {
    const w5 = playThroughWeeks(
      weekState(1),
      (s) =>
        s.week === 1
          ? ["preparation", "life"]
          : s.week === 4
            ? ["study", "life"]
            : ["meeting", "life"],
      undefined,
      4,
    );
    expect(w5.flags).toMatchObject({
      mayPrepCount: 1,
      surveySent: false,
      mayAutoFallback: false,
    });
    const card = getWeeklyActionCards(5, w5.schoolId, w5.flags).find(
      ({ id }) => id === "preparation",
    );
    expect(card?.sceneKey).toBe("surveyUncollectedStory");
    expect(card?.planSummary).toContain("聞き取りか簡易フォーム");

    const started = commitWeeklyActions(advanceFromCutin(w5), [
      "preparation",
      "life",
    ]);
    expect(started.activeEpisode?.body).toContain(
      "生徒の関心や悩みがまだ見えてこない",
    );
    const interview = chooseEpisodeOption(started, "imagine_forward");
    const followup = chooseEpisodeOption(started, "extra_survey");
    expect(interview.activeEpisode?.resolved?.outcomeBody).toContain(
      "先生に生徒の普段の様子を聞き",
    );
    expect(interview.activeEpisode?.resolved?.resultSceneKey).toBe(
      "surveyHypothesisDone",
    );
    expect(followup.activeEpisode?.resolved?.outcomeBody).toContain(
      "簡易フォームを配布",
    );
    expect(followup.activeEpisode?.resolved?.outcomeBody).not.toContain(
      "追加アンケート",
    );
    expect(followup.flags.surveyInsight).toBe("followup");
  });

  it("records the specific missed preparation steps when W4 alone was forced", () => {
    const w5 = playThroughWeeks(
      weekState(1),
      (s) => (s.week === 4 ? ["preparation", "life"] : ["meeting", "life"]),
      () => "solo_ai",
      4,
    );
    expect(w5.flags).toMatchObject({
      mayPrepCount: 0,
      brokeExamBreak: true,
      mayAutoFallback: true,
    });
    expect(w5.logs.find(({ id }) => id === "w4-may-fallback")).toMatchObject({
      body: expect.stringContaining(
        "対象校分析・先生とのZoom・事前アンケートの送付が未実施",
      ),
      sceneKey: "surveyUncollectedStory",
    });
    expect(
      w5.logs.find(({ id }) => id === "w4-may-fallback")?.body,
    ).not.toMatch(/0回|一度も/);
    const survey = commitWeeklyActions(advanceFromCutin(w5), [
      "preparation",
      "life",
    ]);
    expect(survey.activeEpisode?.body).toContain(
      "統括が生徒の関心や悩みを聞くために回した",
    );
    expect(
      chooseEpisodeOption(survey, "imagine_forward").activeEpisode?.resolved
        ?.outcomeBody,
    ).toContain("今ある回答");
  });

  it.each([4, 11])(
    "uses W%i life-only, cold, and study logs in the exam details",
    (week) => {
      const state = weekState(week);
      state.metrics.study = 65;
      const cutin: V13GameState = {
        ...state,
        variant: "energy",
        phase: "cutin",
        cutinKind: "exam",
      };
      const choose = resolveActionCountRoll(advanceFromCutin(cutin), 1);
      expect(choose.weekActionLimit).toBe(1);

      const life = commitWeeklyActions(choose, ["life"]);
      const cold = advanceFromCutin({ ...cutin, cutinKind: "cold" });
      const study = commitWeeklyActions(choose, ["study"]);
      const details = (episode: V13GameState) => {
        const ready = advanceAfterEpisode(episode);
        return (
          week === 4
            ? resolveMidterm(ready).midtermResult
            : resolveFinals(ready).finalsResult
        )!.details;
      };
      expect(details(life)).toContainEqual({
        text: expect.stringContaining("対策に時間を取らないまま"),
        outcome: "neutral",
      });
      expect(details(cold)).toContainEqual({
        text: expect.stringMatching(/風邪.*休養/),
        outcome: "neutral",
      });
      for (const episode of [life, cold]) {
        expect(
          details(episode)
            .map(({ text }) => text)
            .join(""),
        ).not.toMatch(/シケプリ|過去問|直前に追い込んだ/);
      }
      expect(details(study)).toContainEqual({
        text: expect.stringContaining(
          week === 4 ? "レポートと過去問" : "シケプリ・過去問",
        ),
        outcome: "good",
      });
    },
  );

  it.each(["CT", "PT", "PD", "WS"] as const)(
    "matches W9 polish wording to %s",
    (type) => {
      const state = weekState(9);
      state.flags.selectedContents = [type];
      const card = getWeeklyActionCards(9, state.schoolId, state.flags).find(
        ({ id }) => id === "preparation",
      );
      const episode = playPreparation(state, "polish_timing").activeEpisode!;
      const workshop = type === "WS";
      expect(card?.planSummary.includes("ワーク")).toBe(workshop);
      expect(episode.body.includes("ワーク")).toBe(workshop);
      expect(
        [
          card?.planSummary,
          episode.body,
          episode.resolved?.choiceLabel,
          episode.resolved?.outcomeBody,
        ].join(" "),
      ).not.toMatch(/70分|15分/);
      expect(episode.resolved?.choiceLabel?.includes("ワーク")).toBe(workshop);
      expect(episode.resolved?.outcomeBody.includes("ワーク")).toBe(workshop);
    },
  );

  it("shows the W10 snack visit before any production or rehearsal", () => {
    const state = weekState(10);
    const card = getWeeklyActionCards(10, state.schoolId, state.flags).find(
      ({ id }) => id === "meeting",
    );
    const gathering = commitWeeklyActions(state, ["meeting", "life"]);
    expect(card?.planSummary).toContain("差し入れ");
    expect(gathering.activeEpisode?.body).toContain(
      "本番が近づくなか班員が部室に",
    );
    expect(
      [gathering.activeEpisode?.body, card?.planSummary].join(""),
    ).not.toMatch(/練習会|資料づくり|ヘトヘト/);
  });

  it("confirms oral roles without material checks in W12 and carries them into W13", () => {
    const state = weekState(12);
    state.metrics.preparation = 79;
    const card = getWeeklyActionCards(12, state.schoolId, state.flags).find(
      ({ id }) => id === "preparation",
    );
    expect(card?.planSummary).toContain("口頭");
    const oral = commitWeeklyActions(state, ["preparation", "life"]);
    expect(oral.activeEpisode?.body).toContain("資料が1本もない");
    expect(oral.activeEpisode?.sceneKey).toBe(card?.sceneKey);
    expect(oral.activeEpisode?.choices).toBeUndefined();
    expect(oral.activeEpisode?.resolved?.outcomeBody).toContain(
      "進行役と質問を受ける担当",
    );
    expect(oral.flags).toMatchObject({
      selectedContents: [],
      readthroughDone: false,
      noContradiction: false,
      localBackupDone: false,
    });
    expect(oral.metrics.preparation).toBe(79);
    const w13 = advanceAfterEpisode(advanceAfterEpisode(oral));
    const live = resolveLive(advanceFromCutin(w13)).liveResult;
    expect(live?.tone).toBe("bad");
    expect(live?.scenes.find(({ id }) => id === "prep-check")).toMatchObject({
      text: expect.stringMatching(/直前に決めた担当.*資料が揃わず/),
      sceneKey: "livePrepCheckZero",
    });
  });

  it("redirects legacy W12 saves that offered material checks with zero contents", () => {
    const state = weekState(12);
    state.flags.selectedContents = ["PT"];
    const legacy = commitWeeklyActions(state, ["preparation", "life"]);
    legacy.flags.selectedContents = [];
    const resolved = chooseEpisodeOption(legacy, "w12_local_backup");
    expect(resolved.activeEpisode?.resolved?.outcomeBody).toContain(
      "進行役と質問を受ける担当",
    );
    expect(resolved.flags.localBackupDone).toBe(false);
    expect(resolved.logs).toHaveLength(1);
  });

  it.each(["readthroughOralDone", "liveStageReady"] as const)(
    "carries W12 oral coordination forward from a %s log",
    (sceneKey) => {
      const oral = commitWeeklyActions(weekState(12), ["preparation", "life"]);
      const live = resolveLive({
        ...oral,
        week: 13,
        phase: "live_ready",
        logs: oral.logs.map((entry) => ({ ...entry, sceneKey })),
      });
      expect(live.liveResult?.scenes[2].text).toContain("直前に決めた担当");
    },
  );
});

describe("v13 preparation and finale regression paths", () => {
  it.each([
    [[], "勉強一筋！でも、それでよかったの……？", "企画のコンテンツは未制作"],
    [["PT"], "文武両道を貫いた堅実な班長", "進振りも企画も投げ出さず"],
  ] as const)(
    "awards the study title for content %j",
    (contents, title, note) => {
      const ready = weekState(13);
      ready.phase = "live_ready";
      ready.flags.selectedContents = [...contents];
      ready.metrics = { preparation: 40, study: 65, bond: 40, condition: 60 };
      const finished = playThroughWeeks(ready, () => []);

      expect(finished.metrics.study).toBe(65);
      expect(finished.finalSummary).toMatchObject({
        overallTitle: title,
        overallNote: expect.stringContaining(note),
      });
    },
  );

  it("recaps missed preparation using the setbacks that occurred during the live event", () => {
    const finished = playThroughWeeks(
      { ...createV13State("novel", "mountain_visit"), weeklyPlanVariants: {} },
      (s) => (s.week === 12 ? ["study", "meeting"] : ["study", "life"]),
    );
    expect(finished.phase).toBe("final_summary");
    expect(finished.flags).toMatchObject({
      zoomChecked: false,
      selectedContents: [],
      practiceDone: false,
      localBackupDone: false,
      readthroughDone: false,
      mayAutoFallback: true,
      sendaiTripDone: false,
    });
    const links = finished.finalSummary!.causalLinks;
    expect(links).toMatchObject([
      {
        id: "format",
        cause: expect.stringContaining("予備資料を用意できなかった"),
        tone: "bad",
      },
      {
        id: "content",
        effect: expect.stringContaining("自己紹介"),
        tone: "bad",
      },
      {
        id: "prep-check",
        cause: expect.stringContaining("資料が揃わなかった"),
        tone: "bad",
      },
      { id: "extra", weekLabel: "W1〜3・5月", tone: "bad" },
    ]);
    for (const { cause, effect } of links) assertCleanText(cause + effect);
  });

  it("recaps provisional practice when no completed readthrough corrected the materials", () => {
    const state = weekState(13);
    state.phase = "live_ready";
    state.flags.selectedContents = ["PT"];
    state.flags.provisionalPracticeDone = true;
    state.flags.zoomChecked = true;
    const finished = playThroughWeeks(state, () => ["study", "life"]);
    const links = finished.finalSummary!.causalLinks;
    expect(links).toHaveLength(3);
    expect(links.find(({ id }) => id === "prep-check")).toMatchObject({
      cause: expect.stringContaining("仮資料で練習"),
      effect: expect.stringMatching(/配布資料.*台本/),
      tone: "bad",
    });
    expect(links.find(({ id }) => id === "format")?.tone).toBe("bad");
  });

  it("calls the W7 preparation the main content and keeps W8 production coherent", () => {
    const state = weekState(7);
    for (const juneAutoFallback of [false, true]) {
      state.flags.juneAutoFallback = juneAutoFallback;
      const card = getWeeklyActionCards(7, state.schoolId, state.flags).find(
        ({ id }) => id === "preparation",
      )!;
      const episode = commitWeeklyActions(state, [
        "preparation",
        "life",
      ]).activeEpisode!;
      expect(card.planTitle).toBe("メインコンテンツを決めて作成");
      expect(episode.title).toBe("メインコンテンツの作成");
      expect(JSON.stringify({ card, episode })).not.toContain("1本目");
    }
    const week8 = weekState(8);
    expect(
      commitWeeklyActions(week8, ["preparation", "life"]).activeEpisode?.title,
    ).toBe("メインコンテンツの作成");
    week8.flags.selectedContents = ["PT"];
    expect(
      commitWeeklyActions(week8, ["preparation", "life"]).activeEpisode?.title,
    ).toBe("2本目のコンテンツ作成と役割分担");
  });

  it("derives the same live scenes and verdict in every variant", () => {
    const base = weekState(13);
    base.phase = "live_ready";
    const strong = {
      ...base.flags,
      selectedContents: ["PT", "WS"] as const,
      polishTextDone: true,
      practiceDone: true,
      readthroughDone: true,
    };
    const check = (
      state: V13GameState,
      tone: "good" | "normal" | "bad",
      badCount: number,
    ) => {
      const reference = resolveLive(state).liveResult!;
      for (const { id } of V13_VARIANTS) {
        for (const face of [undefined, 1, 10] as const) {
          const result = resolveLive(
            { ...state, variant: id },
            face,
          ).liveResult!;
          expect(result).toEqual(reference);
          expect(result.face).toBeUndefined();
          expect(result.tone).toBe(tone);
          expect(
            result.scenes.slice(0, 4).map((scene) => scene.sceneKey),
          ).toEqual([
            "liveFormatScene",
            state.flags.selectedContents.length === 0
              ? "liveContentZero"
              : "liveContentScene",
            state.flags.selectedContents.length === 0
              ? "livePrepCheckZero"
              : "livePrepCheckScene",
            "liveExtraScene",
          ]);
          expect(result.scenes.slice(4)).toEqual([
            expect.objectContaining({ id: "snapshot" }),
          ]);
          expect(
            result.scenes.filter((scene) => scene.outcome === "bad"),
          ).toHaveLength(badCount);
          for (const scene of result.scenes) {
            expect(scene.id).toBeTruthy();
            expect(scene.kicker).toBeTruthy();
            expect(scene.title).toBeTruthy();
            expect(scene.text.length).toBeLessThanOrEqual(140);
            assertCleanText(scene.text);
          }
        }
      }
    };
    check(base, "bad", 3);
    const prepared: V13GameState = {
      ...base,
      metrics: { ...base.metrics, preparation: 90 },
      flags: { ...strong, selectedContents: [...strong.selectedContents] },
    };
    check(prepared, "good", 0);
    check(
      {
        ...prepared,
        metrics: { ...prepared.metrics, preparation: 65 },
        flags: { ...prepared.flags, readthroughDone: false },
      },
      "normal",
      0,
    );
  });

  it("advances through distinct afterparty, camp and optional romance phases", () => {
    const ready = weekState(13);
    ready.phase = "live_ready";
    ready.metrics.preparation = 60;
    ready.flags.selectedContents = ["PT"];
    const afterparty = advanceAfterLive(resolveLive(ready));
    expect(afterparty.phase).toBe("afterparty_result");
    expect(["afterpartyDone", "afterpartyYukariDone"]).toContain(
      afterparty.afterpartyResult?.sceneKey,
    );
    expect(afterparty.campResult).toBeNull();
    const camp = advanceAfterAfterparty(afterparty);
    expect(camp.phase).toBe("camp_result");
    expect(camp.campResult).toMatchObject({
      sceneKey: "summerCampAllDone",
      summary: expect.stringMatching(
        /貸切バス.*千葉.*山梨.*観光.*半分貸し切.*宴会.*BBQ.*翌日.*観光.*バスで帰京/,
      ),
    });
    expect(camp.campResult).not.toHaveProperty("romanceEpilogue");
    expect(advanceAfterCamp(camp).phase).toBe("final_summary");

    const romance = advanceAfterCamp({
      ...camp,
      flags: { ...camp.flags, romanceRoute: true },
    });
    expect(romance.phase).toBe("romance_choice");
    expect(romance.romanceChoice?.sceneKey).toBe("romanceChoiceStory");
    const resolution = resolveRomanceChoice(romance, "keep");
    expect(resolution.phase).toBe("romance_result");
    expect(resolution.romanceEpilogue?.sceneKey).toBe("romanceEnding");
    expect(advanceAfterRomance(resolution).phase).toBe("final_summary");
  });

  it("keeps W6 romance choices from producing late scenes when preparation is neglected", () => {
    const intro = chooseEpisodeOption(
      commitWeeklyActions(weekState(6), ["meeting", "life"]),
      "invite_dinner",
    );
    expect(intro.flags.romanceRoute).toBe(true);
    for (const [preparation, contents, bothFallbacks] of [
      [60, [], false],
      [29, ["PT"], false],
      [60, ["PT"], true],
    ] as const) {
      const flags = {
        ...intro.flags,
        selectedContents: [...contents],
        mayAutoFallback: bothFallbacks,
        juneAutoFallback: bothFallbacks,
      };
      for (const week of [10, 12]) {
        const state = weekState(week);
        state.metrics.preparation = preparation;
        state.flags = flags;
        const meeting = commitWeeklyActions(state, ["meeting", "life"]);
        expect(meeting.activeEpisode?.sceneKey).toBe(
          week === 10 ? "snacksVisitStory" : "eveRallyStory",
        );
        expect(meeting.flags.romanceDeepened).toBe(false);
        expect(meeting.flags.romanceSealed).toBe(false);
      }
      const ready = weekState(13);
      ready.phase = "live_ready";
      ready.flags = flags;
      ready.metrics.preparation = preparation;
      const ended = advanceAfterCamp(
        advanceAfterAfterparty(advanceAfterLive(resolveLive(ready))),
      );
      expect(ended.phase).toBe("final_summary");
      expect(ended.romanceEpilogue).toBeNull();
    }
  });

  it("fills the concept after W5 preparation and W6 without preparation", () => {
    const state = playThroughWeeks(
      weekState(5),
      (week) => (week.week === 5 ? ["preparation", "life"] : ["study", "life"]),
      undefined,
      6,
    );
    expect(state.flags.junePrepCount).toBe(1);
    expect(state.flags.conceptAxis).toBe("todai");
    expect(state.flags.juneAutoFallback).toBe(true);
    const production = commitWeeklyActions(advanceFromCutin(state), [
      "preparation",
      "life",
    ]);
    expect(production.activeEpisode?.body).toContain(
      "コンセプトが固まりきらないまま、統括の仮案",
    );
  });

  it.each([
    [
      "polish_slides",
      "polishTextDone",
      "後ろの席までくっきり大きな文字",
      "時間配分がピタッと収まった",
    ],
    [
      "polish_timing",
      "polishTimeDone",
      "時間配分がピタッと収まった",
      "後ろの席までくっきり大きな文字",
    ],
  ] as const)(
    "keeps %s separate in W9 art and PT payoff",
    (choice, key, present, absent) => {
      const state = playThroughWeeks(
        weekState(7),
        (week) =>
          week.week === 8 ? ["study", "life"] : ["preparation", "life"],
        (week) => (week.week === 7 ? "pick_PT" : choice),
        8,
      );
      const polished = playPreparation(advanceFromCutin(state), choice);
      expect(polished.activeEpisode?.resolved?.resultSceneKey).toBe(key);
      expect(polished.flags.polishDone).toBe(true);
      expect(polished.flags.polishTextDone).toBe(key === "polishTextDone");
      expect(polished.flags.polishTimeDone).toBe(key === "polishTimeDone");
      expect(polished.flags.contentDraftCount).toBe(1);
      expect(polished.flags.selectedContents).toEqual(["PT"]);

      const practice = advanceFromCutin(
        advanceAfterEpisode(advanceAfterEpisode(polished)),
      );
      const rehearsal = commitWeeklyActions(practice, ["preparation", "life"]);
      expect(rehearsal.activeEpisode?.title).toContain("仮資料");
      expect(rehearsal.activeEpisode?.body).toContain("プレゼン発表の1本だけ");
      expect(rehearsal.activeEpisode?.body).toContain("2本目はまだ手つかず");

      const result = resolveLive({
        ...polished,
        week: 13,
        phase: "live_ready",
      }).liveResult!;
      expect(result.scenes[1].text).toContain(present);
      expect(result.scenes[1].text).not.toContain(absent);
    },
  );

  it("uses clubroom and local-map art for the W3 conversation across all schools", () => {
    for (const { id: schoolId } of SCHOOL_OPTIONS) {
      const state = { ...weekState(3), schoolId };
      const card = getWeeklyActionCards(3, schoolId).find(
        ({ id }) => id === "meeting",
      )!;
      const episode = commitWeeklyActions(state, [
        "meeting",
        "life",
      ]).activeEpisode!;
      expect(card.sceneKey).toBe("clubLocalInfoDone");
      expect(episode.sceneKey).toBe(card.sceneKey);
      expect(episode.body).toContain("部室");
      expect(episode.resolved?.resultSceneKey).toBe("rumorMap");
    }
  });

  it("keeps preparation and study artwork aligned with the resolved activity", () => {
    for (const week of [4, 11]) {
      const study = commitWeeklyActions(weekState(week), ["study", "life"]);
      expect(study.activeEpisode?.sceneKey).toBe("examPrep");
      expect(study.activeEpisode?.resolved?.resultSceneKey).toBe("studyDone");
    }

    const late = weekState(9);
    const card = getWeeklyActionCards(9, late.schoolId, late.flags).find(
      ({ id }) => id === "preparation",
    );
    expect(card?.sceneKey).toBe("contentMakeStory");
    const rushed = playPreparation(late, "rush_primary").activeEpisode;
    expect(rushed?.sceneKey).toBe("contentMakeStory");
    expect(rushed?.resolved?.resultSceneKey).toBe("contentMakeRushPrimary");
  });

  it.each(SCHOOL_OPTIONS)(
    "selects one consistent aftermath for $id from the school's format and Wiki history",
    ({ id }) => {
      const seen = new Set<V13SceneKey>();
      for (let seed = 0; seed < 32; seed += 1) {
        const state = {
          ...weekState(13, id),
          seed,
          phase: "camp_result" as const,
        };
        const completed = advanceAfterCamp(state);
        const summary = completed.finalSummary!;
        expect(advanceAfterCamp(state).finalSummary).toEqual(summary);
        const { aftermathBody, shinkansenNote } = summary;
        expect(shinkansenNote).toBeNull();
        expect(aftermathBody.length).toBeLessThanOrEqual(130);
        assertCleanText(aftermathBody);
        seen.add(completed.aftermathSceneKey!);

        const withWiki = advanceAfterCamp({
          ...state,
          flags: { ...state.flags, wikiRead: true },
        });
        if (id === "mountain_visit") {
          expect(aftermathBody).toMatch(/新幹線.*アンケート|夜行バス.*12時間/);
          expect(withWiki.finalSummary?.aftermathBody).toBe(aftermathBody);
        } else {
          expect(aftermathBody).toMatch(/事後アンケート|統括.*実施報告書/);
          expect(aftermathBody).not.toMatch(/新幹線|夜行バス|Wiki/);
          expect(withWiki.aftermathSceneKey).toBe("epilogueWiki");
          expect(withWiki.finalSummary?.aftermathBody).toMatch(/先輩|体験記/);
        }
      }
      expect(seen).toEqual(
        new Set(
          id === "mountain_visit"
            ? ["epilogueShinkansen", "epilogueNightBus"]
            : ["epilogueSurvey", "epilogueReport"],
        ),
      );
    },
  );

  it("uses the rookie and Komaba artwork, and keeps post-exam study separate from travel", () => {
    const rookie = commitWeeklyActions(weekState(9), ["meeting", "life"]);
    expect(
      chooseEpisodeOption(rookie, "warm_watch").activeEpisode?.resultSceneKey,
    ).toBe("rookieWaitDone");

    const life = commitWeeklyActions(weekState(11), [
      "life",
      "study",
    ]).activeEpisode!;
    expect(
      getWeeklyActionCards(11, "oshima_hybrid").find(
        (card) => card.id === "life",
      )?.sceneKey,
    ).toBe("komabaWalkStory");
    expect(life.sceneKey).toBe("komabaWalkStory");
    expect(life.resolved?.resultSceneKey).toBe("komabaWalkDone");

    const study = commitWeeklyActions(weekState(12), ["study", "life"]);
    expect(study.activeEpisode?.resolved?.deltas).toEqual({
      study: 9,
      condition: -8,
    });
    expect(advanceAfterEpisode(study).flags.sendaiTripDone).toBe(true);
  });

  it("carries W10 study into the W11 episode and places mediation in preparation", () => {
    const beforeStudy = commitWeeklyActions(weekState(11), ["study", "life"]);
    expect(beforeStudy.activeEpisode?.body).toContain("途方に暮れ");
    const studied = commitWeeklyActions(weekState(10), ["study", "life"]);
    const following = advanceFromCutin(
      advanceAfterEpisode(advanceAfterEpisode(studied)),
    );
    const finalStudy = commitWeeklyActions(following, ["study", "life"]);
    expect(finalStudy.activeEpisode?.body).toContain(
      "過去問を解いておいたおかげ",
    );

    const production = weekState(8);
    production.flags.selectedContents = ["PT"];
    expect(
      commitWeeklyActions(production, ["meeting", "life"]).activeEpisode?.title,
    ).toContain("ランチ");
    const mediated = playPreparation(production, "second_pd_rookie");
    expect(mediated.flags.mediationDone).toBe(true);
    expect(mediated.activeEpisode?.categoryLabel).toBe("企画作成");
  });

  it("requires all three metrics for the highest title even when the live result is good", () => {
    const ready = weekState(13);
    ready.phase = "live_ready";
    ready.flags.selectedContents = ["PT", "WS"];
    ready.flags.practiceDone = true;
    ready.flags.readthroughDone = true;
    ready.flags.polishTextDone = true;
    ready.metrics = { preparation: 92, study: 86, bond: 35, condition: 60 };
    const camp = advanceAfterAfterparty(advanceAfterLive(resolveLive(ready)));
    expect(camp.liveResult?.tone).toBe("good");
    expect(advanceAfterCamp(camp).finalSummary?.overallTitle).not.toBe(
      "語り継がれる名班長",
    );
    const balanced = { ...camp, metrics: { ...camp.metrics, bond: 55 } };
    expect(advanceAfterCamp(balanced).finalSummary?.overallTitle).toBe(
      "語り継がれる名班長",
    );
  });
});
