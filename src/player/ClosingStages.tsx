import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { renderV13SceneSVG } from "../art/v13Art";
import { v13Audio } from "../audio/v13Audio";
import { rankFromPoints } from "../game/rouletteRank";
import type { Face, Tone } from "../game/rouletteStories";
import { buildCausalLinks, LIVE_CALL_WHEEL } from "../game/v13Engine";
import { getSchoolOption } from "../game/v13Events";
import type {
  V13GameState,
  V13LiveResult,
  V13LiveScene,
  V13LogEntry,
  V13MidtermDetail,
  V13MidtermResult,
  V13RomanceChoice,
  V13RomanceChoiceId,
  V13SceneKey,
} from "../game/v13Types";
import { souvenirFromGame } from "../results/v13Souvenir";
import { V13RouletteWheel } from "./V13RouletteWheel";
import { V13SouvenirModal } from "./V13SouvenirModal";
import { METRIC_LABELS } from "./StatusGrowthCard";
import {
  AnnotatedText,
  FlowingText,
  type FlowingTextProps,
  type TextRevealMode,
} from "./StoryText";
import { buttonSound, prefersReducedMotion } from "./playerInteractions";

export const MIDTERM_TONE_LABELS: Record<
  Tone,
  { mark: string; label: string }
> = {
  good: { mark: "◎", label: "好調！" },
  normal: { mark: "〇", label: "乗り切った" },
  bad: { mark: "×", label: "赤信号…" },
};

export const FINALS_TONE_LABELS: Record<Tone, { mark: string; label: string }> =
  {
    good: { mark: "◎", label: "会心の手応え！" },
    normal: { mark: "〇", label: "単位死守" },
    bad: { mark: "×", label: "苦戦…" },
  };

const LIVE_TONE_LABELS: Record<Tone, { mark: string; label: string }> = {
  good: { mark: "◎", label: "大成功！" },
  normal: { mark: "〇", label: "やり切った" },
  bad: { mark: "×", label: "波乱の完走" },
};

interface ClosingStageControls {
  mode: TextRevealMode;
  pauseText: boolean;
  pauseAuto?: boolean;
  instantText: boolean;
  selectedTerm: HTMLButtonElement | null;
  onSelectTerm: FlowingTextProps["onSelectTerm"];
  primaryRef: React.RefObject<HTMLButtonElement | null>;
  closeGlossary: () => void;
  reportReaction: (title: string, tone: Tone) => void;
}

