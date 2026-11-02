"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  dashboardFetch,
  formatDateTime,
  formatMoney,
  notify,
} from "../../../lib/client-api";
import StatusBadge from "../../../components/dashboard/StatusBadge";
import Pagination from "../../../components/dashboard/Pagination";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "partial", label: "Partial" },
  { value: "completed", label: "Completed" },
  { value: "canceled", label: "Canceled" },
  { value: "refunded", label: "Refunded" },
  { value: "failed", label: "Failed" },
];

/* Orders: filterable, paginated history with per-row actions. Cancel and
 * refill are offered only when the API says they are possible (open order on
 * a cancellable / refillable service), so the UI never promises an action the
 * backend will refuse. */
export default function OrdersPage() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [state, setState] = useState({ loading: true, error: null, payload: null });
  const [expanded, setExpanded] = useState(null);
  const [acting, setActing] = useState(null);

  const load = useCallback(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const query = new URLSearchParams({ per_page: "10", page: String(page) });
    if (status) query.set("status", status);

    dashboardFetch(`/api/orders/?${query.toString()}`)
      .then((payload) => {
        if (!cancelled) setState({ loading: false, error: null, payload });
      })
      .catch((error) => {
        if (!cancelled && error?.status !== 401) {
          setState({ loading: false, error: error.message, payload: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [status, page]);

  useEffect(load, [load]);

  const changeStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  const runAction = async (order, action) => {
    if (acting) return;
    const confirmed = window.confirm(
      action === "cancel"
        ? `Cancel order #${order.id}? If it already started with the provider, the request may be refused.`
        : `Request a refill for order #${order.id}?`,
    );
    if (!confirmed) return;

    setActing(`${action}:${order.id}`);

    try {
      const payload = await dashboardFetch(
        `/api/orders/${order.id}/${action}/`,
        { method: "POST" },
      );
      notify(
        "success",
        action === "refill"
          ? `Refill requested for order #${order.id} (refill id ${payload?.data?.refill_id ?? "—"}).`
          : `Order #${order.id} cancelled.`,
      );
      load();
    } catch (error) {
      if (error?.status !== 401) {
        notify("error", error.message);
      }
    } finally {
      setActing(null);
    }
  };

  const orders = Array.isArray(state.payload?.data) ? state.payload.data : [];

  return (
    <div className="dash-page dash-orders-page">
      <header className="no-hero dash-orders-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">Order history</h1>
            <p className="no-hero-sub">
              Review your orders and track their progress.
            </p>
            <div className="no-hero-divider" />
          </div>
        </div>
      </header>

      <div className="dash-tabs dash-orders-tabs" role="tablist" aria-label="Filter orders by status">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value || "all"}
            type="button"
            role="tab"
            aria-selected={status === tab.value}
            className={`dash-pill${status === tab.value ? " is-active" : ""}`}
            onClick={() => changeStatus(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section className="dash-card premium-card dash-orders-card" aria-label="Orders list">
        {state.error ? (
          <div className="dash-orders-error" role="alert">
            <p>{state.error}</p>
            <button
              type="button"
              className="btn-secondary"
              onClick={load}
              disabled={state.loading}
            >
              Try again
            </button>
          </div>
        ) : state.loading && !state.payload ? (
          <p className="dash-empty">Loading orders…</p>
        ) : orders.length === 0 ? (
          <div className="dash-empty dash-orders-empty">
            {!status ? (
              <Image
                src="/assets/orders-empty-state.png"
                alt=""
                width={1742}
                height={903}
                className="dash-orders-empty-art"
                aria-hidden="true"
              />
            ) : null}
            <p>
              {status
                ? `No ${status} orders.`
                : "No orders yet — your first campaign starts here."}
            </p>
          </div>
        ) : (
          <div className="pg-table-wrap">
            <table className="pg-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Service</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Remaining</th>
                  <th scope="col">Charge</th>
                  <th scope="col">Status</th>
                  <th scope="col">Date</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const isOpen = expanded === order.id;
                  const quantity = Number(order.quantity) || 0;
                  const remaining = order.remaining == null ? null : Number(order.remaining);
                  const done =
                    remaining == null || quantity === 0
                      ? null
                      : Math.max(0, Math.min(100, Math.round(((quantity - remaining) / quantity) * 100)));

                  return [
                    <tr key={order.id} className="pg-table-row">
                      <td className="pg-table-id">{order.id}</td>
                      <td className="pg-table-strong">{order.service || `Service #${order.service_id}`}</td>
                      <td>{quantity.toLocaleString()}</td>
                      <td>
                        {remaining == null ? (
                          "—"
                        ) : (
                          <span className="dash-progress">
                            <span className="dash-progress-track">
                              <span className="dash-progress-fill" style={{ width: `${done}%` }} />
                            </span>
                            <span className="dash-progress-label">{remaining.toLocaleString()}</span>
                          </span>
                        )}
                      </td>
                      <td>{formatMoney(order.charge, order.currency)}</td>
                      <td>
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="pg-table-muted">{formatDateTime(order.created_at)}</td>
                      <td className="pg-table-actions">
                        <button
                          type="button"
                          className="pg-table-btn"
                          onClick={() => setExpanded(isOpen ? null : order.id)}
                          aria-expanded={isOpen}
                        >
                          {isOpen ? "Hide" : "Details"}
                        </button>
                        {order.cancelable ? (
                          <button
                            type="button"
                            className="pg-table-btn pg-table-btn-danger"
                            disabled={acting === `cancel:${order.id}`}
                            onClick={() => runAction(order, "cancel")}
                          >
                            {acting === `cancel:${order.id}` ? "Cancelling…" : "Cancel"}
                          </button>
                        ) : null}
                        {order.refill && order.status === "completed" ? (
                          <button
                            type="button"
                            className="pg-table-btn"
                            disabled={acting === `refill:${order.id}`}
                            onClick={() => runAction(order, "refill")}
                          >
                            {acting === `refill:${order.id}` ? "Requesting…" : "Refill"}
                          </button>
                        ) : null}
                      </td>
                    </tr>,
                    isOpen ? (
                      <tr key={`${order.id}-details`} className="pg-table-detail-row">
                        <td colSpan={8}>
                          <dl className="dash-order-details">
                            <div>
                              <dt>Target link</dt>
                              <dd className="dash-break">{order.link}</dd>
                            </div>
                            <div>
                              <dt>Provider</dt>
                              <dd>
                                {order.provider || "—"}
                                {order.provider_order_id ? ` · order ${order.provider_order_id}` : ""}
                              </dd>
                            </div>
                            <div>
                              <dt>Provider status</dt>
                              <dd>{order.provider_status || "—"}</dd>
                            </div>
                            <div>
                              <dt>Refill</dt>
                              <dd>
                                {order.refill
                                  ? order.refill_status
                                    ? `${order.refill_status}${order.refill_id ? ` · id ${order.refill_id}` : ""}`
                                    : "Supported"
                                  : "Not supported"}
                              </dd>
                            </div>
                            <div>
                              <dt>Placed</dt>
                              <dd>{formatDateTime(order.created_at)}</dd>
                            </div>
                          </dl>
                        </td>
                      </tr>
                    ) : null,
                  ];
                })}
              </tbody>
            </table>
          </div>
        )}

        {!state.error ? (
          <Pagination
            meta={state.payload?.meta}
            links={state.payload?.links}
            onPage={setPage}
          />
        ) : null}
      </section>
    </div>
  );
}
