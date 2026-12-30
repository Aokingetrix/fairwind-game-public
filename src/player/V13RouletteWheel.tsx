import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { v13Audio } from "../audio/v13Audio";
import {
  chargeBarProgress,
  chargePowerRatio,
  chargeTrembleIntensity,
  chargeWindupAngle,
  faceAtRotation,
  isChargeTrembling,
  maxChargeMs,
  sectorDegrees,
  spinAngleAtProgress,
  targetRotationForFace,
} from "../game/rouletteRank";
import {
  faces,
  type Face,
  type Tone,
  type WheelLayout,
} from "../game/rouletteStories";
import "./v13.css";

const minSpinMs = 1750;
const maxSpinMs = 3800;
const landedRevealDelayMs = 680;
const toneOrder: readonly Tone[] = ["good", "normal", "bad"];

export interface V13RouletteWheelProps {
  wheel: WheelLayout;
  eyebrow?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  capNote?: string | null;
  toneLabels: Record<Tone, { mark: string; label: string }>;
  buttonLabel?: string;
  onLanded: (face: Face, tone: Tone) => void;
}

type WheelStage =
  | { kind: "ready" }
  | {
      kind: "spinning";
      face: Face;
      tone: Tone;
      spinMs: number;
      spins: number;
      startAngle: number;
    }
  | {
      kind: "landed";
      face: Face;
      tone: Tone;
      spins: number;
    };

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function polarPoint(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function V13RouletteWheel({
  wheel,
  eyebrow = "ROULETTE",
  badge,
  title,
  subtitle,
  capNote,
  toneLabels,
  buttonLabel = "長押しして回す",
  onLanded,
}: V13RouletteWheelProps) {
  const titleId = useId();
  const wheelRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const chargeBarFillRef = useRef<HTMLDivElement>(null);
  const activeFaceRef = useRef<Face | null>(null);
  const chargeStartRef = useRef<number | null>(null);
  const chargeFrameRef = useRef<number | null>(null);
  const tremblingRef = useRef(false);
  const pointerTriggeredRef = useRef(false);
  const reportedRef = useRef(false);
  const onLandedRef = useRef(onLanded);
  onLandedRef.current = onLanded;

  const [stage, setStage] = useState<WheelStage>({ kind: "ready" });
  const [charging, setCharging] = useState(false);
  const [trembling, setTrembling] = useState(false);
  const [activeFace, setActiveFace] = useState<Face | null>(null);
  const [pointerTick, setPointerTick] = useState(0);

  const spinning = stage.kind === "spinning";
  const landed = stage.kind === "landed" ? stage : null;

  useEffect(() => {
    if (stage.kind === "ready") {
      if (discRef.current) {
        discRef.current.style.transform = "rotate(0deg)";
      }
      activeFaceRef.current = null;
      setActiveFace(null);
      setPointerTick(0);
      return;
    }

    if (stage.kind === "landed") {
      const finalAngle = targetRotationForFace(stage.face, stage.spins);
      if (discRef.current) {
        discRef.current.style.transform = `rotate(${finalAngle}deg)`;
      }
      activeFaceRef.current = stage.face;
      setActiveFace(stage.face);

      if (reportedRef.current) return;

      if (prefersReducedMotion()) {
        reportedRef.current = true;
        onLandedRef.current(stage.face, stage.tone);
        return;
      }

      const timer = window.setTimeout(() => {
        if (!reportedRef.current) {
          reportedRef.current = true;
          onLandedRef.current(stage.face, stage.tone);
        }
      }, landedRevealDelayMs);
      return () => window.clearTimeout(timer);
    }

    const targetAngle = targetRotationForFace(stage.face, stage.spins);

    if (prefersReducedMotion()) {
      if (discRef.current) {
        discRef.current.style.transform = `rotate(${targetAngle}deg)`;
      }
      activeFaceRef.current = stage.face;
      setActiveFace(stage.face);
      setStage({
        kind: "landed",
        face: stage.face,
        tone: stage.tone,
        spins: stage.spins,
      });
      return;
    }

    const startTime = performance.now();
    const duration = stage.spinMs;
    const startAngle = stage.startAngle;
    const initialFace = faceAtRotation(startAngle);
    activeFaceRef.current = initialFace;
    setActiveFace(initialFace);
    setPointerTick(0);

    let rafId: number | null = null;
    let cancelled = false;

    const step = (now: number) => {
      if (cancelled) return;
      const progress = Math.max(0, Math.min(1, (now - startTime) / duration));
      const angle = spinAngleAtProgress(startAngle, targetAngle, progress);
      if (discRef.current) {
        discRef.current.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      }
      const currentFace = faceAtRotation(angle);
      if (currentFace !== activeFaceRef.current) {
        activeFaceRef.current = currentFace;
        setActiveFace(currentFace);
        setPointerTick((count) => count + 1);
        v13Audio.playSe("rouletteTick");
      }
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        if (discRef.current) {
          discRef.current.style.transform = `rotate(${targetAngle}deg)`;
        }
        activeFaceRef.current = stage.face;
        setActiveFace(stage.face);
        setStage({
          kind: "landed",
          face: stage.face,
          tone: stage.tone,
          spins: stage.spins,
        });
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      cancelled = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [stage]);

  useEffect(() => {
    return () => {
      if (chargeFrameRef.current !== null) {
        cancelAnimationFrame(chargeFrameRef.current);
      }
    };
  }, []);

  function stopChargeLoop(resetDisc = false) {
    if (chargeFrameRef.current !== null) {
      cancelAnimationFrame(chargeFrameRef.current);
      chargeFrameRef.current = null;
    }
    chargeStartRef.current = null;
    tremblingRef.current = false;
    setCharging(false);
    setTrembling(false);
    if (chargeBarFillRef.current) {
      chargeBarFillRef.current.style.width = "0%";
    }
    if (wheelRef.current) {
      wheelRef.current.style.setProperty("--tremble", "0");
    }
    if (resetDisc && discRef.current) {
      discRef.current.style.transform = "rotate(0deg)";
    }
  }

  function beginCharge() {
    if (stage.kind !== "ready" || chargeStartRef.current !== null) return;
    chargeStartRef.current = performance.now();
    tremblingRef.current = false;
    setCharging(true);
    setTrembling(false);
    if (chargeBarFillRef.current) {
      chargeBarFillRef.current.style.width = "0%";
    }
    if (wheelRef.current) {
      wheelRef.current.style.setProperty("--tremble", "0");
    }

    const tick = () => {
      if (chargeStartRef.current === null) return;
      const elapsed = performance.now() - chargeStartRef.current;
      const bar = chargeBarProgress(elapsed);
      if (chargeBarFillRef.current) {
        chargeBarFillRef.current.style.width = `${(bar * 100).toFixed(2)}%`;
      }
      if (!prefersReducedMotion()) {
        if (discRef.current) {
          discRef.current.style.transform = `rotate(${chargeWindupAngle(elapsed).toFixed(3)}deg)`;
        }
        const nowTrembling = isChargeTrembling(elapsed);
        if (nowTrembling !== tremblingRef.current) {
          tremblingRef.current = nowTrembling;
          setTrembling(nowTrembling);
        }
        if (wheelRef.current) {
          wheelRef.current.style.setProperty(
            "--tremble",
            chargeTrembleIntensity(elapsed).toFixed(3),
          );
        }
      }
      if (elapsed < maxChargeMs) {
        chargeFrameRef.current = requestAnimationFrame(tick);
      } else {
        chargeFrameRef.current = null;
      }
    };

    chargeFrameRef.current = requestAnimationFrame(tick);
  }

  function spin(powerRatio: number, startAngle = 0) {
    if (stage.kind !== "ready") return;
    reportedRef.current = false;
    const clamped = Math.max(0, Math.min(1, powerRatio));
    const face = faces[Math.floor(Math.random() * faces.length)];
    const tone = wheel[face - 1];
    const spins = 3 + Math.round(clamped * 5);

    if (prefersReducedMotion()) {
      setStage({
        kind: "landed",
        face,
        tone,
        spins,
      });
      return;
    }

    const spinMs = Math.round(minSpinMs + clamped * (maxSpinMs - minSpinMs));
    setStage({
      kind: "spinning",
      face,
      tone,
      spinMs,
      spins,
      startAngle,
    });
  }

  function releaseCharge() {
    if (chargeStartRef.current === null) return;
    const elapsed = performance.now() - chargeStartRef.current;
    const power = chargePowerRatio(elapsed);
    const startAngle = prefersReducedMotion() ? 0 : chargeWindupAngle(elapsed);
    stopChargeLoop(false);
    spin(power, startAngle);
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (stage.kind !== "ready") return;
    pointerTriggeredRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    beginCharge();
  }

  function handlePointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    releaseCharge();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      if (stage.kind !== "ready") return;
      event.preventDefault();
      pointerTriggeredRef.current = true;
      beginCharge();
    }
  }

  function handleKeyUp(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      releaseCharge();
    }
  }

  function handleBlur() {
    if (chargeStartRef.current !== null) {
      pointerTriggeredRef.current = false;
      stopChargeLoop(true);
    }
  }

  function handleClickFallback() {
    if (pointerTriggeredRef.current) {
      pointerTriggeredRef.current = false;
      return;
    }
    spin(0.2, 0);
  }

  const cx = 160;
  const cy = 160;
  const radius = 154;
  const flickSlot =
    pointerTick === 0 ? undefined : pointerTick % 2 === 1 ? "a" : "b";

  const triggerText = landed
    ? `出目 ${landed.face}：${toneLabels[landed.tone].mark} ${toneLabels[landed.tone].label}`
    : spinning
      ? "回っています…"
      : charging
        ? "離して回す！"
        : buttonLabel;

  return (
    <main
      className="v13-stage-card v13-wheel-stage-card"
      data-tone={landed ? landed.tone : "normal"}
      aria-labelledby={titleId}
    >
      <div className="v13-card-head">
        <div className="v13-head-title-wrap">
          <span className="v13-eyebrow">{eyebrow}</span>
          <h2 id={titleId} className="v13-section-title v13-wheel-title">
            {landed ? (
              <>
                <span className="v13-landed-face">出目 {landed.face}</span>
                <span aria-hidden="true">
                  {toneLabels[landed.tone].mark}
                </span>{" "}
                {toneLabels[landed.tone].label}
              </>
            ) : (
              title
            )}
          </h2>
        </div>
        {badge && (
          <span className={`v13-head-badge ${landed ? "ready" : ""}`}>
            {badge}
          </span>
        )}
      </div>

      <div className="v13-card-body v13-wheel-card-body">
        {(subtitle || capNote) && (
          <div className="v13-wheel-info-bar">
            {subtitle && <p className="v13-wheel-subtitle">{subtitle}</p>}
            {capNote && (
              <div className="v13-cap-banner" role="note">
                {capNote}
              </div>
            )}
          </div>
        )}

        <div className="v13-wheel-stage">
          <div
            ref={wheelRef}
            className="v13-wheel"
            data-charging={charging ? "true" : undefined}
            data-charging-tremble={trembling ? "true" : undefined}
            data-spinning={spinning ? "true" : undefined}
            aria-hidden="true"
          >
            <div className="v13-wheel-pointer" data-flick={flickSlot} />
            <div ref={discRef} className="v13-wheel-disc">
              <svg
                className="v13-wheel-disc-svg"
                viewBox="0 0 320 320"
                shapeRendering="geometricPrecision"
              >
                {wheel.map((tone, index) => {
                  const startDeg = index * sectorDegrees - sectorDegrees / 2;
                  const endDeg = startDeg + sectorDegrees;
                  const start = polarPoint(cx, cy, radius, startDeg);
                  const end = polarPoint(cx, cy, radius, endDeg);
                  return (
                    <path
                      key={`sector-${index + 1}`}
                      className="v13-wheel-sector"
                      data-tone={tone}
                      d={`M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y} Z`}
                      fill={`var(--roulette-${tone})`}
                    />
                  );
                })}
                {faces.map((number) => {
                  const boundaryDeg =
                    (number - 1) * sectorDegrees - sectorDegrees / 2;
                  const edge = polarPoint(cx, cy, radius, boundaryDeg);
                  return (
                    <line
                      key={`divider-${number}`}
                      x1={cx}
                      y1={cy}
                      x2={edge.x}
                      y2={edge.y}
                      stroke="var(--paper, #fffdf7)"
                      strokeWidth={2.4}
                    />
                  );
                })}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="#354f40"
                  strokeWidth={5}
                />
                {faces.map((number) => {
                  const centerDeg = (number - 1) * sectorDegrees;
                  const tone = wheel[number - 1];
                  return (
                    <g
                      key={`mark-${number}`}
                      transform={`rotate(${centerDeg} ${cx} ${cy})`}
                    >
                      <text
                        className="v13-wheel-mark-num"
                        x={cx}
                        y={46}
                        textAnchor="middle"
                        dominantBaseline="central"
                      >
                        {number}
                      </text>
                      <text
                        className="v13-wheel-mark-symbol"
                        x={cx}
                        y={82}
                        textAnchor="middle"
                        dominantBaseline="central"
                      >
                        {toneLabels[tone].mark}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="v13-wheel-hub">
              <span className="v13-wheel-hub-cap" />
            </div>
          </div>

          <div className="v13-wheel-track-panel">
            <ul className="v13-wheel-legend" aria-label="ルーレットの内訳">
              {toneOrder.map((tone) => {
                const count = wheel.filter((sector) => sector === tone).length;
                return (
                  <li key={tone} data-tone={tone}>
                    <span aria-hidden="true">{toneLabels[tone].mark}</span>
                    <strong>{count}枠</strong>
                  </li>
                );
              })}
            </ul>
            <ol
              className="v13-wheel-track-list"
              aria-label="10から1の出目対応表"
            >
              {[...faces].reverse().map((number) => {
                const tone = wheel[number - 1];
                const isCurrent = spinning && activeFace === number;
                const isSelected = landed?.face === number;
                return (
                  <li
                    key={number}
                    className="v13-wheel-track-item"
                    data-face={number}
                    data-tone={tone}
                    data-current={isCurrent ? "true" : undefined}
                    data-selected={isSelected ? "true" : undefined}
                  >
                    <span className="v13-wheel-track-num">{number}</span>
                    <span className="v13-wheel-track-mark" aria-hidden="true">
                      {toneLabels[tone].mark}
                    </span>
                    <span className="v13-wheel-track-label">
                      {toneLabels[tone].label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div
          className="v13-charge-meter-wrap"
          data-inactive={stage.kind !== "ready" ? "true" : undefined}
          aria-hidden="true"
        >
          <div className="v13-charge-meter">
            <div
              ref={chargeBarFillRef}
              className="v13-charge-meter-fill"
              style={{ width: "0%" }}
            />
          </div>
        </div>
      </div>

      <div className="v13-card-footer">
        <div className="v13-footer-left">
          <button
            type="button"
            className="v13-primary-btn v13-spin-btn"
            data-charging={charging ? "true" : undefined}
            data-landed={landed ? "true" : undefined}
            disabled={stage.kind !== "ready"}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onBlur={handleBlur}
            onClick={handleClickFallback}
          >
            {triggerText}
          </button>
          <span className="v13-footer-hint">
            {charging
              ? "パワーを溜めています…離すと回転！"
              : spinning
                ? "出目を抽選中…"
                : landed
                  ? "結果を反映しています…"
                  : "長押しして離すと勢いよく回ります"}
          </span>
        </div>
        <span className="v13-footer-meta">1〜10 連動ルーレット</span>
      </div>

      <p className="v13-sr-only" aria-live="polite">
        {landed ? `出目${landed.face}、${toneLabels[landed.tone].label}` : ""}
      </p>
    </main>
  );
}
