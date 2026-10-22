"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "./icons";

/* Accessible dialog for the dashboard: dimmed backdrop, ESC to close (unless
 * `busy`), click-outside to close, Tab focus loop, body scroll lock and focus
 * restored to the opener on close. Deliberately portal-free — the dashboard
 * shell has no stacking-context traps. */
export default function Modal({ open, title, onClose, children, footer, busy = false }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const opener = document.activeElement;
    const panel = panelRef.current;
    const focusFirst = () => {
      const target = panel?.querySelector(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      (target || panel)?.focus();
    };
    focusFirst();

    const onKeyDown = (event) => {
      if (event.key === "Escape" && !busy) {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const nodes = panel.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [open, busy, onClose]);

  if (!open) return null;

  return (
    <div
      className="pg-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div
        className="pg-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="pg-modal-head">
          <h2 className="pg-modal-title">{title}</h2>
          <button
            type="button"
            className="pg-modal-close"
            onClick={onClose}
            disabled={busy}
            aria-label="Close dialog"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
        <div className="pg-modal-body">{children}</div>
        {footer ? <div className="pg-modal-actions">{footer}</div> : null}
      </div>
    </div>
  );
}
