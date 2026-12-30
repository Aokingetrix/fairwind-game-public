import { useEffect, useRef, useState } from "react";
import { v13Audio } from "../audio/v13Audio";
import { rankFromPoints } from "../game/rouletteRank";
import type { V13EpisodeInstance, V13Metrics } from "../game/v13Types";
import { prefersReducedMotion } from "./playerInteractions";

export const METRIC_LABELS: Record<"study" | "bond" | "condition", string> = {
  study: "勉強",
  bond: "班員の仲",
  condition: "体調",
};

export const METRIC_ORDER = ["study", "bond", "condition"] as const;

type CardAnimState = "waiting" | "active" | "done";
type BarPhase =
  | "before"
  | "filling"
  | "shrinking"
  | "fill"
  | "flash"
  | "reset"
  | "filling-after"
  | "shrinking-down"
  | "flash-down"
  | "reset-down"
  | "shrinking-after"
  | "after";

export interface StatusChangeRecord {
  key: keyof V13Metrics;
  label: string;
  delta: number;
  before: number;
  after: number;
  isCondition: boolean;
}

function formatDelta(value: number): string {
  if (value === 0) return "±0";
  return value >= 0 ? `+${value}` : `−${Math.abs(value)}`;
}

export function buildStatusRecords(
  resolved: NonNullable<V13EpisodeInstance["resolved"]>,
): StatusChangeRecord[] {
  return METRIC_ORDER.map((key) => {
    const before = resolved.beforeMetrics[key];
    const after = resolved.afterMetrics[key];
    return {
      key,
      label: METRIC_LABELS[key],
      delta: after - before,
      before,
      after,
      isCondition: key === "condition",
    };
  });
}

interface GrowthCardVisualState {
  animState: CardAnimState;
  phase: BarPhase;
}

export const waitingGrowth: GrowthCardVisualState = {
  animState: "waiting",
  phase: "before",
};
export const completedGrowth: GrowthCardVisualState = {
  animState: "done",
  phase: "after",
};

