"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { dashboardFetch, formatDateTime, notify } from "../../../../lib/client-api";

/* One ticket and its whole thread. The customer sees their own messages on
 * the left of the thread and the support team's on the right, so it reads like
 * a conversation rather than a log. */
export default function TicketPage({ params }) {
  // Next hands the route params over as a promise.
  const { id } = use(params);

  const [state, setState] = useState({ loading: true, error: null, ticket: null });
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    dashboardFetch(`/api/tickets/${encodeURIComponent(id)}/`)
      .then((payload) => {
        if (cancelled) return;
        setState({ loading: false, error: null, ticket: payload?.data ?? null });
      })
      .catch((err) => {
        if (cancelled || err?.status === 401) return;
        setState({ loading: false, error: err.message, ticket: null });
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(load, [load]);

  const send = async (event) => {
    event.preventDefault();
    if (sending || !message.trim()) return;

    setSending(true);
    setError(null);

    try {
      await dashboardFetch(`/api/tickets/${encodeURIComponent(id)}/messages/`, {
        method: "POST",
        body: JSON.stringify({ message: message.trim() }),
      });

      setMessage("");
      load();
    } catch (err) {
      if (err?.status === 401) return;
      setError(err?.message || "The reply could not be sent.");
      notify("error", err?.message || "The reply could not be sent.");
    } finally {
      setSending(false);
    }
  };

  if (state.loading) {
    return <p className="dash-empty">Loading ticket…</p>;
  }

  if (state.error || !state.ticket) {
    return (
      <div className="dash-page">
        <p className="pg-status is-visible" data-tone="error" role="alert">
          {state.error || "That ticket could not be found."}
        </p>
        <div className="dash-page-actions">
          <Link href="/dashboard/tickets/" className="btn-secondary">
            Back to tickets
          </Link>
        </div>
      </div>
    );
  }

  const ticket = state.ticket;

  return (
    <div className="dash-page">
      <header className="no-hero dash-page-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">{ticket.subject}</h1>
            <p className="no-hero-sub">
              Opened {formatDateTime(ticket.created_at)}
              {ticket.assignee ? ` · handled by ${ticket.assignee}` : ""}
            </p>
            <div className="no-hero-divider" />
          </div>
          <div className="no-hero-actions">
          <span
            className={`pg-badge pg-badge-${
              ticket.status === "open"
                ? "amber"
                : ticket.status === "answered"
                  ? "mint"
                  : "slate"
            }`}
          >
            {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
          </span>
          <Link href="/dashboard/tickets/" className="btn-secondary">
            All tickets
          </Link>
          </div>
        </div>
      </header>

      <section className="dash-card premium-card" aria-label="Ticket thread">
        <ol className="dash-thread">
          {ticket.messages.map((entry) => (
            <li
              key={entry.id}
              className={`dash-message${entry.is_staff ? " dash-message--staff" : ""}`}
            >
              <div className="dash-message-head">
                <span className="dash-message-author">
                  {entry.is_staff ? entry.author : "You"}
                </span>
                <span className="pg-table-muted">
                  {formatDateTime(entry.created_at)}
                </span>
              </div>
              <p className="dash-message-body">{entry.body}</p>
            </li>
          ))}
        </ol>

        {ticket.status === "closed" ? (
          <p className="dash-subtitle" style={{ marginTop: "1.25rem" }}>
            This ticket is closed. Open a new one if you need help with
            something else.
          </p>
        ) : (
          <form onSubmit={send} noValidate style={{ marginTop: "1.4rem" }}>
            <div className="pg-field">
              <label className="pg-label" htmlFor="ticket-reply">
                Reply
              </label>
              <textarea
                className="pg-control"
                id="ticket-reply"
                rows={4}
                maxLength={5000}
                placeholder="Add anything that would help us answer."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            {error && <p className="pg-error is-visible">{error}</p>}
            <div className="dash-page-actions" style={{ marginTop: "1rem" }}>
              <button
                type="submit"
                className="btn-primary"
                disabled={sending || !message.trim()}
              >
                {sending ? "Sending…" : "Send reply"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
