import { useEffect, useRef, useState } from "react";
import {
  formatSavedAtJa,
  loadV13Save,
  restoreV13Save,
} from "../storage/v13Save";
import {
  CloudError,
  deleteCloudData,
  enableCloud,
  readBackup,
  submitFeedback,
  uploadBackup,
} from "./cloudClient";
import {
  type CloudMode,
  preference,
  setPreference,
  watchPreference,
} from "./cloudPreference";

if (import.meta.env.MODE === "cloud") void import("./cloud.css");

interface Props {
  checkpoint?: string;
  resumed: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CloudPanel({ checkpoint, resumed, onOpenChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState(preference);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [text, setText] = useState("");
  const enabled = mode === "active" || mode === "empty" || mode === "review";
  const [pending, setPending] = useState(false);

  function remember(next: CloudMode) {
    setMode(setPreference(next));
  }

  useEffect(
    () =>
      watchPreference((next) => {
        setMode(next);
        setMessage("");
        if (next === "deleting" || next === "off") setText("");
      }),
    [],
  );

  async function run(action: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      await action();
    } catch (error) {
      const status = error instanceof CloudError ? error.status : 0;
      if (preference() === "deleting") {
        if (status === 401) {
          remember("off");
          setMessage(
            "Cookieが無効で削除を確認できません。送信は停止しました。",
          );
        } else
          setMessage(
            "送信は停止しました。通信を確認し、削除をやり直してください。",
          );
      } else if (status === 401) {
        remember("off");
        setMessage("Cookieが無効です。送信を停止しました。");
      } else if (status === 409 && preference() !== "off") {
        remember("review");
        setMessage(
          "クラウドに新しい記録があります。復元または上書きを選んでください。",
        );
      } else if (status === 429) {
        setMessage("送信上限に達しました。時間をおいてお試しください。");
      } else {
        setMessage(
          "通信に失敗しました。このまま遊べます。接続を確認して再試行してください。",
        );
      }
    } finally {
      setBusy(false);
    }
  }

  async function backup(replace = false) {
    const saved = loadV13Save();
    if (!saved) {
      setMessage("保存できる進行がありません。");
      return;
    }
    const pref = preference();
    if (
      pref !== "active" &&
      pref !== "empty" &&
      !(replace && pref === "review")
    )
      return;
    const save = replace
      ? { ...saved, savedAt: new Date().toISOString() }
      : saved;
    if (save.variant !== "climax") {
      setMessage("このセーブ形式は端末でのみ利用できます。");
      return;
    }
    await uploadBackup(save);
    if (preference() !== pref) return;
    remember("active");
    setMessage(`第${save.game.week}週の進行をクラウドに保存しました。`);
  }

  // Parent persists every game state in a layout effect. Only upload at
  // weekly checkpoints, coalescing transitions while a request is in flight.
  useEffect(() => {
    if (checkpoint) {
      if (!resumed) setPending(true);
    } else if (preference() === "active" && !loadV13Save()) remember("review");
    // Resuming counts only when entering a checkpoint, never on the next click.
  }, [checkpoint]);

  useEffect(() => {
    if (!pending || busy) return;
    setPending(false);
    if (mode === "active" || mode === "empty") void run(() => backup());
  }, [pending, busy, mode]);

  async function enable() {
    const existing = await enableCloud();
    if (preference() !== "off") return;
    remember(existing ? "review" : "empty");
    if (preference() === "off") {
      setMode("off");
      setMessage("ブラウザーの保存設定を確認してください。送信は無効です。");
    } else if (existing) {
      setMessage(
        `第${existing.game.week}週の記録があります。復元または上書きを選んでください。`,
      );
    } else if (loadV13Save()) await backup();
  }

  async function restore() {
    if (preference() !== mode) return;
    const save = await readBackup();
    if (preference() !== mode) return;
    if (!save) {
      setMessage("クラウドに保存した進行はありません。");
      return;
    }
    if (
      !window.confirm(
        `第${save.game.week}週（${formatSavedAtJa(save.savedAt)}）を復元しますか？ このブラウザーの進行を置き換え、開始画面に戻ります。`,
      )
    )
      return;
    if (!restoreV13Save(save)) {
      setMessage(
        "端末に保存できません。ブラウザーの保存設定を確認してください。",
      );
      return;
    }
    remember("active");
    window.location.reload();
  }

  async function remove() {
    setText("");
    remember("deleting");
    await deleteCloudData();
    remember("off");
    setMessage("クラウドの記録と感想を削除しました。端末の進行は残ります。");
  }

  async function feedback() {
    if (!enabled || preference() !== mode) return;
    await submitFeedback(text);
    setText("");
    setMessage("感想を送りました。ありがとうございます！");
  }

  return (
    <>
      <button
        type="button"
        className="v13-strip-pill"
        aria-haspopup="dialog"
        onClick={() => {
          onOpenChange(true);
          dialog.current?.showModal();
          if (dialog.current) dialog.current.scrollTop = 0;
        }}
      >
        保存・感想
      </button>
      <dialog
        ref={dialog}
        className="cloud-panel"
        aria-labelledby="cloud-title"
        onClose={() => onOpenChange(false)}
      >
        <div className="cloud-heading">
          <h2 id="cloud-title">クラウド保存と感想</h2>
          <button type="button" onClick={() => dialog.current?.close()}>
            閉じる
          </button>
        </div>
        {mode === "off" ? (
          <>
            <p>
              同じブラウザーのCookieで復元できます。Cookieを消すと復元できません。共有端末では他の人も復元できます。
            </p>
            <p>
              有効にすると、班名・学校・これまでの選択を含む進行を送信し、各週の行動と結果をゲーム改善のために分析します。班名にはニックネームを使ってください。
            </p>
            <p>
              有効にしたとき・各週の開始時・完走時に保存します。分析ログは直近130週分、任意の感想は20件まで保持します。90日間利用がなければ削除します。いつでも送信を停止し、削除できます。
            </p>
          </>
        ) : enabled ? (
          <p>
            同じブラウザーのCookieで復元できます。各週の開始時と完走時に保存し、行動と結果を分析します。90日間利用がなければ削除します。
          </p>
        ) : (
          <p>
            送信は停止中です。クラウドのデータを削除するには通信が必要です。
          </p>
        )}
        <p role="status">{busy ? "通信中…" : message}</p>
        {mode === "off" ? (
          <>
            <strong>送信しなくても最後まで遊べます。</strong>
            <div className="cloud-actions">
              <button
                disabled={busy}
                type="button"
                onClick={() => dialog.current?.close()}
              >
                送信せずに遊ぶ
              </button>
              <button
                disabled={busy}
                type="button"
                onClick={() => void run(enable)}
              >
                同意して有効にする
              </button>
            </div>
          </>
        ) : mode === "deleting" ? (
          <button
            disabled={busy}
            type="button"
            onClick={() => void run(remove)}
          >
            削除を再試行
          </button>
        ) : null}
        {enabled && (
          <>
            <strong>
              {mode === "review"
                ? "自動送信は一時停止中です。復元または上書きを選べます。"
                : "クラウド保存は有効です。"}
            </strong>
            <div className="cloud-actions">
              <button
                disabled={busy}
                type="button"
                onClick={() => {
                  const replace = mode === "review";
                  if (
                    !replace ||
                    window.confirm(
                      "クラウドの記録を端末の進行で上書きしますか？",
                    )
                  )
                    void run(() => backup(replace));
                }}
              >
                今すぐ保存
              </button>
              <button
                disabled={busy}
                type="button"
                onClick={() => void run(restore)}
              >
                クラウドから復元
              </button>
            </div>
            <label htmlFor="solo-feedback">感想（任意）</label>
            <textarea
              id="solo-feedback"
              value={text}
              maxLength={500}
              rows={3}
              disabled={busy}
              onChange={(e) => setText(e.target.value)}
              placeholder="個人情報は書かないでください"
            />
            <div className="cloud-actions">
              <small>{text.length} / 500文字・1日5件まで</small>
              <button
                disabled={busy || !text.trim()}
                type="button"
                onClick={() => void run(feedback)}
              >
                感想を送る
              </button>
            </div>
            <button
              className="cloud-delete"
              disabled={busy}
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    "送信を停止し、クラウドの進行・分析ログ・感想を削除しますか？ 端末の進行は残ります。",
                  )
                )
                  void run(remove);
              }}
            >
              送信を停止して削除
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
