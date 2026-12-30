import {
  memo,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { puppetPersonSVG } from "../art/rouletteArt";
import { type GlossaryEntry } from "./rouletteGlossary";
import { rankFromPoints } from "../game/rouletteRank";
import type { Face, Tone } from "../game/rouletteStories";
import { renderV13SceneSVG } from "../art/v13Art";
import { v13Audio } from "../audio/v13Audio";
import {
  actionCountWheelForCondition,
  advanceAfterAfterparty,
  advanceAfterCamp,
  advanceAfterEpisode,
  advanceAfterFinals,
  advanceAfterLive,
  advanceAfterMidterm,
  advanceAfterRomance,
  advanceFromCutin,
  chooseEpisodeOption,
  commitWeeklyActions,
  createV13State,
  finalsWheelForStudy,
  isExamWeek,
  midtermWheelForStudy,
  resolveActionCountRoll,
  resolveFinals,
  resolveLive,
  resolveLiveCall,
  resolveLiveDecision,
  resolveMidterm,
  resolveRomanceChoice,
} from "../game/v13Engine";
import {
  getSchoolOption,
  getWeeklyActionCards,
  isRomanceEligible,
  SCHOOL_OPTIONS,
  WEEK_CALENDAR_LABELS,
} from "../game/v13Events";
import type {
  ActionCardId,
  SchoolId,
  V13GameState,
  V13Metrics,
  V13Variant,
} from "../game/v13Types";
import { V13RouletteWheel } from "./V13RouletteWheel";
import { buttonSound, prefersReducedMotion } from "./playerInteractions";
import { FlowingText, GlossaryPopover, type TextRevealMode } from "./StoryText";
import {
  StatusGrowthCard,
  buildStatusRecords,
  useSequentialGrowth,
  completedGrowth,
  waitingGrowth,
  METRIC_LABELS,
  METRIC_ORDER,
  type StatusChangeRecord,
} from "./StatusGrowthCard";
import {
  ClosingStage,
  ExamResultStage,
  LiveResultStage,
  FinalSummaryStages,
  RomanceChoiceStage,
  ResultDetails,
  MIDTERM_TONE_LABELS,
  FINALS_TONE_LABELS,
} from "./ClosingStages";
import { V13Tutorial } from "./V13Tutorial";
import {
  clearV13Save,
  formatSavedAtJa,
  isV13SaveFinished,
  loadV13Save,
  saveV13Save,
} from "../storage/v13Save";
import { CloudPanel } from "../solo/CloudPanel";
import "./storyAnim.css";
import "./v13.css";

const MILESTONE_CUTINS: Partial<
  Record<
    V13GameState["phase"],
    {
      kind: "exam" | "climax";
      eyebrow: string;
      title: string;
      buttonLabel: string;
    }
  >
> = {
  midterm_ready: {
    kind: "exam",
    eyebrow: "MIDTERM EXAM",
    title: "中間試験＆レポート",
    buttonLabel: "試験へ向かう",
  },
  finals_ready: {
    kind: "exam",
    eyebrow: "FINAL EXAM",
    title: "期末テスト",
    buttonLabel: "試験へ向かう",
  },
  afterparty_result: {
    kind: "climax",
    eyebrow: "AFTERPARTY",
    title: "企画当日の打ち上げ",
    buttonLabel: "打ち上げへ進む",
  },
  camp_result: {
    kind: "climax",
    eyebrow: "SUMMER CAMP",
    title: "FairWind 夏合宿",
    buttonLabel: "夏合宿へ進む",
  },
};

function fallbackCutinFor({ phase, week, flags, cutinKind }: V13GameState) {
  if (phase !== "cutin") return;
  if (week === 5 && flags.mayAutoFallback) {
    return {
      eyebrow: "5月の事前準備が未実施",
      title: "統括が仮アンケートを代行！",
      note: "対象校分析・先生とのZoom・事前アンケートが未実施。統括が最低限の連絡を取り、仮アンケートを回してくれた。",
    };
  }
  if (week === 7 && flags.juneAutoFallback) {
    return {
      eyebrow: "コンセプト未決",
      title: "統括の仮コンセプトで制作へ！",
      note: "コンセプトを決めきれなかったため、統括が仮の軸を切って制作フェーズへ進めた。",
    };
  }
  const contentCount = flags.selectedContents.length;
  if (week === 10 && contentCount < 2) {
    return {
      eyebrow: "制作が未完了",
      title:
        contentCount === 0
          ? "資料が白紙のまま練習会週へ！"
          : "2本目が未完成のまま練習会週へ！",
      note:
        cutinKind === "cold"
          ? "今週は体調を崩し、練習会を見送って休養する。"
          : "練習会を開く場合は、準備できた範囲で仮の練習会を行う。",
    };
  }
}

function isReadyRouletteButton(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLButtonElement &&
    target.classList.contains("v13-spin-btn") &&
    !target.disabled &&
    target.dataset.charging !== "true"
  );
}

const ACTION_COUNT_TONE_LABELS: Record<Tone, { mark: string; label: string }> =
  {
    good: { mark: "◎", label: "3回行動！" },
    normal: { mark: "〇", label: "2回行動" },
    bad: { mark: "×", label: "1回行動" },
  };

const TEAM_PHASE_CAPTIONS: Partial<Record<V13GameState["phase"], string>> = {
  event_play: "今週の予定に取り組み中。",
  midterm_ready: "試験を前に気を引き締める。",
  finals_ready: "試験を前に気を引き締める。",
  midterm_result: "試験の手応えを振り返る。",
  finals_result: "試験の手応えを振り返る。",
  live_ready: "いよいよ積み重ねを届ける日。",
  live_result: "いよいよ積み重ねを届ける日。",
  final_summary: "企画の日々を振り返る。",
};
const PREP_LABELS = [
  "対象校分析",
  "Zoom連絡",
  "事前アンケート",
  "コンセプト",
  "制作",
  "練習会",
  "読み合わせ",
] as const;
type V13PrepStepState = "done" | "partial" | "current" | "missed" | "pending";
const PREP_STATE_LABELS: Record<V13PrepStepState, string> = {
  done: "完了",
  partial: "途中",
  current: "今週の目安",
  missed: "未実施",
  pending: "未着手",
};

function prepStepsFor({ week, flags }: V13GameState) {
  const scheduled = (first: number, last = first): V13PrepStepState =>
    week < first ? "pending" : week > last ? "missed" : "current";
  const steps: V13PrepStepState[] = [
    flags.thoroughAnalysis || (flags.mayPrepCount > 0 && week >= 2)
      ? "done"
      : scheduled(1),
    flags.zoomChecked ? "done" : scheduled(2),
    flags.surveySent ? "done" : scheduled(3),
    flags.juneAutoFallback
      ? "partial"
      : flags.conceptAxis
        ? "done"
        : scheduled(5, 6),
    flags.selectedContents.length >= 2
      ? "done"
      : flags.selectedContents.length === 1
        ? "partial"
        : scheduled(7, 9),
    flags.practiceDone
      ? "done"
      : flags.provisionalPracticeDone
        ? "partial"
        : scheduled(10),
    flags.readthroughDone ? "done" : scheduled(12),
  ];
  return steps;
}

export function productionBadges(
  state: V13PrepStepState,
  week: number,
  contentCount = state === "done" ? 2 : state === "partial" ? 1 : 0,
) {
  return [0, 1].map((slot): V13PrepStepState => {
    if (slot < contentCount) return "done";
    // W9 can add the first draft, while the second draft is made in W7–W8.
    if (
      slot === contentCount &&
      (state === "current" || (state === "partial" && week <= 8))
    )
      return "current";
    return state === "missed" ? "missed" : "pending";
  });
}

