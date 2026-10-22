"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  dashboardFetch,
  formatDateTime,
  formatMoney,
} from "../../lib/client-api";
import StatusBadge from "../../components/dashboard/StatusBadge";
import { ArrowIcon, RefreshIcon, WalletIcon } from "../../components/dashboard/icons";

/* Overview: the signed-in user's money, standing and latest activity.
 * One parallel round trip — me, wallet, the five latest orders and the
 * count-only status reads behind the "In progress" figure. */
export default function DashboardOverviewPage() {
  const [state, setState] = useState({
    loading: true,
    error: null,
    me: null,
    wallet: null,
    orders: null,
    inProgress: null,
  });

  const load = () => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    // per_page=1 on the status reads: only meta.total matters there, so the
    // open-order count is exact instead of inferred from the latest five.
    Promise.all([
      dashboardFetch("/api/auth/me/"),
      dashboardFetch("/api/wallet/"),
      dashboardFetch("/api/orders/?per_page=5"),
      dashboardFetch("/api/orders/?status=pending&per_page=1"),
      dashboardFetch("/api/orders/?status=processing&per_page=1"),
      dashboardFetch("/api/orders/?status=partial&per_page=1"),
    ])
      .then(([me, wallet, orders, pending, processing, partial]) => {
        if (!cancelled) {
          setState({
            loading: false,
            error: null,
            me: me?.data ?? null,
            wallet: wallet?.data ?? null,
            orders,
            inProgress:
              (pending?.meta?.total ?? 0) +
              (processing?.meta?.total ?? 0) +
              (partial?.meta?.total ?? 0),
          });
        }
      })
      .catch((error) => {
        if (!cancelled && error?.status !== 401) {
          setState((prev) => ({ ...prev, loading: false, error: error.message }));
        }
      });

    return () => {
      cancelled = true;
    };
  };

  useEffect(load, []);

  const { loading, error, me, wallet, orders, inProgress } = state;
  const recent = Array.isArray(orders?.data) ? orders.data : [];
  const totalOrders = orders?.meta?.total ?? null;

  return (
    <div className="dash-page">
      <header className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Dashboard</p>
          <h1 className="dash-title">
            Welcome back{me ? `, ${me.username}` : ""}.
          </h1>
        </div>
        <div className="dash-page-actions">
          <Link href="/dashboard/funds/" className="btn-secondary">
            <WalletIcon className="h-4 w-4" /> Add funds
          </Link>
          <Link href="/dashboard/new-order/" className="btn-primary">
            New order <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>

      {error ? (
        <p className="pg-status is-visible" data-tone="error" role="alert">
          {error}
        </p>
      ) : null}

      <section className="dash-stats dash-stats-three" aria-label="Account summary">
        <article className="dash-stat premium-card">
          <p className="dash-stat-label">Balance</p>
          <p className="dash-stat-value">
            {loading && !wallet ? "…" : formatMoney(wallet?.balance ?? me?.balance ?? 0, me?.currency ?? "USD")}
          </p>
          <p className="dash-stat-note">
            {me?.tier ? <span className="dash-tier-chip">{me.tier} tier</span> : null}
            {me?.spent != null ? <span> Spent: {formatMoney(me.spent, me.currency)}</span> : null}
          </p>
        </article>

        <article className="dash-stat premium-card">
          <p className="dash-stat-label">Total orders</p>
          <p className="dash-stat-value">
            {loading && totalOrders == null ? "…" : totalOrders ?? "—"}
          </p>
        </article>

        <article className="dash-stat premium-card">
          <p className="dash-stat-label">In progress</p>
          <p className="dash-stat-value">
            {loading && inProgress == null ? "…" : inProgress ?? "—"}
          </p>
        </article>
      </section>

      <section className="dash-card premium-card" aria-labelledby="recent-orders-title">
        <div className="dash-card-head">
          <h2 id="recent-orders-title" className="dash-card-title">
            Recent orders
          </h2>
          <Link href="/dashboard/orders/" className="dash-link">
            View all <ArrowIcon className="inline h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <p className="dash-empty">Loading…</p>
        ) : recent.length === 0 ? (
          <div className="dash-empty">
            <p>No orders yet.</p>
            <Link href="/dashboard/new-order/" className="btn-primary">
              Place your first order <span aria-hidden="true">↗</span>
            </Link>
          </div>
        ) : (
          <div className="pg-table-wrap">
            <table className="pg-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Service</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Charge</th>
                  <th scope="col">Status</th>
                  <th scope="col">Date</th>
                </tr>
              </thead>
              <tbody>
                {recent.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="pg-table-id">{order.id}</td>
                    <td className="pg-table-strong">{order.service || `Service #${order.service_id}`}</td>
                    <td>{Number(order.quantity).toLocaleString()}</td>
                    <td>{formatMoney(order.charge, order.currency)}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="pg-table-muted">{formatDateTime(order.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {wallet?.deposits?.some((d) => d.status === "pending") ? (
        <section className="dash-card premium-card" aria-labelledby="pending-deposits-title">
          <div className="dash-card-head">
            <h2 id="pending-deposits-title" className="dash-card-title">
              Pending deposits
            </h2>
            <Link href="/dashboard/funds/" className="dash-link">
              Manage funds <RefreshIcon className="inline h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="dash-pending-list">
            {wallet.deposits
              .filter((d) => d.status === "pending")
              .slice(0, 5)
              .map((deposit) => (
                <li key={deposit.id}>
                  <span>{formatMoney(deposit.amount, deposit.currency)}</span>
                  <span className="pg-table-muted">
                    {deposit.method ? deposit.method : "Method not set"} · requested{" "}
                    {formatDateTime(deposit.created_at)}
                  </span>
                  <StatusBadge status={deposit.status} kind="deposit" />
                </li>
              ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
