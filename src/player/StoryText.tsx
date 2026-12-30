import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  glossaryCategoryLabels,
  segmentGlossaryText,
  type GlossaryEntry,
} from "./rouletteGlossary";
import { prefersReducedMotion } from "./playerInteractions";

const TRAIL_PUNCT = /^[、。！？）」』】・…]$/;
const LEAD_PUNCT = /^[（「『【]$/;

export type TextRevealMode = "flow" | "block";

interface CharGroup {
  chars: Array<{ ch: string; idx: number }>;
}

function groupKinsokuChars(fullText: string): {
  groups: CharGroup[];
  flatChars: string[];
} {
  const flatChars = Array.from(fullText);
  const groups: CharGroup[] = [];
  let i = 0;
  while (i < flatChars.length) {
    const chunk: Array<{ ch: string; idx: number }> = [
      { ch: flatChars[i], idx: i },
    ];
    while (
      LEAD_PUNCT.test(chunk[chunk.length - 1].ch) &&
      i + 1 < flatChars.length
    ) {
      i += 1;
      chunk.push({ ch: flatChars[i], idx: i });
    }
    while (i + 1 < flatChars.length && TRAIL_PUNCT.test(flatChars[i + 1])) {
      i += 1;
      chunk.push({ ch: flatChars[i], idx: i });
    }
    groups.push({ chars: chunk });
    i += 1;
  }
  return { groups, flatChars };
}

export function AnnotatedText({
  text,
  selectedTerm,
  onSelectTerm,
}: {
  text: string;
  selectedTerm: HTMLButtonElement | null;
  onSelectTerm: (entry: GlossaryEntry, anchor: HTMLButtonElement) => void;
}) {
  const segments = segmentGlossaryText(text);
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.kind === "text") {
          return <span key={index}>{segment.text}</span>;
        }
        return (
          <button
            key={`${segment.entry.term}-${index}`}
            type="button"
            className="glossary-term"
            data-term={segment.entry.term}
            data-category={segment.entry.category}
            ref={(button) => {
              button?.setAttribute(
                "aria-expanded",
                String(button === selectedTerm),
              );
            }}
            onClick={(event) => {
              event.stopPropagation();
              onSelectTerm(segment.entry, event.currentTarget);
            }}
          >
            {segment.text}
          </button>
        );
      })}
    </>
  );
}

export interface FlowingTextProps {
  text: string;
  resetKey: string;
  mode: TextRevealMode;
  instant?: boolean;
  paused?: boolean;
  charSpeedMs?: number;
  showWaitBar?: boolean;
  blockDelayMs?: number;
  selectedTerm: HTMLButtonElement | null;
  onSelectTerm: (entry: GlossaryEntry, anchor: HTMLButtonElement) => void;
  onComplete: () => void;
}