export function PrepTrack({
  steps,
  week,
  contentCount,
  preview = false,
}: {
  steps: readonly V13PrepStepState[];
  week: number;
  contentCount?: number;
  preview?: boolean;
}) {
  const lastReached = steps.reduce(
    (last, state, index) => (state === "pending" ? last : index),
    -1,
  );
  return (
    <div className="v13-prep-flow">
      <span className="v13-prep-heading" aria-hidden="true">
        企画の流れ
      </span>
      <ol className="v13-prep-track" aria-label="企画の流れ（7工程）">
        {PREP_LABELS.map((label, index) => {
          const state = steps[index] ?? "pending";
          const isProduction = index === 4;
          const badges = isProduction
            ? productionBadges(state, week, contentCount)
            : [state];
          const description = isProduction
            ? `${PREP_STATE_LABELS[state]}・${badges.filter((badge) => badge === "done").length}/2本`
            : state === "partial"
              ? "仮"
              : PREP_STATE_LABELS[state];
          return (
            <li
              key={label}
              className="v13-prep-step"
              data-state={state}
              data-line-left={
                index > 0
                  ? index <= lastReached
                    ? "solid"
                    : "muted"
                  : undefined
              }
              data-line-right={
                index < PREP_LABELS.length - 1
                  ? index < lastReached
                    ? "solid"
                    : "muted"
                  : undefined
              }
              aria-label={`${label}・${description}`}
              title={`${label}（${description}）`}
            >
              <span
                className={
                  isProduction
                    ? "v13-prep-dual-badges"
                    : "v13-prep-single-badge"
                }
                aria-hidden="true"
              >
                {badges.map((badge, slot) => (
                  <span
                    key={slot}
                    className="v13-prep-badge"
                    data-state={badge}
                    data-preview={
                      preview && badge === "current" ? "" : undefined
                    }
                  >
                    {badge === "done" ? (
                      "✓"
                    ) : badge === "partial" ? (
                      "仮"
                    ) : badge === "missed" ? (
                      "未"
                    ) : badge === "current" ? (
                      <span className="v13-prep-dot" />
                    ) : null}
                  </span>
                ))}
              </span>
              <span className="v13-prep-label">{label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const textSizeKey = "fairwind-playtest:v13-text-size:v1";
const textSizes = [
  ["standard", "標準"],
  ["large", "大きめ"],
] as const;
type OutcomeStage = "text" | "zoom" | "inlineAnim" | "done";
function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return false;
}

const TeamPanel = memo(function TeamPanel({
  condition,
  reaction,
  reactionKey,
  caption,
}: {
  condition: number;
  reaction: Tone;
  reactionKey: string;
  caption: string;
}) {
  const mood =
    reaction === "good" ? "celebrate" : reaction === "bad" ? "slump" : "auto";
  return (
    <aside className="v13-team-panel" aria-labelledby="v13-team-panel-heading">
      <h2 id="v13-team-panel-heading">班の様子</h2>
      <div
        key={reactionKey}
        className="v13-team-avatars"
        data-reaction={reaction}
      >
        {(
          [
            ["team", "班長"],
            ["rookie", "班員"],
          ] as const
        ).map(([type, label]) => (
          <figure key={type}>
            <div
              dangerouslySetInnerHTML={{
                __html: puppetPersonSVG(type, condition, mood),
              }}
            />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <p>{caption}</p>
    </aside>
  );
});

export function V13Mode() {
  const [variant, setVariant] = useState<V13Variant>("climax");
  const [textMode, setTextMode] = useState<TextRevealMode>("flow");
  const [textSize, setTextSize] = useState<"standard" | "large">(() => {
    try {
      if (localStorage.getItem(textSizeKey) === "large") return "large";
    } catch {
      // Display settings still work when storage is unavailable.
    }
    return "standard";
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsId = useId();
  const settingsRef = useRef<HTMLDivElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const [zoomEnabled, setZoomEnabled] = useState<boolean>(true);
  const [teamName, setTeamName] = useState(() => loadV13Save()?.teamName ?? "");
  const [selectedSchool, setSelectedSchool] = useState<SchoolId>("hongo_ct");
  const [game, setGame] = useState<V13GameState | null>(null);
  const [resumed, setResumed] = useState<V13GameState | null>(null);
  const [restoreRevision, setRestoreRevision] = useState(0);
  const settledResult = game !== null && game === resumed;
  const [cloudOpen, setCloudOpen] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const audioSettings = useSyncExternalStore(
    v13Audio.subscribe,
    v13Audio.getSettings,
  );
  const week = game?.week;
  const phase = game?.phase;

  useEffect(() => {
    try {
      localStorage.setItem(textSizeKey, textSize);
    } catch {
      // Display settings still work when storage is unavailable.
    }
  }, [textSize]);

  useEffect(() => {
    if (!settingsOpen) return;
    const panel = settingsRef.current;
    const opener = settingsButtonRef.current;
    panel?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({
      preventScroll: true,
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setSettingsOpen(false);
      opener?.focus({ preventScroll: true });
    }

    function isOutside(target: EventTarget | null) {
      return (
        target instanceof Node &&
        !panel?.contains(target) &&
        !opener?.contains(target)
      );
    }

    function onOutsideClick(event: MouseEvent) {
      if (!isOutside(event.target)) return;
      if (
        document.activeElement === document.body ||
        panel?.contains(document.activeElement)
      )
        opener?.focus({ preventScroll: true });
      setSettingsOpen(false);
    }

    function onFocusIn(event: FocusEvent) {
      if (isOutside(event.target)) setSettingsOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick, true);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onOutsideClick, true);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [settingsOpen]);

  useEffect(() => {
    if (week === undefined) {
      v13Audio.stopBgm();
    } else if (phase === "final_summary") {
      v13Audio.setBgm("daily");
    } else if (week === 13) {
      v13Audio.setBgm("climax");
    } else if (
      isExamWeek(week) ||
      phase === "midterm_ready" ||
      phase === "finals_ready" ||
      phase === "energy_roll"
    ) {
      v13Audio.setBgm("exam");
    } else {
      v13Audio.setBgm("daily");
    }
  }, [week, phase]);

  useEffect(() => () => v13Audio.stopBgm(), []);
  const [, refreshSaveSlot] = useState(0);
  const savedRun = game === null ? loadV13Save() : null;
  const completedSave = isV13SaveFinished(savedRun);
  const inProgressSave = Boolean(savedRun && !completedSave);
  const [setupStep, setSetupStep] = useState<"entry" | "school">("entry");
  const canStart = Boolean(teamName.trim());
  useLayoutEffect(() => {
    if (game) saveV13Save(game);
  }, [game]);

  const [closingReaction, setClosingReaction] = useState<{
    title: string;
    game: V13GameState;
    tone: Tone;
  } | null>(null);
  const reportReaction = useCallback(
    (title: string, tone: Tone) => {
      if (game) setClosingReaction({ game, title, tone });
    },
    [game],
  );
  const [outcomePrepStart, setOutcomePrepStart] = useState<V13PrepStepState[]>(
    [],
  );
  const prepSteps = useMemo(() => (game ? prepStepsFor(game) : []), [game]);
  const [pickedActions, setPickedActions] = useState<ActionCardId[]>([]);

  // Episode beat & fail-safe choice state
  const [episodeBeat, setEpisodeBeat] = useState<"setup" | "outcome">("setup");
  const [storyTextDone, setStoryTextDone] = useState<boolean>(false);
  const [pendingChoiceId, setPendingChoiceId] = useState<string | null>(null);

  // Outcome sequential bars & zoom overlay state
  const [outcomeStage, setOutcomeStage] = useState<OutcomeStage>("text");
  const [zoomOverlayState, setZoomOverlayState] = useState<
    "closed" | "entering" | "open" | "returning"
  >("closed");
  const [zoomRunKey, setZoomRunKey] = useState<string | null>(null);
  const [inlineRunKey, setInlineRunKey] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string>("");
  const [appliedMetricKeys, setAppliedMetricKeys] = useState<
    Array<keyof V13Metrics>
  >([]);
  const [pulsingMetric, setPulsingMetric] = useState<keyof V13Metrics | null>(
    null,
  );
  const [settledMetrics, setSettledMetrics] = useState<Array<keyof V13Metrics>>(
    [],
  );

  // Cut-in overlay state
  const [cutinTransition, setCutinTransition] = useState<{
    game: V13GameState;
    visual: "closing" | "closed";
  } | null>(null);
  const cutinBtnRef = useRef<HTMLButtonElement>(null);
  const gameWindowRef = useRef<HTMLDivElement>(null);
  const milestoneCutin = phase ? MILESTONE_CUTINS[phase] : undefined;
  const fallbackCutin = useMemo(() => game && fallbackCutinFor(game), [game]);
  const hasCutin = phase === "cutin" || Boolean(milestoneCutin);
  // Start each cut-in on the same render as the underlying screen.
  const cutinVisual = !hasCutin
    ? "closed"
    : cutinTransition?.game === game
      ? cutinTransition.visual
      : "open";
  const showCutin = cutinVisual !== "closed";

  const [selectedGlossary, setSelectedGlossary] = useState<{
    entry: GlossaryEntry;
    anchor: HTMLButtonElement;
  } | null>(null);
  const stagedPrimaryRef = useRef<HTMLButtonElement>(null);

  const outcomeTimersRef = useRef<number[]>([]);
  const clearOutcomeTimers = useCallback(() => {
    for (const id of outcomeTimersRef.current) window.clearTimeout(id);
    outcomeTimersRef.current = [];
  }, []);

  const scheduleOutcome = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    outcomeTimersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => clearOutcomeTimers, [clearOutcomeTimers]);

  const episodeKey =
    game?.phase === "event_play" && game.activeEpisode
      ? `${game.week}-${game.activeEpisode.actionId}-${game.activeEpisode.title}-${game.queuedActions.length}`
      : "none";

  const activeResolved =
    game?.phase === "event_play"
      ? (game.activeEpisode?.resolved ?? null)
      : null;
  const settledEpisode = settledResult && Boolean(activeResolved);

  useEffect(() => {
    if (episodeBeat !== "outcome" || !activeResolved) return;
    if (window.matchMedia("(max-width: 899px)").matches) {
      gameWindowRef.current
        ?.querySelector(".v13-stage-card")
        ?.scrollIntoView({ block: "start" });
    }
  }, [episodeBeat, activeResolved]);

  const statusRecords = useMemo<StatusChangeRecord[]>(() => {
    return activeResolved ? buildStatusRecords(activeResolved) : [];
  }, [activeResolved]);
  const changedMetricKeys = useMemo(
    () => statusRecords.filter((rec) => rec.delta !== 0).map((rec) => rec.key),
    [statusRecords],
  );

  const hasRankUp = useMemo(
    () =>
      statusRecords.some(
        (rec) =>
          !rec.isCondition &&
          rankFromPoints(rec.after).index > rankFromPoints(rec.before).index,
      ),
    [statusRecords],
  );

  // Play the cue and focus the dismissal button when a cut-in opens.
  useEffect(() => {
    if (hasCutin) {
      v13Audio.playSe("cutin");
      const id = window.setTimeout(() => {
        cutinBtnRef.current?.focus({ preventScroll: true });
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [hasCutin, game]);

  // Reset picked actions when entering choose_actions
  useEffect(() => {
    if (game?.phase === "choose_actions") {
      setPickedActions([]);
    }
  }, [game?.week, game?.phase]);

  // Reset episode-local UI state when a new episode starts
  useLayoutEffect(() => {
    clearOutcomeTimers();
    if (game?.phase === "event_play") {
      setEpisodeBeat(settledEpisode ? "outcome" : "setup");
      setStoryTextDone(false);
      setPendingChoiceId(null);
      setOutcomeStage(settledEpisode ? "done" : "text");
      setZoomOverlayState("closed");
      setZoomRunKey(null);
      setInlineRunKey(null);
      setStatusNote("");
      setAppliedMetricKeys([]);
      setPulsingMetric(null);
      setSettledMetrics([]);
    } else {
      setZoomOverlayState("closed");
      setZoomRunKey(null);
      setInlineRunKey(null);
      setPulsingMetric(null);
      setSettledMetrics([]);
    }
  }, [
    episodeKey,
    game?.phase,
    settledEpisode,
    restoreRevision,
    clearOutcomeTimers,
  ]);

  // HUD displayed metrics (zero-flash: beforeMetrics during setup & incremental during outcome)
  const displayedMetrics = useMemo<
    Pick<V13Metrics, (typeof METRIC_ORDER)[number]>
  >(() => {
    if (!game) {
      return { study: 5, bond: 5, condition: 55 };
    }
    if (
      !settledEpisode &&
      game.phase === "event_play" &&
      game.activeEpisode?.resolved
    ) {
      const { beforeMetrics, afterMetrics } = game.activeEpisode.resolved;
      if (episodeBeat === "setup") {
        return beforeMetrics;
      }
      return {
        study: appliedMetricKeys.includes("study")
          ? afterMetrics.study
          : beforeMetrics.study,
        bond: appliedMetricKeys.includes("bond")
          ? afterMetrics.bond
          : beforeMetrics.bond,
        condition: appliedMetricKeys.includes("condition")
          ? afterMetrics.condition
          : beforeMetrics.condition,
      };
    }
    return game.metrics;
  }, [game, episodeBeat, appliedMetricKeys, settledEpisode]);

  // Trigger brief settle pulse on HUD card
  const triggerHudSettle = useCallback(
    (keys: Array<keyof V13Metrics>) => {
      if (prefersReducedMotion()) return;
      setSettledMetrics([]);
      scheduleOutcome(() => {
        setSettledMetrics(keys);
      }, 16);
    },
    [scheduleOutcome],
  );

  // Sequential bar hook for Center Zoom Overlay
  const zoomVisuals = useSequentialGrowth(statusRecords, zoomRunKey, {
    onCardStart: (rec, step) => {
      setStatusNote(
        `${step} / ${changedMetricKeys.length}：${rec.label} を反映中…`,
      );
      setPulsingMetric(rec.key);
    },
    onCardDone: (rec) => {
      setPulsingMetric(null);
      setAppliedMetricKeys((prev) =>
        prev.includes(rec.key) ? prev : [...prev, rec.key],
      );
      triggerHudSettle([rec.key]);
    },
    onAllDone: () => {
      setStatusNote("反映完了！上部HUDへ戻ります");
      scheduleOutcome(() => {
        setZoomOverlayState("returning");
        scheduleOutcome(() => {
          setZoomOverlayState("closed");
          setZoomRunKey(null);
          setAppliedMetricKeys(changedMetricKeys);
          triggerHudSettle(changedMetricKeys);
          setStatusNote(hasRankUp ? "ランクアップ達成！" : "ゲージ反映完了");
          setOutcomeStage("done");
        }, 340);
      }, 420);
    },
  });

  // Sequential bar hook for Inline Status Panel (when Center Zoom is OFF)
  const inlineVisuals = useSequentialGrowth(statusRecords, inlineRunKey, {
    onCardStart: (rec, step) => {
      setStatusNote(
        `${step} / ${changedMetricKeys.length}：${rec.label} を反映中…`,
      );
      setPulsingMetric(rec.key);
    },
    onCardDone: (rec) => {
      setPulsingMetric(null);
      setAppliedMetricKeys((prev) =>
        prev.includes(rec.key) ? prev : [...prev, rec.key],
      );
      triggerHudSettle([rec.key]);
    },
    onAllDone: () => {
      setInlineRunKey(null);
      setAppliedMetricKeys(changedMetricKeys);
      triggerHudSettle(changedMetricKeys);
      setStatusNote(hasRankUp ? "ランクアップ達成！" : "ゲージ反映完了");
      setOutcomeStage("done");
    },
  });

  const handleOutcomeTextComplete = useCallback(() => {
    if (settledEpisode || outcomeStage !== "text") return;
    if (changedMetricKeys.length === 0) {
      setStatusNote("ステータス変化なし");
      setOutcomeStage("done");
      return;
    }
    if (prefersReducedMotion()) {
      setAppliedMetricKeys(changedMetricKeys);
      setStatusNote(hasRankUp ? "ランクアップ達成！" : "ゲージ反映完了");
      setOutcomeStage("done");
      return;
    }

    const startDelay = textMode === "flow" ? 240 : 0;
    scheduleOutcome(() => {
      const runId = `${episodeKey}:${Date.now()}`;
      if (zoomEnabled) {
        setOutcomeStage("zoom");
        setStatusNote("1項目ずつ順番に反映しています…");
        setZoomOverlayState("entering");
        scheduleOutcome(() => {
          setZoomOverlayState("open");
          scheduleOutcome(() => {
            setZoomRunKey(runId);
          }, 280);
        }, 20);
      } else {
        setOutcomeStage("inlineAnim");
        setStatusNote("1項目ずつ順番に反映中…");
        setInlineRunKey(runId);
      }
    }, startDelay);
  }, [
    settledEpisode,
    outcomeStage,
    changedMetricKeys,
    hasRankUp,
    textMode,
    episodeKey,
    zoomEnabled,
    scheduleOutcome,
  ]);

  const handleDismissCutin = useCallback(() => {
    if (!game || cutinVisual !== "open") return;
    setSelectedGlossary(null);
    const finish = () => {
      setCutinTransition({ game, visual: "closed" });
      if (milestoneCutin) {
        window.requestAnimationFrame(() => {
          gameWindowRef.current
            ?.querySelector<HTMLButtonElement>(".v13-primary-btn")
            ?.focus({ preventScroll: true });
        });
      } else {
        const next = advanceFromCutin(game);
        setGame(next.phase === "live_ready" ? resolveLive(next) : next);
      }
    };
    if (prefersReducedMotion()) {
      finish();
    } else {
      setCutinTransition({ game, visual: "closing" });
      scheduleOutcome(finish, 220);
    }
  }, [game, cutinVisual, milestoneCutin, scheduleOutcome]);

  const handleCommitChoice = useCallback(() => {
    if (!game || !game.activeEpisode?.choices || !pendingChoiceId) return;
    clearOutcomeTimers();
    setSelectedGlossary(null);
    setAppliedMetricKeys([]);
    setOutcomeStage("text");
    setZoomOverlayState("closed");
    setZoomRunKey(null);
    setInlineRunKey(null);
    setGame((prev) =>
      prev ? chooseEpisodeOption(prev, pendingChoiceId) : prev,
    );
    setOutcomePrepStart(prepSteps);
    setEpisodeBeat("outcome");
  }, [game, pendingChoiceId, clearOutcomeTimers, prepSteps]);

  const handleOpenPlainOutcome = useCallback(() => {
    if (!game || !game.activeEpisode || game.activeEpisode.choices) return;
    clearOutcomeTimers();
    setSelectedGlossary(null);
    setAppliedMetricKeys([]);
    setOutcomeStage("text");
    setZoomOverlayState("closed");
    setZoomRunKey(null);
    setInlineRunKey(null);
    setOutcomePrepStart(prepSteps);
    setEpisodeBeat("outcome");
  }, [game, clearOutcomeTimers, prepSteps]);

  const advanceChapter = useCallback((next: V13GameState) => {
    setSelectedGlossary(null);
    setGame(next);
  }, []);

  const handleAdvanceAfterEpisode = useCallback(() => {
    if (!game) return;
    clearOutcomeTimers();
    const next = advanceAfterEpisode(game);
    advanceChapter(next);
  }, [game, advanceChapter, clearOutcomeTimers]);

  const handleCommitPickedActions = useCallback(() => {
    if (!game) return;
    setSelectedGlossary(null);
    setGame(commitWeeklyActions(game, pickedActions));
    setPickedActions([]);
  }, [game, pickedActions]);

  const schoolOption = game
    ? getSchoolOption(game.schoolId)
    : getSchoolOption(selectedSchool);
  const weeklyCards = useMemo(
    () =>
      game
        ? getWeeklyActionCards(
            game.week,
            game.schoolId,
            game.flags,
            game.metrics.preparation,
            game.weeklyPlanVariants,
          )
        : [],
    [game],
  );
  const availableCardCount = weeklyCards.filter((c) => !c.disabled).length;
  const requiredPicks = game
    ? Math.min(game.weekActionLimit, availableCardCount)
    : 2;
  const calendarLabel = game
    ? (WEEK_CALENDAR_LABELS[game.week - 1] ?? `第${game.week}週`)
    : "";

  // Keyboard shortcuts (NO text skipping! Only enabled primary CTA, cut-in dismiss, or 1/2 choice selection)
  useEffect(() => {
    if (!game || settingsOpen || cloudOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        (event.target instanceof Element &&
          event.target.closest(".v13-tutorial")) ||
        event.repeat ||
        isEditableTarget(event.target)
      )
        return;
      if (
        selectedGlossary &&
        event.code === "Space" &&
        !(
          event.target instanceof HTMLElement &&
          event.target.closest("button, a")
        )
      )
        return;
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("button, a") &&
        event.code === "Space"
      ) {
        return;
      }

      if (!game) return;

      if (showCutin) {
        if (event.code === "Space" || event.code === "Escape") {
          event.preventDefault();
          if (cutinVisual === "open") cutinBtnRef.current?.click();
        }
        return;
      }

      if (zoomOverlayState !== "closed") return;

      if (
        game.phase === "choose_actions" &&
        event.code === "Space" &&
        pickedActions.length === requiredPicks
      ) {
        event.preventDefault();
        v13Audio.playSe("confirm");
        handleCommitPickedActions();
        return;
      }

      if (game.phase === "event_play" && game.activeEpisode) {
        if (episodeBeat === "setup") {
          if (game.activeEpisode.choices && storyTextDone) {
            const num = Number(event.key);
            if (
              Number.isInteger(num) &&
              num >= 1 &&
              num <= game.activeEpisode.choices.length
            ) {
              const choiceId = game.activeEpisode.choices[num - 1].id;
              if (choiceId !== pendingChoiceId) v13Audio.playSe("cardSelect");
              setPendingChoiceId(choiceId);
              return;
            }
            if (event.code === "Space" && pendingChoiceId) {
              event.preventDefault();
              v13Audio.playSe("confirm");
              handleCommitChoice();
              return;
            }
          } else if (!game.activeEpisode.choices && storyTextDone) {
            if (event.code === "Space") {
              event.preventDefault();
              v13Audio.playSe("confirm");
              handleOpenPlainOutcome();
              return;
            }
          }
          return;
        }

        if (
          episodeBeat === "outcome" &&
          outcomeStage === "done" &&
          event.code === "Space"
        ) {
          event.preventDefault();
          v13Audio.playSe("confirm");
          handleAdvanceAfterEpisode();
          return;
        }
      }

      if (
        game.phase === "midterm_ready" &&
        variant !== "climax" &&
        event.code === "Space"
      ) {
        event.preventDefault();
        v13Audio.playSe("confirm");
        setSelectedGlossary(null);
        setGame((prev) => (prev ? resolveMidterm(prev) : prev));
        return;
      }

      if (
        game.phase === "finals_ready" &&
        variant !== "climax" &&
        event.code === "Space"
      ) {
        event.preventDefault();
        v13Audio.playSe("confirm");
        setSelectedGlossary(null);
        setGame((prev) => (prev ? resolveFinals(prev) : prev));
        return;
      }

      if (event.code === "Space") {
        const primary = stagedPrimaryRef.current;
        if (primary) {
          event.preventDefault();
          primary.click();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    game,
    settingsOpen,
    cloudOpen,
    selectedGlossary,
    zoomOverlayState,
    pickedActions.length,
    requiredPicks,
    episodeBeat,
    storyTextDone,
    pendingChoiceId,
    outcomeStage,
    variant,
    showCutin,
    cutinVisual,
    handleCommitPickedActions,
    handleCommitChoice,
    handleOpenPlainOutcome,
    handleAdvanceAfterEpisode,
  ]);

  function handleSelectTerm(entry: GlossaryEntry, anchor: HTMLButtonElement) {
    setSelectedGlossary((prev) =>
      prev?.anchor === anchor ? null : { entry, anchor },
    );
  }

  const closeGlossary = useCallback(() => setSelectedGlossary(null), []);
  const stageControls = {
    mode: textMode,
    pauseText: showCutin,
    pauseAuto:
      cloudOpen || tutorialOpen || settingsOpen || selectedGlossary !== null,
    instantText: settledResult && phase === "final_summary",
    selectedTerm: selectedGlossary?.anchor ?? null,
    onSelectTerm: handleSelectTerm,
    primaryRef: stagedPrimaryRef,
    closeGlossary,
    reportReaction,
  };

  function handleSwitchTextMode(nextMode: TextRevealMode) {
    if (nextMode === textMode) return;
    clearOutcomeTimers();
    setTextMode(nextMode);
    if (game?.phase === "event_play" && !settledEpisode) {
      if (episodeBeat === "setup") {
        setStoryTextDone(false);
        setPendingChoiceId(null);
      } else if (episodeBeat === "outcome") {
        setAppliedMetricKeys([]);
        setOutcomeStage("text");
        setZoomOverlayState("closed");
        setZoomRunKey(null);
        setInlineRunKey(null);
        setStatusNote("");
      }
    }
  }

  function applyRun(state: V13GameState, restoring = false) {
    clearOutcomeTimers();
    setSelectedGlossary(null);
    setPickedActions([]);
    setSettingsOpen(false);
    setCutinTransition(null);
    setSelectedSchool(state.schoolId);
    setTeamName(state.teamName);
    setVariant(state.variant);
    setOutcomePrepStart(prepStepsFor(state));
    setResumed(restoring ? state : null);
    setRestoreRevision((revision) => revision + 1);
    setGame(state);
  }

  function handleResumeSavedRun() {
    if (savedRun) applyRun(savedRun.game, true);
  }

  function handleStartGame() {
    if (!canStart) return;
    const name = teamName.trim();
    if (
      inProgressSave &&
      !window.confirm("保存した続きがあります。第1週から新しく始めますか？")
    )
      return;
    applyRun(createV13State(variant, selectedSchool, name));
  }

  function handleResetToSetup(focusSettings = false) {
    clearOutcomeTimers();
    setSelectedGlossary(null);
    setPickedActions([]);
    setResumed(null);
    setSetupStep("entry");
    setGame(null);
    window.requestAnimationFrame(() => {
      document
        .getElementById(focusSettings ? "v13-team-name" : "v13-setup-heading")
        ?.focus();
    });
  }

  function handleToggleAction(actionId: ActionCardId, limit: number) {
    if (pickedActions.includes(actionId)) {
      setPickedActions(pickedActions.filter((id) => id !== actionId));
    } else if (pickedActions.length < limit) {
      setPickedActions([...pickedActions, actionId]);
    }
  }

  const cutinEyebrow =
    game?.cutinKind === "climax"
      ? "FINAL WEEK"
      : game?.cutinKind === "exam"
        ? "EXAM BREAK"
        : game?.cutinKind === "cold"
          ? "REST WEEK"
          : `WEEK ${game?.week ?? 1}`;

  const cutinButtonLabel =
    game?.cutinKind === "climax"
      ? "企画本番へ向かう"
      : game?.cutinKind === "cold"
        ? "休養する"
        : variant === "energy"
          ? "今週の行動回数を決める"
          : "今週の予定を選ぶ";

  const showChooseUnderCutin =
    game?.phase === "cutin" &&
    game.cutinKind !== "cold" &&
    game.cutinKind !== "climax" &&
    variant !== "energy";

  const episodeResultSceneKey =
    game?.activeEpisode?.resolved?.resultSceneKey ??
    game?.activeEpisode?.resultSceneKey ??
    game?.activeEpisode?.sceneKey ??
    "analysisDone";

  const nextEpisodeBtnLabel = game
    ? game.queuedActions.length > 0
      ? "次の予定へ進む"
      : game.week === 4
        ? "中間試験の結果へ"
        : game.week === 11
          ? "期末テストの結果へ"
          : game.week === 12
            ? "いよいよ企画本番へ"
            : `第${game.week + 1}週へ進む`
    : "次へ進む";

  const outcomeShown = episodeBeat === "outcome" && outcomeStage === "done";
  const avatarRankUp = outcomeShown && hasRankUp && !settledEpisode;
  const currentClosingScreen =
    closingReaction?.game === game ? closingReaction : undefined;
  const avatarTone =
    currentClosingScreen?.tone ??
    (outcomeShown ? activeResolved?.tone : undefined);
  const avatarReaction =
    avatarRankUp || avatarTone === "good"
      ? "good"
      : displayedMetrics.condition <= 30 || avatarTone === "bad"
        ? "bad"
        : "normal";
  const avatarCaption = avatarRankUp
    ? "ランクアップにほっと一息。"
    : displayedMetrics.condition <= 30
      ? "疲れがたまっている。"
      : avatarTone === "good"
        ? "手応えを感じている。"
        : avatarTone === "bad"
          ? "気持ちを切り替えよう。"
          : ((phase && TEAM_PHASE_CAPTIONS[phase]) ?? "次の予定を考えている。");

  return (
    <div
      className={`v13-viewport${game?.phase === "midterm_result" || game?.phase === "finals_result" ? " v13-exam-result" : ""}`}
      data-text-size={textSize}
      data-v13-phase={phase ?? "setup"}
      data-v13-episode={phase === "event_play" ? episodeBeat : undefined}
      onPointerDownCapture={(event) => {
        void v13Audio.unlock();
        if (
          event.isPrimary &&
          event.button === 0 &&
          isReadyRouletteButton(event.target)
        ) {
          v13Audio.playSe("confirm");
        }
      }}
      onKeyDownCapture={(event) => {
        void v13Audio.unlock();
        if (
          !event.repeat &&
          (event.key === " " || event.key === "Enter") &&
          isReadyRouletteButton(event.target)
        ) {
          v13Audio.playSe("confirm");
        }
      }}
      onClickCapture={(event) => {
        void v13Audio.unlock();
        if (event.detail === 0 && isReadyRouletteButton(event.target)) {
          v13Audio.playSe("confirm");
        }
      }}
    >
      <V13Tutorial open={tutorialOpen} onClose={() => setTutorialOpen(false)} />
      <header
        className="v13-control-strip"
        aria-label="ゲーム設定"
        inert={showCutin || zoomOverlayState !== "closed"}
      >
        <div className="v13-strip-group" role="group" aria-label="音声">
          <button
            type="button"
            className="v13-strip-pill v13-strip-mute"
            aria-pressed={audioSettings.muted}
            onClick={() => v13Audio.setMuted(!audioSettings.muted)}
          >
            {audioSettings.muted ? "🔇 ミュート" : "🔊 音ON"}
          </button>
          <input
            type="range"
            className="v13-strip-volume"
            aria-label="音量"
            min={0}
            max={100}
            value={Math.round(audioSettings.volume * 100)}
            onChange={(event) =>
              v13Audio.setVolume(event.currentTarget.valueAsNumber / 100)
            }
          />
        </div>
        <div className="v13-strip-group v13-strip-utilities">
          {import.meta.env.MODE === "cloud" && (
            <CloudPanel
              checkpoint={
                game
                  ? `${game.seed}:${game.week}:${game.phase === "final_summary"}`
                  : undefined
              }
              resumed={settledResult}
              onOpenChange={setCloudOpen}
            />
          )}
          <button
            type="button"
            className="v13-strip-pill"
            aria-haspopup="dialog"
            onClick={() => setTutorialOpen(true)}
          >
            ？ 遊び方
          </button>
          <button
            ref={settingsButtonRef}
            type="button"
            className="v13-strip-pill"
            aria-haspopup="dialog"
            aria-expanded={settingsOpen}
            aria-controls={settingsId}
            onClick={() => setSettingsOpen((open) => !open)}
          >
            ⚙ 表示設定
          </button>
        </div>
        <div
          id={settingsId}
          ref={settingsRef}
          className="v13-settings-popover"
          role="dialog"
          aria-label="表示設定"
          hidden={!settingsOpen}
        >
          <div
            className="v13-settings-row"
            role="group"
            aria-label="文字サイズ"
          >
            <span className="v13-strip-label" aria-hidden="true">
              文字サイズ
            </span>
            <div className="v13-strip-group">
              {textSizes.map(([size, label]) => (
                <button
                  key={size}
                  type="button"
                  className="v13-strip-pill"
                  aria-pressed={textSize === size}
                  onClick={() => setTextSize(size)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div
            className="v13-settings-row"
            role="group"
            aria-label="テキスト表示"
          >
            <span className="v13-strip-label" aria-hidden="true">
              テキスト表示
            </span>
            <div className="v13-strip-group">
              <button
                type="button"
                className="v13-strip-pill"
                aria-pressed={textMode === "flow"}
                onClick={() => handleSwitchTextMode("flow")}
              >
                文字流し
              </button>
              <button
                type="button"
                className="v13-strip-pill"
                aria-pressed={textMode === "block"}
                onClick={() => handleSwitchTextMode("block")}
              >
                ブロック
              </button>
            </div>
          </div>
          <div
            className="v13-settings-row"
            role="group"
            aria-label="ステータス演出"
          >
            <span className="v13-strip-label" aria-hidden="true">
              ステータス演出
            </span>
            <div className="v13-strip-group">
              <button
                type="button"
                className="v13-strip-pill zoom-on"
                aria-pressed={zoomEnabled}
                onClick={() => setZoomEnabled(true)}
              >
                中央ズーム ON
              </button>
              <button
                type="button"
                className="v13-strip-pill"
                aria-pressed={!zoomEnabled}
                onClick={() => setZoomEnabled(false)}
              >
                OFF
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Single-column game window */}
      <div
        key={restoreRevision}
        ref={gameWindowRef}
        inert={showCutin}
        className={`v13-game-window ${game === null ? "is-setup" : "in-game"}`}
      >
        {/* Setup screen (2 steps: 1. 班名 -> 2. 担当高校選択) */}
        {game === null && (
          <main
            className="v13-stage-card v13-setup-stage"
            aria-labelledby="v13-setup-heading"
          >
            <div className="v13-card-head">
              <div className="v13-head-title-wrap">
                <span className="v13-eyebrow">
                  FairWind 13週間シミュレーション
                </span>
                <h1
                  id="v13-setup-heading"
                  tabIndex={-1}
                  className="v13-section-title"
                >
                  {setupStep === "entry"
                    ? "班長の選択"
                    : "担当する高校を選ぼう"}
                </h1>
              </div>
              <span className="v13-head-badge">
                {setupStep === "entry"
                  ? "STEP 1 / 2 · 班の名前"
                  : `STEP 2 / 2 · ${teamName.trim()}`}
              </span>
            </div>

            {setupStep === "entry" ? (
              <form
                className="v13-setup-entry-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!canStart) return;
                  setSetupStep("school");
                  window.requestAnimationFrame(() => {
                    document.getElementById("v13-setup-heading")?.focus();
                  });
                }}
              >
                <div className="v13-card-body v13-setup-body v13-setup-entry-body">
                  {savedRun && (
                    <section
                      className="v13-resume-banner"
                      aria-label="保存した進行"
                    >
                      {completedSave ? (
                        <>
                          <div className="v13-resume-copy">
                            <strong>前回のプレイは完走済みです</strong>
                          </div>
                          <div className="v13-resume-actions">
                            <button
                              type="button"
                              className="v13-secondary-btn"

                              {...buttonSound(handleResumeSavedRun)}
                            >
                              前回の結果をもう一度見る
                            </button>
                            <button
                              type="button"
                              className="v13-secondary-btn"

                              {...buttonSound(() => {
                                if (
                                  !window.confirm(
                                    "この端末のプレイ履歴を消しますか？",
                                  )
                                )
                                  return;
                                clearV13Save();
                                setTeamName("");
                                refreshSaveSlot((revision) => revision + 1);
                              })}
                            >
                              履歴を消す
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="v13-resume-copy">
                            <strong>前回の続きがあります</strong>
                            <span>
                              第{savedRun.game.week}週（
                              {getSchoolOption(savedRun.schoolId).name}・
                              {savedRun.teamName}）
                              <time dateTime={savedRun.savedAt}>
                                保存 {formatSavedAtJa(savedRun.savedAt)}
                              </time>
                            </span>
                          </div>
                          <button
                            type="button"
                            className="v13-primary-btn"

                            {...buttonSound(handleResumeSavedRun)}
                          >
                            第{savedRun.game.week}週の続きから再開する
                          </button>
                        </>
                      )}
                    </section>
                  )}

                  <div className="v13-entry-panel">
                    <p className="v13-solo-intro">
                      班長として、企画準備・班の仲間・学業にどう時間を使う？
                      13週間の選択で、夏の企画の結末が変わります。
                    </p>
                    <div className="v13-entry-row">
                      <label htmlFor="v13-team-name">班の名前</label>
                      <input
                        id="v13-team-name"
                        type="text"
                        className="v13-input v13-entry-input"

                        required
                        maxLength={20}
                        placeholder="例：東北班 / A班"
                        value={teamName}
                        onChange={(event) => setTeamName(event.target.value)}
                      />
                    </div>
                    <small>
                      進行はこのブラウザーに自動保存されます。班名にはニックネームを使えます。
                      {import.meta.env.MODE === "cloud" &&
                        " クラウド保存は「保存・感想」から選べます。"}
                    </small>
                  </div>
                </div>

                <div className="v13-card-footer">
                  <div className="v13-footer-left">
                    <button
                      type="submit"
                      className="v13-primary-btn"
                      disabled={!canStart}
                    >
                      担当する高校を選ぶ →
                    </button>
                  </div>
                  <div className="v13-setup-feedback">
                    {!teamName.trim() && (
                      <span>班の名前を入力すると次へ進めます</span>
                    )}
                  </div>
                </div>
              </form>
            ) : (
              <>
                <div className="v13-card-body v13-setup-body">
                  <div
                    className="v13-school-grid"
                    role="group"
                    aria-label="依頼が来ている高校一覧"
                  >
                    {SCHOOL_OPTIONS.map((school) => {
                      const isSelected = school.id === selectedSchool;
                      return (
                        <button
                          key={school.id}
                          type="button"
                          className="v13-school-card"

                          aria-pressed={isSelected}
                          data-selected={isSelected ? "true" : undefined}
                          {...buttonSound(
                            () => setSelectedSchool(school.id),
                            "cardSelect",
                            !isSelected,
                          )}
                        >
                          <div className="v13-school-card-head">
                            <span className="v13-school-name">
                              {school.projectName}
                            </span>
                            <span className="v13-school-format">
                              {school.formatLabel}
                            </span>
                          </div>
                          <div className="v13-school-card-head">
                            <span className="v13-school-subtitle">
                              {school.name} · {school.areaLabel}
                            </span>
                            {isSelected && (
                              <span
                                className="v13-school-selected"
                                aria-hidden="true"
                              >
                                ✓ 選択中
                              </span>
                            )}
                          </div>
                          <p className="v13-school-desc">
                            {school.recruitingNote}
                          </p>
                          <p className="v13-school-subnote">
                            {school.studentAtmosphere}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="v13-card-footer">
                  <div className="v13-footer-left">
                    <button
                      type="button"
                      className="v13-secondary-btn"

                      {...buttonSound(() => {
                        setSetupStep("entry");
                        window.requestAnimationFrame(() => {
                          document.getElementById("v13-team-name")?.focus();
                        });
                      })}
                    >
                      ← 戻る
                    </button>
                    <button
                      type="button"
                      className={
                        inProgressSave ? "v13-secondary-btn" : "v13-primary-btn"
                      }
                      disabled={!canStart}
                      {...buttonSound(handleStartGame)}
                    >
                      {inProgressSave
                        ? "第1週から新しく始める"
                        : `${schoolOption.projectName}で始める`}
                    </button>
                  </div>
                </div>
              </>
            )}
          </main>
        )}

        {/* In-game HUD and stage */}
        {game !== null && (
          <>
            <section className="v13-hud" aria-label="現在の週とステータス">
              <div className="v13-hud-top">
                <div className="v13-hud-identity">
                  <span className="v13-team-pill">{game.teamName}</span>
                  <span className="v13-school-pill">
                    {schoolOption.projectName}
                  </span>
                  <span className="v13-week-label">
                    第{game.week}週 · {calendarLabel}
                  </span>
                  {isExamWeek(game.week) && (
                    <span className="v13-exam-badge">試験休み</span>
                  )}
                </div>
                {game.phase !== "final_summary" && (
                  <button
                    type="button"
                    className="v13-mini-btn"
                    {...buttonSound(() => {
                      if (
                        window.confirm(
                          "最初の画面に戻りますか？保存した続きから再開できます。",
                        )
                      )
                        handleResetToSetup();
                    })}
                  >
                    最初からやり直す
                  </button>
                )}
              </div>

              <PrepTrack
                steps={prepSteps}
                week={game.week}
                contentCount={game.flags.selectedContents.length}
                preview={pickedActions.includes("preparation")}
              />
              <div className="v13-metrics-grid">
                {(["study", "bond"] as const).map((key) => {
                  const info = rankFromPoints(displayedMetrics[key]);
                  const isPulsing = pulsingMetric === key;
                  const isSettled = settledMetrics.includes(key);
                  return (
                    <div
                      key={key}
                      className={`v13-metric-card${isPulsing ? " hud-pulsing" : ""}${isSettled ? " hud-settled" : ""}`}
                      data-metric={key}
                    >
                      <div className="v13-metric-head">
                        <span className="v13-metric-label">
                          {METRIC_LABELS[key]}
                        </span>
                        <span className="v13-metric-right">
                          <span className="v13-metric-pct">
                            {info.progressPercent}%
                          </span>
                          <span
                            className="v13-rank-badge"
                            data-rank={info.rank}
                          >
                            {info.rank}
                          </span>
                        </span>
                      </div>
                      <div className="v13-metric-bar">
                        <div
                          className="v13-metric-bar-fill v13-rank-fill"
                          data-rank={info.rank}
                          style={{ width: `${info.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}

                <div
                  className={`v13-metric-card${pulsingMetric === "condition" ? " hud-pulsing" : ""}${settledMetrics.includes("condition") ? " hud-settled" : ""}`}
                  data-metric="condition"
                  data-warning={displayedMetrics.condition <= 30 || undefined}
                >
                  <div className="v13-metric-head">
                    <span className="v13-metric-label">体調</span>
                    <span className="v13-metric-right">
                      {displayedMetrics.condition <= 30 && (
                        <span className="v13-cond-warn">
                          ⚠ そろそろ危ないかも
                        </span>
                      )}
                      <span className="v13-metric-value">
                        {displayedMetrics.condition}
                      </span>
                    </span>
                  </div>
                  <div className="v13-metric-bar">
                    <div
                      className="v13-metric-bar-fill cond"
                      style={{
                        width: `${Math.max(0, Math.min(100, displayedMetrics.condition))}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Phase 1 Standby underneath Cut-in (when not showing choose preview) */}
            {phase === "cutin" && !showChooseUnderCutin && (
              <main
                className="v13-stage-card v13-standby-card"
                aria-hidden="true"
              >
                <div className="v13-card-head">
                  <div className="v13-head-title-wrap">
                    <span className="v13-eyebrow">
                      第{game.week}週 · {calendarLabel}
                    </span>
                    <h2 className="v13-section-title">
                      {game.cutinKind === "climax"
                        ? "いよいよ企画本番！"
                        : game.cutinKind === "cold"
                          ? "体調回復の週"
                          : "今週の行動回数を決定"}
                    </h2>
                  </div>
                  <span className="v13-head-badge">{cutinEyebrow}</span>
                </div>
                <div className="v13-card-body v13-standby-body">
                  <div
                    className="v13-slot-art v13-standby-art"
                    dangerouslySetInnerHTML={{
                      __html: renderV13SceneSVG(
                        game.cutinKind === "climax"
                          ? "liveStageReady"
                          : game.cutinKind === "cold"
                            ? "coldRest"
                            : game.cutinKind === "exam"
                              ? "examPrep"
                              : (weeklyCards[0]?.sceneKey ?? "map"),
                        "normal",
                      ),
                    }}
                  />
                </div>
                <div className="v13-card-footer">
                  <div className="v13-footer-left">
                    <button type="button" className="v13-primary-btn" disabled>
                      {cutinButtonLabel}
                    </button>
                  </div>
                  <span className="v13-footer-meta">{calendarLabel}</span>
                </div>
              </main>
            )}

            {/* Phase 2: Weekly Action Count Roulette (Variant 2 only) */}
            {phase === "energy_roll" &&
              (() => {
                const info = actionCountWheelForCondition(
                  game.metrics.condition,
                );
                return (
                  <V13RouletteWheel
                    key={`action-count-w${game.week}`}
                    wheel={info.wheel}
                    eyebrow={`第${game.week}週 · ${calendarLabel}`}
                    badge={`体調：${info.conditionLabel}`}
                    title="今週の行動回数は？"
                    subtitle={info.hint}
                    toneLabels={ACTION_COUNT_TONE_LABELS}
                    buttonLabel="長押ししてルーレットを回す"
                    onLanded={(face: Face) =>
                      setGame(resolveActionCountRoll(game, face))
                    }
                  />
                );
              })()}

            {/* Phase 3: Batch Choose Weekly Plans (Also rendered beneath normal/exam cut-in) */}
            {(phase === "choose_actions" || showChooseUnderCutin) && (
              <main
                className="v13-stage-card"
                aria-labelledby="v13-choose-heading"
                aria-hidden={showChooseUnderCutin ? true : undefined}
              >
                <div className="v13-card-head">
                  <div className="v13-head-title-wrap">
                    <span className="v13-eyebrow">
                      第{game.week}週 · {calendarLabel}
                      {game.actionCountNote ? ` · ${game.actionCountNote}` : ""}
                    </span>
                    <h2 id="v13-choose-heading" className="v13-section-title">
                      今週の予定を {requiredPicks}つ 選んでください
                    </h2>
                  </div>
                  <span
                    className={`v13-head-badge ${pickedActions.length === requiredPicks ? "ready" : ""}`}
                  >
                    選択中：{pickedActions.length} / {requiredPicks}
                  </span>
                </div>

                <div className="v13-card-body">
                  <div className="v13-choose-grid">
                    {weeklyCards.map((card) => {
                      const pickIndex = pickedActions.indexOf(card.id);
                      const isPicked = pickIndex >= 0;
                      const atLimit =
                        !isPicked && pickedActions.length >= requiredPicks;
                      const disabled =
                        showChooseUnderCutin ||
                        Boolean(card.disabled) ||
                        atLimit;

                      return (
                        <button
                          key={card.id}
                          type="button"
                          className="v13-plan-card"
                          aria-pressed={isPicked}
                          data-picked={isPicked ? "true" : undefined}
                          data-action={card.id}
                          data-disabled={card.disabled ? "true" : undefined}
                          disabled={disabled}
                          {...buttonSound(
                            () => handleToggleAction(card.id, requiredPicks),
                            isPicked ? "cardDeselect" : "cardSelect",
                            !disabled,
                          )}
                        >
                          <div className="v13-plan-card-head">
                            <span className="v13-plan-cat">
                              {card.categoryLabel}
                            </span>
                            <span className="v13-plan-right-tags">
                              {!isPicked && card.badge && (
                                <span className="v13-warning-pill">
                                  {card.badge}
                                </span>
                              )}
                              {!isPicked && card.disabledReason && (
                                <span className="v13-warning-pill">
                                  {card.disabledReason}
                                </span>
                              )}
                              <span className="v13-plan-order">
                                ✓ 予定{isPicked ? pickIndex + 1 : 1}
                              </span>
                            </span>
                          </div>

                          <div className="v13-plan-body-row">
                            <div
                              className="v13-plan-thumb"
                              aria-hidden="true"
                              dangerouslySetInnerHTML={{
                                __html: renderV13SceneSVG(
                                  card.sceneKey,
                                  "normal",
                                ),
                              }}
                            />
                            <div className="v13-plan-text">
                              <h3 className="v13-plan-title">
                                {card.planTitle}
                              </h3>
                              <p className="v13-plan-desc">
                                {card.planSummary}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="v13-card-footer">
                  <div className="v13-footer-left">
                    <button
                      type="button"
                      className="v13-primary-btn"
                      disabled={
                        showChooseUnderCutin ||
                        pickedActions.length !== requiredPicks
                      }
                      {...buttonSound(handleCommitPickedActions)}
                    >
                      {pickedActions.length === requiredPicks
                        ? "この予定で今週を進める"
                        : `あと ${requiredPicks - pickedActions.length}つ 選んでください`}
                    </button>
                    <span className="v13-footer-hint">
                      選んだ順番に今週のエピソードが進みます
                    </span>
                  </div>
                  <span className="v13-footer-meta">
                    {schoolOption.name} · 第{game.week}週
                  </span>
                </div>
              </main>
            )}

            {/* Phase 4: Episode story and result */}
            {phase === "event_play" && game.activeEpisode && (
              <main
                className="v13-stage-card"
                data-tone={
                  episodeBeat === "outcome"
                    ? (game.activeEpisode.resolved?.tone ?? "normal")
                    : "normal"
                }
                aria-labelledby="v13-episode-heading"
              >
                <div className="v13-card-head">
                  <div className="v13-head-title-wrap">
                    <span className="v13-eyebrow">
                      第{game.week}週 · {game.activeEpisode.categoryLabel}
                      {episodeBeat === "outcome" ? " · 結果" : ""}
                    </span>
                    <h2 id="v13-episode-heading" className="v13-section-title">
                      {game.activeEpisode.title}
                    </h2>
                  </div>
                  <span
                    className={`v13-head-badge ${episodeBeat === "outcome" ? "ready" : ""}`}
                  >
                    {episodeBeat === "outcome"
                      ? "結果"
                      : game.queuedActions.length > 0
                        ? `今週あと ${game.queuedActions.length} 件の予定`
                        : "今週最後の予定"}
                  </span>
                </div>

                {/* Beat 1: Situation / Story */}
                {episodeBeat === "setup" && (
                  <>
                    <div className="v13-card-body">
                      <div
                        className={`v13-scene-slots ${
                          game.activeEpisode.choices
                            ? "layout-story-choice"
                            : "layout-story-plain"
                        }`}
                      >
                        <div
                          className="v13-slot-art"
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{
                            __html: renderV13SceneSVG(
                              game.activeEpisode.sceneKey,
                              "normal",
                            ),
                          }}
                        />

                        <div
                          className={`v13-text-stage-box ${textMode === "block" ? "v13-block-enter" : ""}`}
                        >
                          <FlowingText
                            text={game.activeEpisode.body}
                            resetKey={`setup:${episodeKey}:${textMode}`}
                            mode={textMode}
                            paused={showCutin}
                            showWaitBar={textMode === "block"}
                            selectedTerm={selectedGlossary?.anchor ?? null}
                            onSelectTerm={handleSelectTerm}
                            onComplete={() => setStoryTextDone(true)}
                          />
                        </div>

                        {game.activeEpisode.choices && (
                          <div
                            className={`v13-choices-panel ${storyTextDone ? "" : "pending"}`}
                          >
                            <div className="v13-choices-placeholder">
                              文章を読み終えると、ここに選択肢が表示されます
                            </div>
                            <div className="v13-choices-inner">
                              <div className="v13-choices-heading-row">
                                <h3 className="v13-choices-heading">
                                  <span
                                    className="v13-choices-heading-dot"
                                    aria-hidden="true"
                                  >
                                    ?
                                  </span>
                                  {game.activeEpisode.choices.length >= 3
                                    ? "どれを選ぶ？"
                                    : "どちらを選ぶ？"}
                                </h3>
                                <span className="v13-choices-key-hint">
                                  方針を選んでから下の「これで進む」で確定
                                </span>
                              </div>
                              <div
                                className="v13-choices-grid"
                                data-count={game.activeEpisode.choices.length}
                              >
                                {game.activeEpisode.choices.map((choice, i) => {
                                  const isSelected =
                                    pendingChoiceId === choice.id;
                                  return (
                                    <button
                                      key={choice.id}
                                      type="button"
                                      className="v13-choice-btn"
                                      data-selected={
                                        isSelected ? "true" : "false"
                                      }
                                      aria-pressed={isSelected}
                                      disabled={!storyTextDone}
                                      {...buttonSound(
                                        () => setPendingChoiceId(choice.id),
                                        "cardSelect",
                                        storyTextDone && !isSelected,
                                      )}
                                    >
                                      <span className="v13-choice-num">
                                        {i + 1}
                                      </span>
                                      <span className="v13-choice-copy">
                                        <span className="v13-choice-label">
                                          {choice.label}
                                        </span>
                                        <span className="v13-choice-sub">
                                          {choice.preview}
                                        </span>
                                      </span>
                                      <span className="v13-choice-select-badge">
                                        {isSelected ? "✓ 選択中" : "選択 ›"}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="v13-card-footer">
                      <div className="v13-footer-left">
                        {game.activeEpisode.choices ? (
                          <>
                            <button
                              type="button"
                              className="v13-primary-btn"
                              disabled={!storyTextDone || !pendingChoiceId}
                              {...buttonSound(handleCommitChoice)}
                            >
                              {!storyTextDone
                                ? "文章を表示中…"
                                : pendingChoiceId
                                  ? "これで進む"
                                  : "上の方針を選んでください"}
                            </button>
                            <span className="v13-footer-hint">
                              {!storyTextDone
                                ? "文章を読み終えると選択肢が表示されます"
                                : pendingChoiceId
                                  ? "別の方針をクリックして選び直すこともできます"
                                  : game.activeEpisode.choices.length >= 3
                                    ? "ひとつ選んでから「これで進む」で確定します"
                                    : "どちらかを選んでから「これで進む」で確定します"}
                            </span>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="v13-primary-btn"
                              disabled={!storyTextDone}
                              {...buttonSound(handleOpenPlainOutcome)}
                            >
                              結果を見る
                            </button>
                            <span className="v13-footer-hint">
                              {storyTextDone
                                ? "「結果を見る」で結果とステータス変化へ進みます"
                                : "文章を読み終えると結果へ進めます"}
                            </span>
                          </>
                        )}
                      </div>
                      <span className="v13-footer-meta">
                        第{game.week}週 · {calendarLabel}
                      </span>
                    </div>
                  </>
                )}

                {/* Beat 2: Outcome + Distinct Result SVG + Sequential Status Bars */}
                {episodeBeat === "outcome" && game.activeEpisode.resolved && (
                  <>
                    <div className="v13-card-body">
                      <div className="v13-scene-slots layout-result">
                        <div
                          className={`v13-slot-art result-art tone-${game.activeEpisode.resolved.tone}`}
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{
                            __html: renderV13SceneSVG(
                              episodeResultSceneKey,
                              game.activeEpisode.resolved.tone,
                            ),
                          }}
                        />

                        <div
                          className={`v13-text-stage-box result-tone tone-${game.activeEpisode.resolved.tone} ${textMode === "block" && !settledEpisode ? "v13-block-enter" : ""}`}
                        >
                          {game.activeEpisode.resolved.choiceLabel && (
                            <p className="v13-chosen-pill">
                              選んだ方針：
                              {game.activeEpisode.resolved.choiceLabel}
                            </p>
                          )}
                          <FlowingText
                            text={
                              settledEpisode && !game.activeEpisode.choices
                                ? `${game.activeEpisode.body}\n\n${game.activeEpisode.resolved.outcomeBody}`
                                : game.activeEpisode.resolved.outcomeBody
                            }
                            resetKey={`outcome:${episodeKey}:${game.activeEpisode.resolved.choiceLabel ?? ""}:${textMode}`}
                            mode={textMode}
                            instant={settledEpisode}
                            paused={showCutin}
                            blockDelayMs={700}
                            selectedTerm={selectedGlossary?.anchor ?? null}
                            onSelectTerm={handleSelectTerm}
                            onComplete={handleOutcomeTextComplete}
                          />
                        </div>

                        <div
                          className={`v13-status-panel ${
                            outcomeStage === "text" || outcomeStage === "zoom"
                              ? "pending"
                              : ""
                          }`}
                        >
                          <div className="v13-status-panel-placeholder">
                            {outcomeStage === "zoom"
                              ? "中央でステータス変化を反映中…"
                              : "結果の本文を読み終えると、ステータス変化ゲージが表示されます"}
                          </div>
                          <div className="v13-status-panel-inner">
                            <div className="v13-status-panel-head">
                              <span className="v13-status-panel-title">
                                ステータス変化（変化前 → 変化後）
                              </span>
                              <span className="v13-status-panel-sub">
                                {statusNote}
                              </span>
                            </div>
                            <div className="v13-status-bars-grid">
                              {statusRecords.map((rec, idx) => (
                                <StatusGrowthCard
                                  key={rec.key}
                                  rec={rec}
                                  visual={
                                    outcomeStage === "inlineAnim" &&
                                    rec.delta !== 0
                                      ? (inlineVisuals[idx] ?? waitingGrowth)
                                      : completedGrowth
                                  }
                                  isZoom={false}
                                  instant={outcomeStage === "done"}
                                />
                              ))}
                            </div>
                            {prepSteps.map((step, index) => {
                              if (
                                step === outcomePrepStart[index] ||
                                (step !== "done" && step !== "partial")
                              )
                                return null;
                              return (
                                <span
                                  className="v13-prep-result"
                                  key={PREP_LABELS[index]}
                                >
                                  企画進捗：{PREP_LABELS[index]}{" "}
                                  {step === "done"
                                    ? "完了 ✓"
                                    : index === 4
                                      ? "1/2"
                                      : "仮"}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="v13-card-footer">
                      <div className="v13-footer-left">
                        <button
                          type="button"
                          className="v13-primary-btn"
                          disabled={outcomeStage !== "done"}
                          {...buttonSound(handleAdvanceAfterEpisode)}
                        >
                          {outcomeStage === "zoom" ||
                          outcomeStage === "inlineAnim"
                            ? "ステータス反映中…"
                            : nextEpisodeBtnLabel}
                        </button>
                        <span className="v13-footer-hint">
                          {outcomeStage === "done"
                            ? "準備ができたら次へ進みましょう"
                            : outcomeStage === "text"
                              ? "文章を読み終えるとステータス変化が表示されます"
                              : "ステータスが1項目ずつ順番に反映されます"}
                        </span>
                      </div>
                      <span className="v13-footer-meta">
                        第{game.week}週 · {calendarLabel}
                      </span>
                    </div>
                  </>
                )}
              </main>
            )}

            {/* Phase 5: Midterm Check */}
            {phase === "midterm_ready" &&
              (() => {
                const info = midtermWheelForStudy(game);
                if (variant === "climax") {
                  return (
                    <V13RouletteWheel
                      key="midterm-wheel"
                      wheel={info.wheel}
                      eyebrow="5月の節目 · 大一番"
                      badge={info.readinessLabel}
                      title="中間試験＆レポート判定！"
                      subtitle="これまでの勉強の成果と試験休みの過ごし方で盤面が決まりました"
                      toneLabels={MIDTERM_TONE_LABELS}
                      buttonLabel="長押しして結果を見る"
                      onLanded={(face: Face) =>
                        setGame(resolveMidterm(game, face))
                      }
                    />
                  );
                }
                return (
                  <main
                    className="v13-stage-card"
                    aria-labelledby="v13-midterm-ready-heading"
                  >
                    <div className="v13-card-head">
                      <div className="v13-head-title-wrap">
                        <span className="v13-eyebrow">5月の節目</span>
                        <h2
                          id="v13-midterm-ready-heading"
                          className="v13-section-title"
                        >
                          中間試験＆レポートの結果が出た！
                        </h2>
                      </div>
                      <span className="v13-head-badge">
                        {info.readinessLabel}
                      </span>
                    </div>
                    <div className="v13-card-body">
                      <div className="v13-scene-slots layout-story-plain">
                        <div
                          className="v13-slot-art"
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{
                            __html: renderV13SceneSVG("examPrep", "normal"),
                          }}
                        />
                        <div className="v13-text-stage-box">
                          <p className="v13-flow-text">
                            これまでの学業の積み上げと試験休みの過ごし方が、そのまま中間試験＆レポートの結果に表れます。結果を確認しましょう！
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="v13-card-footer">
                      <div className="v13-footer-left">
                        <button
                          type="button"
                          className="v13-primary-btn"
                          {...buttonSound(() => setGame(resolveMidterm(game)))}
                        >
                          結果を見る
                        </button>
                      </div>
                      <span className="v13-footer-meta">第4週 · 試験休み</span>
                    </div>
                  </main>
                );
              })()}

            {/* Phase 6: Midterm Result */}
            {phase === "midterm_result" && game.midtermResult && (
              <ExamResultStage
                key="midterm"
                controls={stageControls}
                result={game.midtermResult}
                examName="中間試験"
                eyebrow="中間試験＆レポート結果"
                toneLabels={MIDTERM_TONE_LABELS}
                fallbackArt={
                  game.midtermResult.tone === "bad" ? "examPanic" : "examClear"
                }
                nextLabel="第5週へ進む"
                settled={settledResult}
                onNext={() => advanceChapter(advanceAfterMidterm(game))}
              />
            )}

            {/* Phase 7: Finals Check (Week 11 End) */}
            {phase === "finals_ready" &&
              (() => {
                const info = finalsWheelForStudy(game);
                if (variant === "climax") {
                  return (
                    <V13RouletteWheel
                      key="finals-wheel"
                      wheel={info.wheel}
                      eyebrow="7月の大一番 · 試験休み②"
                      badge={info.readinessLabel}
                      title="期末テスト"
                      subtitle="夏学期の勉強の積み上げと試験休みの過ごし方で盤面が決まりました"
                      capNote={info.capNote}
                      toneLabels={FINALS_TONE_LABELS}
                      buttonLabel="長押しして結果を見る"
                      onLanded={(face: Face) =>
                        setGame(resolveFinals(game, face))
                      }
                    />
                  );
                }
                return (
                  <main
                    className="v13-stage-card"
                    aria-labelledby="v13-finals-ready-heading"
                  >
                    <div className="v13-card-head">
                      <div className="v13-head-title-wrap">
                        <span className="v13-eyebrow">
                          7月の節目 · 試験休み②
                        </span>
                        <h2
                          id="v13-finals-ready-heading"
                          className="v13-section-title"
                        >
                          期末テストの結果が出た！
                        </h2>
                      </div>
                      <span className="v13-head-badge">
                        {info.readinessLabel}
                      </span>
                    </div>
                    <div className="v13-card-body">
                      <div className="v13-scene-slots layout-story-plain">
                        <div
                          className="v13-slot-art"
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{
                            __html: renderV13SceneSVG("examPrep", "normal"),
                          }}
                        />
                        <div className="v13-text-stage-box">
                          <p className="v13-flow-text">
                            夏学期の授業課題や過去問演習、そして2回目の試験休みの過ごし方が、期末テストの結果に表れます。結果を確認しましょう！
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="v13-card-footer">
                      <div className="v13-footer-left">
                        <button
                          type="button"
                          className="v13-primary-btn"
                          {...buttonSound(() => setGame(resolveFinals(game)))}
                        >
                          結果を見る
                        </button>
                      </div>
                      <span className="v13-footer-meta">
                        第11週 · 試験休み②
                      </span>
                    </div>
                  </main>
                );
              })()}

            {/* Phase 8: Finals Result */}
            {phase === "finals_result" && game.finalsResult && (
              <ExamResultStage
                key="finals"
                controls={stageControls}
                result={game.finalsResult}
                examName="期末テスト"
                eyebrow="期末テスト結果"
                toneLabels={FINALS_TONE_LABELS}
                fallbackArt={
                  game.finalsResult.tone === "bad"
                    ? "finalsPanic"
                    : "finalsClear"
                }
                nextLabel="第12週へ進む"
                settled={settledResult}
                onNext={() => setGame(advanceAfterFinals(game))}
              />
            )}

            {/* Phase 9: Live Event Ready (Week 13 Climax) */}
            {phase === "live_ready" && (
              <ClosingStage
                controls={stageControls}
                eyebrow={`第13週 · ${schoolOption.formatLabel}`}
                title={`いよいよ${schoolOption.name}の企画本番！`}
                art="liveStageReady"
                nextLabel="企画本番へ"
                onNext={() => setGame(resolveLive(game))}
              >
                <div className="v13-text-stage-box">
                  <p className="v13-flow-text">
                    5月から積み上げてきた準備と、コンテンツや進め方について重ねた選択が、いよいよ当日の進行に表れます。
                  </p>
                </div>
              </ClosingStage>
            )}

            {phase === "live_result" && game.liveResult && (
              <LiveResultStage
                controls={stageControls}
                result={game.liveResult}
                teamName={game.teamName}
                onResolveCall={(face) =>
                  setGame((state) => state && resolveLiveCall(state, face))
                }
                onResolve={(id) =>
                  setGame((state) => state && resolveLiveDecision(state, id))
                }
                onNext={() => setGame(advanceAfterLive(game))}
              />
            )}

            {phase === "afterparty_result" && game.afterpartyResult && (
              <ClosingStage
                key="afterparty"
                controls={stageControls}
                eyebrow="打ち上げ"
                title={game.afterpartyResult.title}
                tone={game.afterpartyResult.tone}
                art={game.afterpartyResult.sceneKey}
                text={game.afterpartyResult.summary}
                nextLabel="夏合宿へ進む"
                onNext={() => setGame(advanceAfterAfterparty(game))}
              >
                <ResultDetails
                  details={game.afterpartyResult.details}
                  controls={stageControls}
                />
              </ClosingStage>
            )}

            {phase === "camp_result" && game.campResult && (
              <ClosingStage
                key="camp"
                controls={stageControls}
                eyebrow="夏合宿"
                title={game.campResult.title}
                tone={game.campResult.tone}
                art={game.campResult.sceneKey}
                text={game.campResult.summary}
                nextLabel={
                  isRomanceEligible(game)
                    ? "合宿の帰り道へ"
                    : "エピローグへ進む"
                }
                onNext={() => setGame(advanceAfterCamp(game))}
              >
                <ResultDetails
                  details={game.campResult.details}
                  controls={stageControls}
                />
              </ClosingStage>
            )}

            {phase === "romance_choice" && game.romanceChoice && (
              <RomanceChoiceStage
                controls={stageControls}
                choice={game.romanceChoice}
                onResolve={(id) => setGame(resolveRomanceChoice(game, id))}
              />
            )}

            {phase === "romance_result" && game.romanceEpilogue && (
              <ClosingStage
                key="romance"
                controls={stageControls}
                eyebrow="夏合宿の帰り道"
                title={game.romanceEpilogue.title}
                tone={game.romanceEpilogue.tone}
                art={game.romanceEpilogue.sceneKey}
                text={game.romanceEpilogue.body}
                nextLabel="エピローグへ進む"
                onNext={() => setGame(advanceAfterRomance(game))}
              />
            )}

            {phase === "final_summary" && game.finalSummary && (
              <FinalSummaryStages
                controls={stageControls}
                game={game}
                summary={game.finalSummary}
                onRestart={handleStartGame}
                onTitle={() => handleResetToSetup()}
                onSetup={() => handleResetToSetup(true)}
              />
            )}
            {selectedGlossary && (
              <GlossaryPopover
                {...selectedGlossary}
                onClose={stageControls.closeGlossary}
              />
            )}
          </>
        )}
      </div>

      {game && (
        <TeamPanel
          condition={displayedMetrics.condition}
          reaction={avatarReaction}
          reactionKey={`${game.week}:${phase}:${episodeKey}:${currentClosingScreen?.title ?? ""}`}
          caption={avatarCaption}
        />
      )}

      {/* Front Overlay 1: Cut-in */}
      {game && showCutin && (
        <div
          className={`v13-cutin-overlay ${cutinVisual}`}
          data-kind={
            milestoneCutin?.kind ??
            (fallbackCutin ? "fallback" : game.cutinKind)
          }
          role="dialog"
          aria-modal="true"
          aria-labelledby="v13-cutin-title"
          aria-describedby={fallbackCutin ? "v13-cutin-note" : undefined}
        >
          <div className="v13-cutin-ribbon">
            <div className="v13-cutin-panel">
              <span className="v13-cutin-eyebrow">
                {milestoneCutin?.eyebrow ??
                  fallbackCutin?.eyebrow ??
                  cutinEyebrow}
              </span>
              <h2 id="v13-cutin-title" className="v13-cutin-title">
                {milestoneCutin?.title ??
                  fallbackCutin?.title ??
                  (game.cutinKind === "climax"
                    ? "いよいよ企画本番！"
                    : calendarLabel)}
              </h2>
              {fallbackCutin && (
                <p id="v13-cutin-note" className="v13-cutin-note">
                  {fallbackCutin.note}
                </p>
              )}
              <button
                ref={cutinBtnRef}
                type="button"
                className="v13-cutin-cta"
                aria-disabled={cutinVisual === "closing"}
                {...buttonSound(
                  handleDismissCutin,
                  "confirm",
                  cutinVisual === "open",
                )}
              >
                {milestoneCutin?.buttonLabel ?? cutinButtonLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Front Overlay 2: HUD-to-Center-Zoom-and-Return Sequential Status Overlay */}
      {zoomOverlayState !== "closed" && (
        <div
          className={`v13-zoom-overlay ${zoomOverlayState}`}
          role="dialog"
          aria-modal="true"
          aria-label="ステータス変化の拡大演出"
        >
          <div className="v13-zoom-stage">
            <div className="v13-zoom-head">
              <h3 className="v13-zoom-title">
                <span>ステータス変化</span>
                <span className="v13-zoom-badge">
                  {game?.activeEpisode?.categoryLabel ?? "行動結果"}
                </span>
              </h3>
              <span className="v13-footer-hint">完了後に上部HUDへ戻ります</span>
            </div>
            <div className="v13-zoom-bars-list">
              {statusRecords.map((rec, idx) => (
                <StatusGrowthCard
                  key={rec.key}
                  rec={rec}
                  visual={
                    rec.delta === 0
                      ? completedGrowth
                      : (zoomVisuals[idx] ?? waitingGrowth)
                  }
                  isZoom={true}
                  instant={false}
                />
              ))}
            </div>
            <div className="v13-zoom-foot">{statusNote}</div>
          </div>
        </div>
      )}
    </div>
  );
}
