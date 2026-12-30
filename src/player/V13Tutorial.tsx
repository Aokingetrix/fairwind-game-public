import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { findGlossaryEntry } from "./rouletteGlossary";
import "./v13Tutorial.css";

const seenKey = "fairwind-playtest:v13-tutorial-seen:v1";

const milestones = [
  { week: "第1週", label: "5月①", tone: "start" },
  { week: "第4週", label: "中間テスト", tone: "exam" },
  { week: "第11週", label: "期末テスト", tone: "exam" },
  { week: "第13週", label: "企画本番・夏合宿", tone: "live" },
  {
    week: "ゴール",
    label: (
      <>
        振り返り＆称号
        <br />
        で終了！
      </>
    ),
    tone: "goal",
  },
];

function TimelinePreview() {
  return (
    <div className="v13-tutorial-preview">
      <ol
        className="v13-tutorial-timeline"
        role="list"
        aria-label="13週間の流れ"
      >
        {milestones.map(({ week, label, tone }) => (
          <li key={week} data-tone={tone}>
            <span className="v13-tutorial-week">{week}</span>
            <strong>{label}</strong>
          </li>
        ))}
      </ol>
      <p className="v13-tutorial-goal">
        <span aria-hidden="true">✓</span>{" "}
        第13週の振り返り＆称号まで進むと1周クリア
      </p>
    </div>
  );
}

const prepSteps = [
  { label: "対象校分析", description: "完了", badges: ["done"] },
  { label: "Zoom連絡", description: "完了", badges: ["done"] },
  { label: "事前アンケート", description: "未実施", badges: ["missed"] },
  { label: "コンセプト", description: "仮進行", badges: ["partial"] },
  {
    label: "制作",
    description: "1本目完了、2本目進行中",
    badges: ["done", "current"],
  },
  { label: "練習会", description: "未着手", badges: ["pending"] },
  { label: "読み合わせ", description: "未着手", badges: ["pending"] },
] as const;

const badgeMarks = {
  done: "✓",
  missed: "未",
  partial: "仮",
  current: <span className="v13-prep-dot" />,
  pending: null,
};

function PrepPreview() {
  return (
    <div className="v13-tutorial-preview">
      <div className="v13-prep-flow">
        <span className="v13-prep-heading" aria-hidden="true">
          企画の流れ
        </span>
        <ol
          className="v13-prep-track"
          role="list"
          aria-label="企画の流れ（7工程）"
        >
          {prepSteps.map(({ label, description, badges }, index) => (
            <li
              key={label}
              className="v13-prep-step"
              data-production={badges.length === 2 || undefined}
              data-line-left={
                index === 0 ? undefined : index <= 4 ? "solid" : "muted"
              }
              data-line-right={
                index === prepSteps.length - 1
                  ? undefined
                  : index < 4
                    ? "solid"
                    : "muted"
              }
            >
              <span
                className={
                  badges.length === 2
                    ? "v13-prep-dual-badges"
                    : "v13-prep-single-badge"
                }
                aria-hidden="true"
              >
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="v13-prep-badge"
                    data-state={badge}
                  >
                    {badgeMarks[badge]}
                  </span>
                ))}
              </span>
              <span className="v13-prep-label">{label}</span>
              <span className="v13-sr-only">・{description}</span>
            </li>
          ))}
        </ol>
      </div>
      <dl className="v13-tutorial-legend">
        <div data-tone="done">
          <dt>✓ 完了</dt>
          <dd>
            その時期の
            <span className="v13-tutorial-legend-effect">
              「企画作成」で前進
            </span>
          </dd>
        </div>
        <div data-tone="partial">
          <dt>仮（橙）</dt>
          <dd>未決なら統括が仮案で代行。本番に影響</dd>
        </div>
        <div data-tone="production">
          <dt>制作は丸が2つ</dt>
          <dd>6〜7月に2回進めて、コンテンツを2本制作</dd>
        </div>
      </dl>
    </div>
  );
}

const actions = [
  {
    id: "preparation",
    label: "企画作成",
    effect: "7工程が進む",
    note: "体力を使う",
  },
  {
    id: "meeting",
    label: "班・交流",
    effect: "班員の仲 ↑",
    note: "本番の連携に効く",
  },
  {
    id: "study",
    label: "勉強",
    effect: "勉強 ↑",
    note: "中間・期末に効く",
  },
  {
    id: "life",
    label: "趣味・大学生活",
    effect: "体調が大きく回復！",
    note: "意外な展開も",
  },
];

