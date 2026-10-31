"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  dashboardFetch,
  formatDateTime,
  notify,
} from "../../../lib/client-api";
import { RefreshIcon, TicketIcon } from "../../../components/dashboard/icons";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "open", label: "Open" },
  { value: "answered", label: "Answered" },
  { value: "closed", label: "Closed" },
];

const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
];

/* The customer's support desk: open a ticket, follow the replies. Every
 * ticket is scoped to the signed-in account by the backend, so a guessed id
 * answers 404 rather than showing another customer's thread. */
export default function TicketsPage() {
  const [status, setStatus] = useState("");
  const [state, setState] = useState({
    loading: true,
    error: null,
    tickets: [],
  });
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    subject: "",
    message: "",
    priority: "normal",
  });
  const [errors, setErrors] = useState({});

  const load = useCallback(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const query = new URLSearchParams();
    if (status) query.set("status", status);

    dashboardFetch(`/api/tickets/?${query.toString()}`)
      .then((payload) => {
        if (cancelled) return;
        setState({
          loading: false,
          error: null,
          tickets: Array.isArray(payload?.data) ? payload.data : [],
        });
      })
      .catch((error) => {
        if (cancelled || error?.status === 401) return;
        setState({ loading: false, error: error.message, tickets: [] });
      });

    return () => {
      cancelled = true;
    };
  }, [status]);

  useEffect(load, [load]);

  const submit = async (event) => {
    event.preventDefault();
    if (creating) return;

    setErrors({});
    setCreating(true);

    try {
      const payload = await dashboardFetch("/api/tickets/", {
        method: "POST",
        body: JSON.stringify(form),
      });

      notify("success", payload?.data?.message || "Your ticket is open.");
      setForm({ subject: "", message: "", priority: "normal" });
      setStatus("");
      load();
    } catch (error) {
      if (error?.status === 401) return;

      setErrors(error?.details || {});
      notify("error", error?.message || "The ticket could not be sent.");
    } finally {
      setCreating(false);
    }
  };

  const fieldError = (key) => {
    const list = errors[key];
    if (!list) return null;
    return Array.isArray(list) ? list[0] : String(list);
  };

  return (
    <div className="dash-page dash-tickets-page">
      <header className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Support</p>
          <h1 className="dash-title">Support tickets</h1>
          <p className="dash-subtitle">
            Ask us anything about an order, a payment or the panel. We reply
            here and by email.
          </p>
        </div>
        <div className="dash-page-actions">
          <button
            type="button"
            className="btn-secondary dash-tickets-refresh"
            onClick={load}
            disabled={state.loading}
          >
            <RefreshIcon
              className={`h-4 w-4${state.loading ? " animate-spin" : ""}`}
            />{" "}
            Refresh
          </button>
        </div>
      </header>

      <section className="dash-card premium-card" aria-label="Open a ticket">
        <div className="dash-card-head">
          <h2 className="dash-card-title">Open a ticket</h2>
        </div>

        <form onSubmit={submit} noValidate>
          <div className="dash-filters">
            <div className="dash-filters-field dash-filters-field-wide">
              <label className="pg-label" htmlFor="ticket-subject">
                Subject
              </label>
              <input
                className="pg-control"
                id="ticket-subject"
                type="text"
                maxLength={180}
                placeholder="Order stuck in pending"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              />
              {fieldError("subject") && (
                <p className="pg-error is-visible">{fieldError("subject")}</p>
              )}
            </div>

            <div className="dash-filters-field">
              <label className="pg-label" htmlFor="ticket-priority">
                Priority
              </label>
              <div className="pg-select-wrap">
                <select
                  className="pg-control pg-select"
                  id="ticket-priority"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  {PRIORITIES.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
                <svg
                  className="pg-select-chevron"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m5 7.5 5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="pg-field" style={{ marginTop: "1rem" }}>
            <label className="pg-label" htmlFor="ticket-message">
              Message
            </label>
            <textarea
              className="pg-control"
              id="ticket-message"
              rows={5}
              maxLength={5000}
              placeholder="Tell us what happened and include your order ID if you have one."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            {fieldError("message") && (
              <p className="pg-error is-visible">{fieldError("message")}</p>
            )}
          </div>

          <div className="dash-page-actions" style={{ marginTop: "1.1rem" }}>
            <button type="submit" className="btn-primary" disabled={creating}>
              {creating ? "Sending…" : "Send ticket"}
            </button>
          </div>
        </form>
      </section>

      <section className="dash-card premium-card" aria-label="Your tickets">
        <div className="dash-tabs" role="tablist" aria-label="Filter tickets">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={status === tab.value}
              className={`dash-pill${status === tab.value ? " is-active" : ""}`}
              onClick={() => setStatus(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {state.loading ? (
          <p className="dash-empty">Loading tickets…</p>
        ) : state.error ? (
          <p className="pg-status is-visible" data-tone="error" role="alert">
            {state.error}
          </p>
        ) : state.tickets.length === 0 ? (
          <div className="dash-empty dash-tickets-empty">
            <span className="dash-tickets-empty-icon" aria-hidden="true">
              <TicketIcon />
            </span>
            <p>No tickets here yet. Open one above and we will get back to you.</p>
          </div>
        ) : (
          <ul className="dash-ticket-list">
            {state.tickets.map((ticket) => (
              <li key={ticket.id}>
                <Link
                  href={`/dashboard/tickets/${ticket.id}/`}
                  className="dash-ticket-row"
                >
                  <div className="dash-ticket-head">
                    <span className="pg-table-strong">{ticket.subject}</span>
                    <span className="pg-table-id">#{ticket.id}</span>
                  </div>

                  {ticket.last_message && (
                    <p className="dash-ticket-preview">{ticket.last_message}</p>
                  )}

                  <div className="dash-ticket-foot">
                    <span
                      className={`pg-badge pg-badge-${
                        ticket.status === "open"
                          ? "amber"
                          : ticket.status === "answered"
                            ? "mint"
                            : "slate"
                      }`}
                    >
                      {ticket.status.charAt(0).toUpperCase() +
                        ticket.status.slice(1)}
                    </span>
                    <span className="pg-table-muted">
                      {ticket.messages_count} message
                      {ticket.messages_count === 1 ? "" : "s"}
                      {ticket.assignee ? ` · ${ticket.assignee}` : ""}
                    </span>
                    <span className="pg-table-muted">
                      {formatDateTime(ticket.last_reply_at)}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