export function ClosingStage({
  controls,
  eyebrow,
  title,
  tone = "normal",
  badge,
  outcome,
  art,
  text,
  page = 0,
  instant = false,
  nextLabel,
  nextDisabled = false,
  allowEarlyNext = false,
  autoAdvanceMs,
  autoPaused = false,
  teamName,
  onNext,
  timeline,
  children,
  secondary,
}: {
  controls: ClosingStageControls;
  eyebrow: string;
  title: string;
  tone?: Tone;
  badge?: string;
  outcome?: V13MidtermDetail["outcome"];
  art?: V13SceneKey;
  text?: string;
  page?: number;
  instant?: boolean;
  nextLabel?: string;
  nextDisabled?: boolean;
  allowEarlyNext?: boolean;
  autoAdvanceMs?: number;
  autoPaused?: boolean;
  teamName?: string;
  onNext: () => void;
  timeline?: ReactNode;
  children?: ReactNode;
  secondary?: ReactNode;
}) {
  const { reportReaction } = controls;
  useLayoutEffect(
    () => reportReaction(title, tone),
    [reportReaction, title, tone],
  );
  const showImmediately = instant || controls.instantText;
  const readingKey = `${page}:${controls.mode}`;
  const [readingState, setReadingState] = useState({
    key: readingKey,
    complete: false,
  });
  const currentReading = readingState.key === readingKey;
  if (!currentReading) setReadingState({ key: readingKey, complete: false });
  const reading =
    !showImmediately &&
    Boolean(text) &&
    (!currentReading || !readingState.complete);
  const canAdvance = !nextDisabled && (!reading || allowEarlyNext);
  const canAutoAdvance =
    !autoPaused &&
    !reading &&
    !nextDisabled &&
    !controls.pauseText &&
    !controls.pauseAuto;
  const closeGlossary = controls.closeGlossary;
  const progressFill = useRef<HTMLDivElement>(null);
  const elapsed = useRef({ key: readingKey, ms: 0 });
  useEffect(() => {
    if (elapsed.current.key !== readingKey) {
      elapsed.current = { key: readingKey, ms: 0 };
    }
    if (!autoAdvanceMs || !canAutoAdvance) return;
    const started = performance.now();
    const alreadyElapsed = elapsed.current.ms;
    let frame: number;
    const tick = (now: number) => {
      const ms = Math.min(autoAdvanceMs, alreadyElapsed + now - started);
      elapsed.current.ms = ms;
      if (progressFill.current) {
        progressFill.current.style.transform = `scaleX(${ms / autoAdvanceMs})`;
      }
      if (ms === autoAdvanceMs) {
        closeGlossary();
        onNext();
      } else {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [autoAdvanceMs, canAutoAdvance, closeGlossary, onNext, readingKey]);
  return (
    <main
      className="v13-stage-card v13-closing-stage"
      data-tone={tone}
      aria-labelledby="v13-closing-heading"
    >
      <div className="v13-card-head">
        <div className="v13-head-title-wrap">
          <span className="v13-eyebrow">{eyebrow}</span>
          <h2 className="v13-section-title" id="v13-closing-heading">
            {title}
          </h2>
        </div>
        {badge && (
          <span className="v13-climax-badge" data-tone={tone}>
            {badge}
          </span>
        )}
      </div>
      {timeline && (
        <div>
          {timeline}
          <div className="v13-live-auto-track" aria-hidden="true">
            <div
              key={readingKey}
              ref={progressFill}
              className="v13-live-auto-fill"
            />
          </div>
        </div>
      )}
      <div className="v13-card-body">
        <div
          key={page}
          className={art ? "v13-closing-body with-art" : "v13-closing-body"}
        >
          {art && (
            <div
              className={`v13-slot-art result-art tone-${tone}`}
              aria-hidden="true"
              dangerouslySetInnerHTML={{
                __html: renderV13SceneSVG(art, tone, { teamName }),
              }}
            />
          )}
          <div className="v13-closing-copy">
            {text && (
              <div
                className={`v13-text-stage-box result-tone tone-${tone}`}
                data-outcome={outcome}
              >
                <FlowingText
                  key={readingKey}
                  resetKey={readingKey}
                  text={text}
                  mode={controls.mode}
                  instant={showImmediately}
                  paused={controls.pauseText}
                  selectedTerm={controls.selectedTerm}
                  onSelectTerm={controls.onSelectTerm}
                  onComplete={() =>
                    setReadingState({ key: readingKey, complete: true })
                  }
                />
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
      <div className="v13-card-footer">
        <div className="v13-footer-left">
          {nextLabel && (
            <button
              ref={controls.primaryRef}
              type="button"
              className="v13-primary-btn"
              aria-disabled={!canAdvance}
              {...buttonSound(
                () => {
                  closeGlossary();
                  onNext();
                },
                "confirm",
                canAdvance,
              )}
            >
              {nextLabel}
            </button>
          )}
          {secondary}
        </div>
      </div>
    </main>
  );
}

export function RomanceChoiceStage({
  controls,
  choice,
  onResolve,
}: {
  controls: ClosingStageControls;
  choice: V13RomanceChoice;
  onResolve: (id: V13RomanceChoiceId) => void;
}) {
  const [selected, setSelected] = useState<V13RomanceChoiceId | null>(null);
  return (
    <ClosingStage
      controls={controls}
      eyebrow="夏合宿"
      title={choice.title}
      art={choice.sceneKey}
      text={choice.body}
      nextLabel="これで進む"
      nextDisabled={selected === null}
      onNext={() => {
        if (selected !== null) onResolve(selected);
      }}
    >
      <ClosingChoices
        choices={choice.choices}
        selected={selected}
        onSelect={setSelected}
      />
    </ClosingStage>
  );
}

function ClosingChoices<Id extends string>({
  choices,
  selected,
  onSelect,
}: {
  choices: readonly { id: Id; label: string }[];
  selected: Id | null;
  onSelect: (id: Id) => void;
}) {
  return (
    <div className="v13-choices-grid" data-count={choices.length}>
      {choices.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className="v13-choice-btn v13-closing-choice"
          data-selected={selected === id}
          aria-pressed={selected === id}
          {...buttonSound(() => onSelect(id), "cardSelect", selected !== id)}
        >
          <span className="v13-choice-label">{label}</span>
        </button>
      ))}
    </div>
  );
}

export function ResultDetails({
  details,
  controls,
}: {
  details: readonly V13MidtermDetail[];
  controls: ClosingStageControls;
}) {
  return (
    <ul className="v13-payoff-list">
      {details.map((detail, index) => (
        <li
          key={index}
          className="v13-payoff-item"
          data-outcome={detail.outcome}
        >
          <p className="v13-payoff-detail">
            <AnnotatedText
              text={detail.text}
              selectedTerm={controls.selectedTerm}
              onSelectTerm={controls.onSelectTerm}
            />
          </p>
        </li>
      ))}
    </ul>
  );
}

export function ExamResultStage({
  controls,
  result,
  examName,
  eyebrow,
  toneLabels,
  fallbackArt,
  nextLabel,
  onNext,
  settled = false,
}: {
  controls: ClosingStageControls;
  result: V13MidtermResult;
  examName: string;
  eyebrow: string;
  toneLabels: typeof MIDTERM_TONE_LABELS;
  fallbackArt: V13SceneKey;
  nextLabel: string;
  onNext: () => void;
  settled?: boolean;
}) {
  const [step, setStep] = useState(settled ? result.details.length : 0);
  const detail = result.details[step];
  const playedOverallSe = useRef(false);
  useEffect(() => {
    if (settled || detail || playedOverallSe.current) return;
    playedOverallSe.current = true;
    const examSe = {
      good: "testGood",
      normal: "testNormal",
      bad: "testBad",
    } as const;
    v13Audio.playSe(examSe[result.tone]);
  }, [detail, result.tone, settled]);
  const label = toneLabels[result.tone];
  const mark = `${result.face ? `出目 ${result.face} · ` : ""}${label.mark} ${label.label}`;
  return (
    <ClosingStage
      controls={controls}
      eyebrow={detail ? examName : eyebrow}
      title={
        detail
          ? `振り返り（${step + 1} / ${result.details.length}）`
          : result.title
      }
      badge={detail ? undefined : mark}
      outcome={detail?.outcome}
      tone={detail ? OUTCOME_BADGES[detail.outcome].tone : result.tone}
      art={detail ? "examPrep" : (result.sceneKey ?? fallbackArt)}
      text={detail?.text ?? result.summary}
      page={step}
      instant={settled}
      nextLabel={
        detail
          ? step + 1 < result.details.length
            ? "次の振り返りへ"
            : "全体の結果を見る"
          : nextLabel
      }
      onNext={detail ? () => setStep(step + 1) : onNext}
    >
      {settled && !detail && (
        <ResultDetails details={result.details} controls={controls} />
      )}
    </ClosingStage>
  );
}

const OUTCOME_BADGES = {
  good: { tone: "good", label: "◎ 大好評" },
  neutral: { tone: "normal", label: "〇 まずまず" },
  bad: { tone: "bad", label: "△ ヒヤリ" },
} as const;

const LIVE_CALL_LABELS = {
  good: { mark: "◎", label: "すぐ出る！" },
  normal: { mark: "〇", label: "ギリギリ出る！" },
  bad: { mark: "×", label: "出ない……" },
} as const;

interface LiveStep {
  page: number;
  label: string;
  kind: "scene" | "call" | "sign" | "summary";
  scene?: V13LiveScene;
}

function LiveTimeline({
  steps,
  activeIndex,
}: {
  steps: readonly LiveStep[];
  activeIndex: number;
}) {
  return (
    <section className="v13-live-timeline" aria-label="当日の流れ">
      <h3 className="v13-eyebrow">当日の流れ</h3>
      <ol className="v13-prep-track">
        {steps.map(({ page, label }, index) => {
          const state =
            index === activeIndex
              ? "current"
              : index < activeIndex
                ? "done"
                : "upcoming";
          return (
            <li
              className="v13-prep-step"
              key={page}
              aria-current={state === "current" ? "step" : undefined}
              data-line-left={
                index > 0
                  ? index <= activeIndex
                    ? "solid"
                    : "muted"
                  : undefined
              }
              data-line-right={
                index < steps.length - 1
                  ? index < activeIndex
                    ? "solid"
                    : "muted"
                  : undefined
              }
            >
              <span
                className="v13-prep-badge"
                data-state={state}
                aria-hidden="true"
              >
                {state === "done" ? (
                  "✓"
                ) : state === "current" ? (
                  <span className="v13-prep-dot" />
                ) : null}
              </span>
              <span className="v13-prep-label">{label}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function LiveCallWheel({
  reportReaction,
  phoneCall,
  timeline,
  onLanded,
}: {
  reportReaction: ClosingStageControls["reportReaction"];
  phoneCall: NonNullable<V13LiveResult["phoneCall"]>;
  timeline: ReactNode;
  onLanded: (face: Face) => void;
}) {
  const eyebrow = "当日ハプニング · 鬼電ルーレット";
  const { title, body, sceneKey } = phoneCall;
  useLayoutEffect(
    () => reportReaction(title, "normal"),
    [reportReaction, title],
  );
  return (
    <div className="v13-live-call">
      <div className="v13-live-call-timeline">
        {timeline}
        <div className="v13-live-auto-track" aria-hidden="true" />
      </div>
      <V13RouletteWheel
        wheel={LIVE_CALL_WHEEL}
        eyebrow={eyebrow}
        title={title}
        subtitle={body}
        toneLabels={LIVE_CALL_LABELS}
        buttonLabel="📞 長押しで鬼電をかける！"
        onLanded={onLanded}
      />
      <aside className="v13-live-call-aside">
        <div
          className="v13-slot-art"
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html: renderV13SceneSVG(sceneKey, "normal"),
          }}
        />
        <ul className="v13-wheel-legend" aria-label="ルーレットの凡例">
          {Object.entries(LIVE_CALL_LABELS).map(([tone, { mark, label }]) => (
            <li key={tone} data-tone={tone}>
              <strong>
                {mark} {label}
              </strong>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export function LiveResultStage({
  controls,
  result,
  teamName,
  onResolveCall,
  onResolve,
  onNext,
}: {
  controls: ClosingStageControls;
  result: V13LiveResult;
  teamName: string;
  onResolveCall: (face: Face) => void;
  onResolve: (choiceId: string) => void;
  onNext: () => void;
}) {
  const { phoneCall } = result;
  // Keep pages from older saves stable and reserve the gap after opening for the call.
  const steps = result.scenes.flatMap((scene, index): LiveStep[] =>
    phoneCall && scene.sceneKey === phoneCall.sceneKey
      ? []
      : [
          {
            kind: "scene",
            scene,
            page: index * 2,
            label: scene.id === "snapshot" ? "当日スナップ" : scene.kicker,
          },
        ],
  );
  if (phoneCall) steps.splice(1, 0, { kind: "call", page: 1, label: "鬼電" });
  const signPage = result.scenes.length * 2;
  const signDecision =
    result.decision?.sceneKey === "livePhoneCallScene" &&
    !result.decision.resolvedChoiceId
      ? undefined
      : result.decision;
  if (signDecision) {
    steps.push({
      kind: "sign",
      page: signPage,
      label:
        signDecision.sceneKey === "liveAutographScene"
          ? "サイン"
          : "本番の判断",
    });
  }
  steps.push({ kind: "summary", page: signPage + 2, label: "総合結果" });

  const [stepIndex, setStepIndex] = useState(0);
  const [auto, setAuto] = useState(() => !prefersReducedMotion());
  const [selected, setSelected] = useState<string | null>(null);
  const [holdingCallResult, setHoldingCallResult] = useState(false);
  useEffect(() => {
    if (!holdingCallResult) return;
    // The shared wheel already waits 680 ms after landing.
    const timer = window.setTimeout(() => setHoldingCallResult(false), 520);
    return () => window.clearTimeout(timer);
  }, [holdingCallResult]);

  const advance = useCallback(() => setStepIndex(stepIndex + 1), [stepIndex]);
  const step = steps[stepIndex];
  const timeline = <LiveTimeline steps={steps} activeIndex={stepIndex} />;
  if (
    step.kind === "call" &&
    phoneCall &&
    (!phoneCall.result || holdingCallResult)
  ) {
    return (
      <LiveCallWheel
        reportReaction={controls.reportReaction}
        phoneCall={phoneCall}
        timeline={timeline}
        onLanded={(face) => {
          setHoldingCallResult(!prefersReducedMotion());
          onResolveCall(face);
        }}
      />
    );
  }
  const call = step.kind === "call" ? phoneCall?.result : undefined;
  const scene = step.scene;
  const decision = step.kind === "sign" ? signDecision : undefined;
  const choosing = Boolean(decision && !decision.resolvedChoiceId);
  const summary = step.kind === "summary";
  const outcome = scene && OUTCOME_BADGES[scene.outcome];
  const mark = LIVE_TONE_LABELS[result.tone];
  return (
    <ClosingStage
      controls={controls}
      timeline={timeline}
      teamName={teamName}
      eyebrow={
        scene?.kicker ??
        (call ? "鬼電結果" : decision ? "本番の思い出" : "企画本番の総合結果")
      }
      title={scene?.title ?? call?.title ?? decision?.title ?? result.title}
      badge={
        call
          ? LIVE_CALL_LABELS[call.tone].mark
          : summary
            ? `${mark.mark} ${mark.label}`
            : outcome?.label
      }
      tone={
        outcome?.tone ??
        call?.tone ??
        decision?.resolvedTone ??
        (summary ? result.tone : "normal")
      }
      art={
        scene?.sceneKey ??
        call?.sceneKey ??
        decision?.resolvedSceneKey ??
        decision?.sceneKey ??
        result.sceneKey
      }
      text={
        scene?.text ??
        call?.body ??
        decision?.resolvedBody ??
        decision?.body ??
        result.summary
      }
      page={step.page + Number(Boolean(decision?.resolvedChoiceId))}
      nextLabel={
        summary
          ? "打ち上げへ進む"
          : choosing
            ? "これで進む"
            : call
              ? "本番の続きへ進む"
              : decision
                ? "閉会へ進む"
                : "今すぐ次へ"
      }
      nextDisabled={choosing && selected === null}
      allowEarlyNext={Boolean(scene)}
      autoAdvanceMs={scene ? (stepIndex === 0 ? 5500 : 4800) : undefined}
      autoPaused={!auto}
      onNext={
        summary
          ? onNext
          : choosing
            ? () => {
                if (selected !== null) onResolve(selected);
              }
            : advance
      }
      secondary={
        scene && (
          <button
            type="button"
            className="v13-secondary-btn"
            onClick={() => setAuto((enabled) => !enabled)}
          >
            {auto ? "⏸ 一時停止" : "▶ 自動送り再開"}
          </button>
        )
      }
    >
      {choosing && decision && (
        <ClosingChoices
          choices={decision.choices}
          selected={selected}
          onSelect={setSelected}
        />
      )}
      {summary && (
        <ul className="v13-outcome-chips" aria-label="場面ごとの結果">
          {steps.flatMap(({ scene }) =>
            scene ? (
              <li
                key={scene.id}
                className="v13-climax-badge"
                data-tone={OUTCOME_BADGES[scene.outcome].tone}
              >
                {scene.kicker} · {OUTCOME_BADGES[scene.outcome].label}
              </li>
            ) : (
              []
            ),
          )}
        </ul>
      )}
    </ClosingStage>
  );
}

export function FinalSummaryStages({
  controls,
  game,
  summary,
  onRestart,
  onTitle,
  onSetup,
}: {
  controls: ClosingStageControls;
  game: V13GameState;
  summary: NonNullable<V13GameState["finalSummary"]>;
  onRestart: () => void;
  onTitle: () => void;
  onSetup: () => void;
}) {
  const [summaryStep, setSummaryStep] = useState<0 | 1 | 2>(0);
  const [showSouvenir, setShowSouvenir] = useState(false);
  const causalLinks = summary.causalLinks ?? buildCausalLinks(game);
  const titles = ["後日譚", summary.overallTitle, "全13週のダイジェスト"];
  const labels = [
    "選択の結果と称号を見る",
    "全13週のダイジェストを見る",
    "今の設定でもう一度遊ぶ",
  ];
  return (
    <ClosingStage
      controls={controls}
      eyebrow={`全13週間クリア · ${game.teamName} · ${getSchoolOption(game.schoolId).name}`}
      title={titles[summaryStep]}
      tone={summaryStep === 0 ? "good" : undefined}
      art={
        summaryStep === 0
          ? (game.aftermathSceneKey ?? "epilogueDigest")
          : undefined
      }
      text={summaryStep === 0 ? summary.aftermathBody : undefined}
      page={summaryStep}
      nextLabel={labels[summaryStep]}
      onNext={
        summaryStep === 2
          ? onRestart
          : () => setSummaryStep(summaryStep === 0 ? 1 : 2)
      }
      secondary={
        summaryStep > 0 && (
          <>
            {summaryStep === 2 && (
              <>
                <button
                  type="button"
                  className="v13-secondary-btn"
                  {...buttonSound(onTitle)}
                >
                  タイトルに戻る
                </button>
                <button
                  type="button"
                  className="v13-secondary-btn"
                  {...buttonSound(onSetup)}
                >
                  設定を変えてもう一度遊ぶ
                </button>
              </>
            )}
            <button
              type="button"
              className="v13-secondary-btn"
              {...buttonSound(() => setShowSouvenir(true))}
            >
              結果を保存・印刷する
            </button>
            <button
              type="button"
              className="v13-secondary-btn"
              {...buttonSound(() => {
                controls.closeGlossary();
                setSummaryStep(summaryStep === 2 ? 1 : 0);
              })}
            >
              {summaryStep === 2 ? "称号へ戻る" : "後日譚へ戻る"}
            </button>
          </>
        )
      }
    >
      {summaryStep === 0 && !controls.pauseText && summary.shinkansenNote && (
        <p className="v13-shinkansen-note">
          <AnnotatedText
            text={summary.shinkansenNote}
            selectedTerm={controls.selectedTerm}
            onSelectTerm={controls.onSelectTerm}
          />
        </p>
      )}
      {summaryStep === 1 && (
        <>
          <div className="v13-final-ranks-bar">
            {(["study", "bond"] as const).map((key) => {
              const { rank } = rankFromPoints(game.metrics[key]);
              return (
                <div key={key} className="v13-final-rank-pill">
                  <span className="v13-final-rank-label">
                    {METRIC_LABELS[key]}
                  </span>
                  <span className="v13-rank-badge" data-rank={rank}>
                    {rank}
                  </span>
                </div>
              );
            })}
            <div className="v13-final-rank-pill">
              <span className="v13-final-rank-label">体調</span>
              <span className="v13-metric-value">{game.metrics.condition}</span>
            </div>
          </div>
          <p className="v13-epilogue-note">{summary.overallNote}</p>
          {causalLinks.length > 0 && (
            <section className="v13-summary-notes-wrap">
              <h3 className="v13-eyebrow">あの選択が本番に効いた</h3>
              <ul className="v13-causal-list">
                {causalLinks.map(({ id, weekLabel, cause, effect, tone }) => (
                  <li key={id} className="v13-causal-row" data-tone={tone}>
                    <span className="v13-causal-week">{weekLabel}</span>
                    <span>{cause}</span>
                    <span className="v13-causal-arrow">→</span>
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
      {summaryStep === 2 && (
        <V13Digest logs={game.logs} label="全13週のダイジェスト" />
      )}
      {showSouvenir && (
        <V13SouvenirModal
          data={souvenirFromGame(game)}
          onClose={() => setShowSouvenir(false)}
        />
      )}
    </ClosingStage>
  );
}

function V13Digest({ logs, label }: { logs: V13LogEntry[]; label: string }) {
  return (
    <section className="v13-summary-right v13-digest" aria-label={label}>
      <div className="v13-timeline-head">
        <span className="v13-timeline-heading">全{logs.length}件</span>
      </div>
      <ol className="v13-timeline-list" tabIndex={0} aria-label={label}>
        {logs.map((entry) => (
          <li
            key={entry.id}
            className="v13-timeline-item v13-timeline-with-art"
          >
            <div
              className="v13-timeline-thumb"
              aria-hidden="true"
              dangerouslySetInnerHTML={{
                __html: renderV13SceneSVG(entry.sceneKey, entry.tone),
              }}
            />
            <div className="v13-timeline-content">
              <div className="v13-timeline-meta">
                <span>
                  第{entry.week}週 · {entry.calendarLabel}
                </span>
                <span>· {entry.categoryLabel}</span>
              </div>
              <span className="v13-timeline-title">{entry.title}</span>
              <p className="v13-timeline-body">{entry.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
