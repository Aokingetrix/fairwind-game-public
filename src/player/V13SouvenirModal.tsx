import { useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  buildSouvenirCardSVG,
  downloadSouvenirSVG,
  type V13SouvenirData,
} from "../results/v13Souvenir";
import "./v13Souvenir.css";

export interface V13SouvenirModalProps {
  data: V13SouvenirData;
  onClose: () => void;
}

export function V13SouvenirModal({ data, onClose }: V13SouvenirModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  return createPortal(
    <>
      <dialog
        ref={dialogRef}
        className="v13-souvenir-dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <div className="v13-souvenir-dialog-heading">
          <h2 id={titleId}>13週間の結果を持ち帰る</h2>
          <button type="button" autoFocus onClick={onClose}>
            閉じる
          </button>
        </div>
        <div className="v13-souvenir-actions">
          <button type="button" onClick={() => downloadSouvenirSVG(data)}>
            🖼 記念カード(SVG)を保存
          </button>
          <button type="button" onClick={() => window.print()}>
            🖨 PDFで保存 / 印刷
          </button>
        </div>
      </dialog>
      <div className="v13-souvenir-card-print">
        <img
          alt={`${data.teamName}の記念カード`}
          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(buildSouvenirCardSVG(data))}`}
        />
      </div>
    </>,
    document.body,
  );
}