export function FlowingText({
  text,
  resetKey,
  mode,
  instant = false,
  paused = false,
  charSpeedMs = 35,
  showWaitBar = false,
  blockDelayMs,
  selectedTerm,
  onSelectTerm,
  onComplete,
}: FlowingTextProps) {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const { groups, flatChars } = useMemo(() => groupKinsokuChars(text), [text]);
  const [revealedCount, setRevealedCount] = useState<number>(() =>
    !paused && (instant || prefersReducedMotion() || mode === "block")
      ? flatChars.length
      : 0,
  );
  const [completed, setCompleted] = useState<boolean>(
    () => !paused && (instant || prefersReducedMotion()),
  );
  const [waitPct, setWaitPct] = useState<number>(0);
  const [waitActive, setWaitActive] = useState<boolean>(false);

  useEffect(() => {
    if (paused) {
      setRevealedCount(0);
      setCompleted(false);
      setWaitActive(false);
      setWaitPct(0);
      return;
    }

    let cancelled = false;
    let timerId: number | null = null;
    let rafId: number | null = null;

    if (!text || instant || prefersReducedMotion()) {
      setRevealedCount(flatChars.length);
      setCompleted(true);
      setWaitActive(false);
      setWaitPct(0);
      timerId = window.setTimeout(() => {
        if (!cancelled) onCompleteRef.current();
      }, 0);
      return () => {
        cancelled = true;
        if (timerId !== null) window.clearTimeout(timerId);
      };
    }

    if (mode === "block") {
      setRevealedCount(flatChars.length);
      setCompleted(false);
      const waitMs =
        blockDelayMs ?? Math.max(2400, Math.min(7000, flatChars.length * 55));

      if (showWaitBar) {
        setWaitActive(true);
        setWaitPct(0);
        const start = performance.now();
        const tick = (now: number) => {
          if (cancelled) return;
          const pct = Math.min(1, (now - start) / waitMs);
          setWaitPct(pct * 100);
          if (pct < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setWaitActive(false);
            setCompleted(true);
            onCompleteRef.current();
          }
        };
        rafId = window.requestAnimationFrame(tick);
      } else {
        setWaitActive(false);
        timerId = window.setTimeout(() => {
          if (cancelled) return;
          setCompleted(true);
          onCompleteRef.current();
        }, waitMs);
      }

      return () => {
        cancelled = true;
        if (timerId !== null) window.clearTimeout(timerId);
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    // Mode D: Mahoutsukai no Yoru style smooth character flow (NO cursor, NO skip)
    setRevealedCount(0);
    setCompleted(false);
    setWaitActive(false);
    setWaitPct(0);

    let idx = 0;
    const step = () => {
      if (cancelled) return;
      if (idx >= flatChars.length) {
        timerId = window.setTimeout(() => {
          if (cancelled) return;
          setCompleted(true);
          onCompleteRef.current();
        }, 180);
        return;
      }
      const ch = flatChars[idx];
      idx += 1;
      setRevealedCount(idx);
      const pause = /[。！？]/.test(ch) ? 180 : /[、]/.test(ch) ? 90 : 0;
      timerId = window.setTimeout(step, charSpeedMs + pause);
    };

    timerId = window.setTimeout(step, 45);
    return () => {
      cancelled = true;
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [
    text,
    resetKey,
    mode,
    instant,
    paused,
    charSpeedMs,
    showWaitBar,
    blockDelayMs,
    flatChars,
  ]);

  const visibleCount = paused ? 0 : revealedCount;
  const showAnnotated = !paused && (instant || completed || mode === "block");

  return (
    <>
      <p className="v13-flow-text">
        {showAnnotated ? (
          <AnnotatedText
            text={text}
            selectedTerm={selectedTerm}
            onSelectTerm={onSelectTerm}
          />
        ) : paused ? null : (
          groups.map((group) => {
            const { ch, idx } = group.chars[0];
            if (group.chars.length > 1) {
              return (
                <span key={idx} className="v13-flow-pair">
                  {group.chars.map(({ ch, idx }) => (
                    <span
                      key={idx}
                      className={
                        (ch === " " || ch === "　"
                          ? "v13-flow-ch space"
                          : "v13-flow-ch") +
                        (idx < visibleCount ? " shown" : "")
                      }
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              );
            }
            return (
              <span
                key={idx}
                className={
                  (ch === " " || ch === "　"
                    ? "v13-flow-ch space"
                    : "v13-flow-ch") + (idx < visibleCount ? " shown" : "")
                }
              >
                {ch}
              </span>
            );
          })
        )}
      </p>
      {showWaitBar && (
        <div
          className={`v13-wait-bar-track ${waitActive ? "active" : ""}`}
          aria-hidden="true"
        >
          <div
            className="v13-wait-bar-fill"
            style={{ width: `${waitPct.toFixed(1)}%` }}
          />
        </div>
      )}
    </>
  );
}

export function GlossaryPopover({
  entry,
  anchor,
  onClose,
}: {
  entry: GlossaryEntry;
  anchor: HTMLButtonElement;
  onClose: () => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    function position() {
      if (!card) return;
      const margin = 8;
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = document.documentElement.clientHeight;
      const rect = anchor.getBoundingClientRect();
      const { width, height } = card.getBoundingClientRect();
      const below = rect.bottom + margin;
      const above = rect.top - height - margin;
      const top =
        below + height <= viewportHeight - margin ||
        below < viewportHeight - rect.top
          ? below
          : above;
      card.style.left = `${Math.max(margin, Math.min(rect.left, viewportWidth - width - margin))}px`;
      card.style.top = `${Math.max(margin, Math.min(top, viewportHeight - height - margin))}px`;
    }

    function dismissOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !card?.contains(event.target) &&
        !anchor.contains(event.target)
      ) {
        onClose();
      }
    }

    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
      anchor.focus({ preventScroll: true });
    }

    position();
    closeRef.current?.focus({ preventScroll: true });
    const resizeObserver = new ResizeObserver(position);
    resizeObserver.observe(card);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [anchor, onClose]);

  return (
    <aside
      ref={cardRef}
      className="glossary-card v13-glossary-popover"
      data-category={entry.category}
      aria-label={`用語解説：${entry.term}`}
    >
      <div className="glossary-card-head">
        <span className="glossary-card-badge">
          {glossaryCategoryLabels[entry.category]}
        </span>
        <strong className="glossary-card-term">{entry.term}</strong>
        <button
          ref={closeRef}
          type="button"
          className="glossary-card-close"
          onClick={() => {
            onClose();
            anchor.focus({ preventScroll: true });
          }}
        >
          ✕ 閉じる
        </button>
      </div>
      <p className="glossary-card-body">{entry.description}</p>
    </aside>
  );
}