export function StatusGrowthCard({
  rec,
  visual,
  isZoom,
  instant,
}: {
  rec: StatusChangeRecord;
  visual: GrowthCardVisualState;
  isZoom: boolean;
  instant: boolean;
}) {
  const unchanged = rec.delta === 0;
  const signClass = unchanged ? "neutral" : rec.delta > 0 ? "pos" : "neg";
  const deltaText = formatDelta(rec.delta);
  const zoomCls = isZoom ? " zoom-card" : "";
  const badgeLg = isZoom ? " lg" : "";

  if (rec.isCondition) {
    const isGain = rec.after >= rec.before;
    const beforePct = Math.max(0, Math.min(100, rec.before));
    const afterPct = Math.max(0, Math.min(100, rec.after));
    const gainWidth =
      visual.phase === "before" ? 0 : Math.max(0, afterPct - beforePct);
    const lossWidth =
      visual.phase === "before" ? Math.max(0, beforePct - afterPct) : 0;

    return (
      <div
        className={`v13-growth-card${zoomCls}`}
        data-key={rec.key}
        data-change={unchanged ? "none" : undefined}
        data-phase={visual.phase}
        data-anim-state={visual.animState}
      >
        <div className="v13-growth-head">
          <span className="v13-growth-title-group">
            <span className="v13-growth-label">{rec.label}</span>
            <span className={`v13-delta-chip ${signClass}`}>{deltaText}</span>
          </span>
          <span className="v13-growth-ranks">
            <span className="v13-metric-value">
              {!unchanged && `${beforePct} → `}
              <strong className={isGain ? "" : "loss-txt"}>{afterPct}</strong>
            </span>
          </span>
        </div>
        <div
          className="v13-meter-track"
          role="progressbar"
          aria-label={`${rec.label} 変化ゲージ`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={afterPct}
        >
          {isGain ? (
            <>
              <div
                className="v13-meter-base cond-fill"
                style={{ width: `${beforePct}%` }}
              />
              {!unchanged && (
                <div
                  className={`v13-meter-gain${visual.phase === "before" || instant ? " no-anim" : ""}`}
                  style={{ left: `${beforePct}%`, width: `${gainWidth}%` }}
                />
              )}
            </>
          ) : (
            <>
              <div
                className="v13-meter-base cond-fill full-round"
                style={{ width: `${afterPct}%` }}
              />
              <div
                className="v13-meter-loss-ghost"
                style={{
                  left: `${afterPct}%`,
                  width: `${Math.max(0, beforePct - afterPct)}%`,
                }}
              />
              <div
                className={`v13-meter-loss${visual.phase === "before" || instant ? " no-anim" : ""}`}
                style={{ left: `${afterPct}%`, width: `${lossWidth}%` }}
              />
            </>
          )}
        </div>
        <div className="v13-growth-meta">
          <span>{unchanged ? "変化なし" : `変化前 ${beforePct}`}</span>
          <strong className={isGain ? "" : "loss-txt"}>
            {unchanged
              ? `${afterPct} / 100`
              : `${isGain ? "回復" : "消耗"}して ${afterPct} / 100`}
          </strong>
        </div>
      </div>
    );
  }

  const beforeInfo = rankFromPoints(rec.before);
  const afterInfo = rankFromPoints(rec.after);
  const isGain = rec.after >= rec.before;
  const rankedUp = afterInfo.index > beforeInfo.index;
  const rankedDown = afterInfo.index < beforeInfo.index;

  let baseRank = beforeInfo.rank;
  let baseWidth = beforeInfo.progressPercent;
  let baseFullRound = false;
  let gainLeft = beforeInfo.progressPercent;
  let gainWidth = 0;
  let gainFromZero = false;
  let gainNoAnim = instant || visual.phase === "before";

  let showLoss = false;
  let lossGhostLeft = 0;
  let lossGhostWidth = 0;
  let lossLeft = 0;
  let lossWidth = 0;
  let lossNoAnim = instant || visual.phase === "before";

  if (isGain) {
    if (rankedUp) {
      if (
        visual.phase === "before" ||
        visual.phase === "fill" ||
        visual.phase === "flash"
      ) {
        baseRank = beforeInfo.rank;
        baseWidth = beforeInfo.progressPercent;
        gainLeft = beforeInfo.progressPercent;
        gainWidth =
          visual.phase === "before"
            ? 0
            : Math.max(0, 100 - beforeInfo.progressPercent);
        gainFromZero = beforeInfo.progressPercent === 0;
      } else if (visual.phase === "reset") {
        baseRank = afterInfo.rank;
        baseWidth = 0;
        gainLeft = 0;
        gainWidth = 0;
        gainFromZero = true;
        gainNoAnim = true;
      } else {
        baseRank = afterInfo.rank;
        baseWidth = 0;
        gainLeft = 0;
        gainWidth = afterInfo.progressPercent;
        gainFromZero = true;
        gainNoAnim = instant;
      }
    } else {
      baseRank = afterInfo.rank;
      baseWidth = beforeInfo.progressPercent;
      gainLeft = beforeInfo.progressPercent;
      gainWidth =
        visual.phase === "before"
          ? 0
          : Math.max(0, afterInfo.progressPercent - beforeInfo.progressPercent);
      gainFromZero = beforeInfo.progressPercent === 0;
    }
  } else {
    showLoss = true;
    if (rankedDown) {
      if (
        visual.phase === "before" ||
        visual.phase === "shrinking-down" ||
        visual.phase === "flash-down"
      ) {
        baseRank = beforeInfo.rank;
        baseWidth = 0;
        baseFullRound = true;
        lossGhostLeft = 0;
        lossGhostWidth = beforeInfo.progressPercent;
        lossLeft = 0;
        lossWidth = visual.phase === "before" ? beforeInfo.progressPercent : 0;
      } else if (visual.phase === "reset-down") {
        baseRank = afterInfo.rank;
        baseWidth = afterInfo.progressPercent;
        baseFullRound = true;
        lossGhostLeft = afterInfo.progressPercent;
        lossGhostWidth = Math.max(0, 100 - afterInfo.progressPercent);
        lossLeft = afterInfo.progressPercent;
        lossWidth = Math.max(0, 100 - afterInfo.progressPercent);
        lossNoAnim = true;
      } else {
        baseRank = afterInfo.rank;
        baseWidth = afterInfo.progressPercent;
        baseFullRound = true;
        lossGhostLeft = afterInfo.progressPercent;
        lossGhostWidth = Math.max(0, 100 - afterInfo.progressPercent);
        lossLeft = afterInfo.progressPercent;
        lossWidth = 0;
        lossNoAnim = instant;
      }
    } else {
      baseRank = afterInfo.rank;
      baseWidth = afterInfo.progressPercent;
      baseFullRound = true;
      const diff = Math.max(
        0,
        beforeInfo.progressPercent - afterInfo.progressPercent,
      );
      lossGhostLeft = afterInfo.progressPercent;
      lossGhostWidth = diff;
      lossLeft = afterInfo.progressPercent;
      lossWidth = visual.phase === "before" ? diff : 0;
    }
  }

  return (
    <div
      className={`v13-growth-card${zoomCls}`}
      data-key={rec.key}
      data-change={unchanged ? "none" : undefined}
      data-ranked-up={rankedUp ? "true" : undefined}
      data-ranked-down={rankedDown ? "true" : undefined}
      data-phase={visual.phase}
      data-anim-state={visual.animState}
    >
      <div className="v13-growth-head">
        <span className="v13-growth-title-group">
          <span className="v13-growth-label">{rec.label}</span>
          <span className={`v13-delta-chip ${signClass}`}>{deltaText}</span>
        </span>
        <span className="v13-growth-ranks">
          {rankedUp || rankedDown ? (
            <>
              <span
                className={`v13-rank-badge${badgeLg}`}
                data-rank={beforeInfo.rank}
              >
                {beforeInfo.rank}
              </span>
              <span className="v13-rank-arrow" aria-hidden="true">
                →
              </span>
              <span
                className={`v13-rank-badge${badgeLg}`}
                data-rank={afterInfo.rank}
              >
                {afterInfo.rank}
              </span>
              {rankedUp && <span className="v13-rank-up-tag">RANK UP!</span>}
              {rankedDown && <span className="v13-rank-down-tag">DOWN</span>}
            </>
          ) : (
            <span
              className={`v13-rank-badge${badgeLg}`}
              data-rank={afterInfo.rank}
            >
              {afterInfo.rank}
            </span>
          )}
        </span>
      </div>
      <div
        className="v13-meter-track"
        role="progressbar"
        aria-label={`${rec.label} 成長ゲージ`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={afterInfo.progressPercent}
      >
        <div
          className={`v13-meter-base v13-rank-fill${baseFullRound ? " full-round" : ""}`}
          data-rank={baseRank}
          style={{ width: `${baseWidth}%` }}
        />
        {unchanged ? null : !showLoss ? (
          <div
            className={`v13-meter-gain${gainFromZero ? " from-zero" : ""}${gainNoAnim ? " no-anim" : ""}`}
            style={{ left: `${gainLeft}%`, width: `${gainWidth}%` }}
          />
        ) : (
          <>
            <div
              className="v13-meter-loss-ghost"
              style={{
                left: `${lossGhostLeft}%`,
                width: `${lossGhostWidth}%`,
              }}
            />
            <div
              className={`v13-meter-loss${lossNoAnim ? " no-anim" : ""}`}
              style={{ left: `${lossLeft}%`, width: `${lossWidth}%` }}
            />
          </>
        )}
      </div>
      <div className="v13-growth-meta">
        <span>
          {!unchanged && `${beforeInfo.rank} ${beforeInfo.progressPercent}% → `}
          {afterInfo.rank} {afterInfo.progressPercent}%
        </span>
        <strong className={isGain ? "" : "loss-txt"}>
          {unchanged
            ? "変化なし"
            : rankedUp
              ? `${beforeInfo.rank} → ${afterInfo.rank} にランクアップ！`
              : rankedDown
                ? `${beforeInfo.rank} → ${afterInfo.rank} にダウン`
                : isGain
                  ? `ランク内 +${afterInfo.progressPercent - beforeInfo.progressPercent}%`
                  : `ランク内 −${beforeInfo.progressPercent - afterInfo.progressPercent}%`}
        </strong>
      </div>
    </div>
  );
}

export function useSequentialGrowth(
  records: readonly StatusChangeRecord[],
  runKey: string | null,
  callbacks: {
    onCardStart: (rec: StatusChangeRecord, step: number) => void;
    onCardDone: (rec: StatusChangeRecord) => void;
    onAllDone: () => void;
  },
): GrowthCardVisualState[] {
  const cbRef = useRef(callbacks);
  cbRef.current = callbacks;

  const [visuals, setVisuals] = useState<GrowthCardVisualState[]>([]);

  useEffect(() => {
    const initialVisuals = records.map((rec) =>
      rec.delta === 0 ? completedGrowth : waitingGrowth,
    );
    if (!runKey) {
      setVisuals(initialVisuals);
      return;
    }

    const changedIndexes = records.flatMap((rec, idx) =>
      rec.delta === 0 ? [] : [idx],
    );
    if (changedIndexes.length === 0 || prefersReducedMotion()) {
      setVisuals(records.map(() => completedGrowth));
      const id = window.setTimeout(() => cbRef.current.onAllDone(), 0);
      return () => window.clearTimeout(id);
    }

    setVisuals(initialVisuals);

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };
    const updateCard = (idx: number, patch: Partial<GrowthCardVisualState>) => {
      setVisuals((prev) =>
        prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
      );
    };

    const GAP_MS = 350;
    let cursor = 120;

    changedIndexes.forEach((idx, step) => {
      const rec = records[idx];
      const startAt = cursor;
      schedule(() => {
        v13Audio.playSe(rec.delta > 0 ? "statusUp" : "statusDown");
        updateCard(idx, { animState: "active" });
        cbRef.current.onCardStart(rec, step + 1);
      }, startAt);

      let dur = 640;

      if (rec.isCondition) {
        const isGain = rec.after >= rec.before;
        if (isGain) {
          schedule(() => updateCard(idx, { phase: "filling" }), startAt + 80);
          schedule(() => {
            updateCard(idx, { phase: "after", animState: "done" });
            cbRef.current.onCardDone(rec);
          }, startAt + 640);
          dur = 640;
        } else {
          schedule(() => updateCard(idx, { phase: "shrinking" }), startAt + 80);
          schedule(() => {
            updateCard(idx, { phase: "after", animState: "done" });
            cbRef.current.onCardDone(rec);
          }, startAt + 720);
          dur = 720;
        }
      } else {
        const beforeInfo = rankFromPoints(rec.before);
        const afterInfo = rankFromPoints(rec.after);
        const rankedUp = afterInfo.index > beforeInfo.index;
        const rankedDown = afterInfo.index < beforeInfo.index;

        if (rankedUp) {
          schedule(() => updateCard(idx, { phase: "fill" }), startAt + 80);
          schedule(() => updateCard(idx, { phase: "flash" }), startAt + 620);
          schedule(() => updateCard(idx, { phase: "reset" }), startAt + 960);
          schedule(
            () => updateCard(idx, { phase: "filling-after" }),
            startAt + 1010,
          );
          schedule(() => {
            updateCard(idx, { phase: "after", animState: "done" });
            cbRef.current.onCardDone(rec);
          }, startAt + 1560);
          dur = 1560;
        } else if (rankedDown) {
          schedule(
            () => updateCard(idx, { phase: "shrinking-down" }),
            startAt + 80,
          );
          schedule(
            () => updateCard(idx, { phase: "flash-down" }),
            startAt + 560,
          );
          schedule(
            () => updateCard(idx, { phase: "reset-down" }),
            startAt + 860,
          );
          schedule(
            () => updateCard(idx, { phase: "shrinking-after" }),
            startAt + 910,
          );
          schedule(() => {
            updateCard(idx, { phase: "after", animState: "done" });
            cbRef.current.onCardDone(rec);
          }, startAt + 1460);
          dur = 1460;
        } else if (rec.after >= rec.before) {
          schedule(() => updateCard(idx, { phase: "filling" }), startAt + 80);
          schedule(() => {
            updateCard(idx, { phase: "after", animState: "done" });
            cbRef.current.onCardDone(rec);
          }, startAt + 640);
          dur = 640;
        } else {
          schedule(() => updateCard(idx, { phase: "shrinking" }), startAt + 80);
          schedule(() => {
            updateCard(idx, { phase: "after", animState: "done" });
            cbRef.current.onCardDone(rec);
          }, startAt + 720);
          dur = 720;
        }
      }

      cursor += dur + (step < changedIndexes.length - 1 ? GAP_MS : 0);
    });

    schedule(() => cbRef.current.onAllDone(), cursor);

    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, [records, runKey]);

  return visuals;
}