function ActionsPreview() {
  return (
    <div className="v13-tutorial-actions">
      <section className="v13-tutorial-preview">
        <h3>毎週4つから2つ選ぶ</h3>
        <ul className="v13-choose-grid" role="list">
          {actions.map(({ id, label, effect, note }) => (
            <li className="v13-plan-card" data-action={id} key={id}>
              <span className="v13-plan-cat">{label}</span>
              <div>
                <strong>{effect}</strong>
                <span className="v13-tutorial-action-note">{note}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="v13-tutorial-preview">
        <h3>3つのステータス</h3>
        <div className="v13-metrics-grid">
          {[
            ["勉強", "C"],
            ["班員の仲", "B"],
          ].map(([label, rank]) => (
            <div className="v13-metric-card" key={label}>
              <div className="v13-metric-head">
                <span className="v13-metric-label">{label}</span>
                <span className="v13-rank-badge" data-rank={rank}>
                  {rank}
                </span>
              </div>
              <div className="v13-metric-bar" aria-hidden="true">
                <div
                  className="v13-metric-bar-fill v13-rank-fill"
                  data-rank={rank}
                />
              </div>
            </div>
          ))}
          <div
            className="v13-metric-card"
            data-metric="condition"
            data-warning="true"
          >
            <div className="v13-metric-head">
              <span className="v13-metric-label">
                体調 <span className="v13-metric-value">18</span>
              </span>
              <span className="v13-cond-warn">⚠ そろそろ危ないかも</span>
            </div>
            <div className="v13-metric-bar" aria-hidden="true">
              <div className="v13-metric-bar-fill cond" />
            </div>
          </div>
        </div>
        <p className="v13-tutorial-cold">
          体調20以下で無理をすると、翌週「夏風邪」で1週間お休み！
        </p>
      </section>
    </div>
  );
}

const glossaryExamples = {
  mtg:
    findGlossaryEntry("mtg")?.description ??
    "「ミーティング」の略。班のメンバーが集まり、企画の方針決めや進捗確認を行う作業会です。",
  敲き:
    findGlossaryEntry("敲き")?.description ??
    "スライドやワークシートの案を班員や先輩に見せて、意見をもらいながら磨き上げる作業です。",
};

type DemoTerm = keyof typeof glossaryExamples;

function GlossaryPreview() {
  const id = useId();
  const [term, setTerm] = useState<DemoTerm | null>("敲き");

  function termButton(label: DemoTerm) {
    return (
      <button
        type="button"
        className="glossary-term"
        data-category="fairwind"
        aria-expanded={term === label}
        aria-controls={id}
        onClick={() => setTerm(term === label ? null : label)}
      >
        {label}
      </button>
    );
  }

  return (
    <div className="v13-tutorial-outcomes">
      <div className="v13-tutorial-preview v13-tutorial-glossary">
        <p className="v13-tutorial-quote v13-stage-card">
          <span>
            「今週の {termButton("mtg")} のあと、{termButton("敲き")}{" "}
            でスライドを仕上げた！」
          </span>
        </p>
        <div className="v13-tutorial-glossary-demo">
          <aside
            id={id}
            className="v13-glossary-popover"
            data-category="fairwind"
            data-term={term ?? undefined}
            aria-label={term ? `用語解説：${term}` : undefined}
            aria-live="polite"
          >
            {term && (
              <>
                <div className="glossary-card-head">
                  <span className="glossary-card-badge">FairWind用語</span>
                  <strong className="glossary-card-term">{term}</strong>
                </div>
                <p className="glossary-card-body">{glossaryExamples[term]}</p>
              </>
            )}
          </aside>
          <span className="v13-tutorial-click-hint">点線をクリック</span>
        </div>
      </div>
      <dl className="v13-tutorial-comparison">
        <div>
          <dt>中間・期末テスト</dt>
          <dd>勉強の成果でルーレット勝負</dd>
        </div>
        <div>
          <dt>企画本番（第13週）</dt>
          <dd>ルーレットなし！ 準備と選択がそのまま結果に</dd>
        </div>
      </dl>
    </div>
  );
}

const steps = [
  {
    label: "ゴールと13週間の流れ",
    tab: "13週間",
    title: "5月〜8月の13週間で、企画本番を目指す！",
    text: "5月から8月まで、班長として毎週2つの予定を選びます。中間・期末テストを越えて、第13週の「企画本番・夏合宿・振り返り」まで終えるとゲーム終了です。",
    Preview: TimelinePreview,
  },
  {
    label: "「企画の流れ」7工程の見方",
    tab: "企画の流れ",
    title: "上の「企画の流れ」バーで7つの準備を確認",
    text: "時期ごとに7工程を順に進めます。飛ばしても先に進めますが、本番でトラブルの種になります。",
    Preview: PrepPreview,
  },
  {
    label: "4つの予定と、体調・風邪ルール",
    tab: "4つの予定",
    title: "4つの予定の効き目と「体調20以下」に注意",
    text: "企画ばかり選ぶと体調が落ちて風邪で1週スキップになります。趣味や班・交流でこまめに回復しましょう。第4・11週の試験休みは班・交流もお休みです。",
    Preview: ActionsPreview,
  },
  {
    label: "試験・本番と、FairWind用語の読み方",
    tab: "試験・本番",
    title: "積み重ねが本番に表れる！点線の用語はクリック",
    text: "本文中の点線がついたFairWind用語・東大用語はクリックで解説を読めます。この説明は右上の「？ 遊び方」からいつでも見返せます。",
    Preview: GlossaryPreview,
  },
];

interface V13TutorialProps {
  open?: boolean;
  onClose: () => void;
}

export function V13Tutorial({ open = false, onClose }: V13TutorialProps) {
  const [firstRunOpen, setFirstRunOpen] = useState(false);
  const [step, setStep] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const visible = open || firstRunOpen;

  useEffect(() => {
    try {
      setFirstRunOpen(window.localStorage.getItem(seenKey) !== "1");
    } catch {
      setFirstRunOpen(true);
    }
  }, []);

  useLayoutEffect(() => {
    if (!visible) return;
    const dialog = dialogRef.current;
    if (!dialog?.showModal) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
      setStep(0);
    };
  }, [visible]);

  useLayoutEffect(() => {
    if (!visible || !dialogRef.current?.open) return;
    dialogRef.current.scrollTop = 0;
    titleRef.current?.focus({ preventScroll: true });
  }, [visible, step]);

  function dismiss() {
    try {
      window.localStorage.setItem(seenKey, "1");
    } catch {
      // The tutorial can still be dismissed for this visit.
    }
    setFirstRunOpen(false);
    onClose();
  }

  function moveStep(direction: -1 | 1) {
    setStep((current) =>
      Math.min(steps.length - 1, Math.max(0, current + direction)),
    );
  }

  const lastStep = step === steps.length - 1;
  const { title, text, Preview } = steps[step];
  return (
    <dialog
      ref={dialogRef}
      className="v13-tutorial"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
          return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          moveStep(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <header className="v13-tutorial-header">
        <div className="v13-tutorial-heading">
          遊び方{" "}
          <span>
            {step + 1} / {steps.length}
          </span>
        </div>
        <button type="button" className="v13-secondary-btn" onClick={dismiss}>
          閉じる
        </button>
      </header>
      <nav className="v13-tutorial-steps" aria-label="チュートリアルのステップ">
        {steps.map(({ label, tab }, index) => (
          <button
            key={label}
            type="button"
            aria-label={`ステップ ${index + 1}：${label}`}
            aria-current={step === index ? "step" : undefined}
            onClick={() => setStep(index)}
          >
            <span className="v13-tutorial-step-number">{index + 1}</span>
            <span className="v13-tutorial-step-tab">{tab}</span>
          </button>
        ))}
      </nav>
      <h2 id={`${id}-title`} ref={titleRef} tabIndex={-1}>
        {title}
      </h2>
      <Preview />
      <p id={`${id}-body`} className="v13-tutorial-copy">
        {text}
      </p>
      <footer className="v13-tutorial-footer">
        <button
          type="button"
          className="v13-secondary-btn"
          disabled={step === 0}
          onClick={() => moveStep(-1)}
        >
          戻る
        </button>
        <button
          type="button"
          className="v13-primary-btn"
          onClick={lastStep ? dismiss : () => moveStep(1)}
        >
          {lastStep ? "ゲームを始める" : "次へ"}
        </button>
      </footer>
    </dialog>
  );
}
