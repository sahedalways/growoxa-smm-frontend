"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  dashboardFetch,
  formatDateTime,
  formatMoney,
} from "../../lib/client-api";
import StatusBadge from "../../components/dashboard/StatusBadge";
import { ArrowIcon, RefreshIcon, WalletIcon } from "../../components/dashboard/icons";
import { NEW_ORDER_ENABLED } from "../../lib/new-order";

export function ChartSparkline({ color = "var(--lime)", className = "" }) {
  const gradientId = useId().replaceAll(":", "");

  return (
    <svg
      viewBox="0 0 100 32"
      className={`w-full h-full ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M2 25 C12 20 15 11 25 12 S39 24 49 19 S64 8 73 10 S88 17 98 7"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={`url(#${gradientId})`}
        opacity="0.9"
      />
    </svg>
  );
}

export function HeroCandlestickChart({ className = "" }) {
  const candlesticks = [
    { x: 2, o: 18, c: 14, h: 20, l: 12 },
    { x: 8, o: 14, c: 12, h: 16, l: 10 },
    { x: 14, o: 12, c: 16, h: 17, l: 9 },
    { x: 20, o: 16, c: 20, h: 21, l: 13 },
    { x: 26, o: 20, c: 18, h: 22, l: 17 },
    { x: 32, o: 18, c: 22, h: 23, l: 16 },
    { x: 38, o: 22, c: 26, h: 27, l: 19 },
    { x: 44, o: 26, c: 24, h: 28, l: 22 },
    { x: 50, o: 24, c: 28, h: 29, l: 21 },
    { x: 56, o: 28, c: 30, h: 31, l: 25 },
    { x: 62, o: 30, c: 28, h: 32, l: 26 },
    { x: 68, o: 28, c: 32, h: 33, l: 27 },
    { x: 74, o: 32, c: 30, h: 34, l: 29 },
    { x: 80, o: 30, c: 34, h: 35, l: 28 },
    { x: 86, o: 34, c: 36, h: 37, l: 31 },
    { x: 92, o: 36, c: 38, h: 39, l: 33 },
  ];

  return (
    <svg
      viewBox="0 0 100 40"
      className={`w-full h-full ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="candleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--lime)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--lime)" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="arrowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--mint)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--lime)" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {candlesticks.map((c, i) => {
        const isUp = c.c > c.o;
        const bodyTop = Math.min(c.o, c.c);
        const bodyH = Math.abs(c.c - c.o);
        return (
          <g key={i}>
            <line
              x1={c.x + 1}
              y1={c.l}
              x2={c.x + 1}
              y2={c.h}
              stroke="var(--lime)"
              strokeWidth="0.6"
              opacity="0.5"
            />
            <rect
              x={c.x - 0.5}
              y={bodyTop}
              width="2"
              height={bodyH}
              fill={isUp ? "var(--lime)" : "rgba(189,255,74,0.25)"}
              opacity={isUp ? "0.9" : "0.5"}
              rx="0.3"
            />
          </g>
        );
      })}
      <path
        d="M88 6 Q92 3 96 8"
        stroke="url(#arrowGrad)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="drop-shadow(0 0 4px rgba(71,223,160,0.6))"
      >
        <animate attributeName="d" values="M88 6 Q92 3 96 8;M88 5 Q92 2 96 7;M88 6 Q92 3 96 8" dur="3s" repeatCount="indefinite" />
      </path>
      <circle cx="96" cy="8" r="1.2" fill="var(--lime)" filter="drop-shadow(0 0 4px rgba(189,255,74,0.8))">
        <animate attributeName="r" values="1.2;1.6;1.2" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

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
  const balance = wallet?.balance ?? me?.balance ?? 0;
  const currency = me?.currency ?? "USD";
  const username = me?.username?.trim() || "unknown";

  return (
    <div className="dash-page">
      {/* Hero header with gradient background */}
      <header className="dash-hero">
        <div className="dash-hero-inner">
          <div className="dash-hero-content">
            <p className="dash-hero-eyebrow">
              <span className="dash-hero-badge">
                <span className="dash-hero-dot" aria-hidden="true" />
                DASHBOARD
              </span>
            </p>
            <h1 className="dash-hero-title">
              Welcome back, <span className="dash-hero-name">{username}</span>
            </h1>
            <p className="dash-hero-sub">
              Grow your portfolio with confidence.
            </p>
            <div className="dash-hero-divider" />
          </div>
          <div className="dash-hero-actions">
            <Link href="/dashboard/funds/" className="btn-secondary dash-hero-btn dash-hero-btn-dark">
              <WalletIcon className="h-4 w-4" /> Add funds
            </Link>
            {NEW_ORDER_ENABLED ? (
              <Link href="/dashboard/new-order/" className="btn-primary dash-hero-btn">
                New order <ArrowIcon className="inline h-4 w-4" />
              </Link>
            ) : (
              <button
                type="button"
                className="btn-primary dash-hero-btn"
                disabled
                title="New orders are temporarily disabled"
              >
                New order <ArrowIcon className="inline h-4 w-4" />
              </button>
            )}
          </div>
          <div className="dash-hero-chart" aria-hidden="true">
            <HeroCandlestickChart color="var(--lime)" className="dash-hero-chart-candle" />
          </div>
        </div>
      </header>

      {error ? (
        <div className="dash-empty-state dash-empty-error" role="alert">
          <svg viewBox="0 0 24 24" className="dash-empty-icon" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 9v4m0 4h.01" />
          </svg>
          <h3 className="dash-empty-title">Unable to load dashboard</h3>
          <p className="dash-empty-copy">{error}</p>
          <button type="button" className="btn-primary" onClick={load}>
            Try again
          </button>
        </div>
      ) : null}

      {!error && (
        <>
          {/* Stat cards */}
          <section className="dash-stats" aria-label="Account summary">
            <article className="dash-stat premium-card stat-balance">
              <div className="dash-stat-head">
                <Image
                  src="/assets/Balance.png"
                  alt=""
                  aria-hidden="true"
                  width={54}
                  height={54}
                  className="dash-stat-image"
                />
                <div>
                  <p className="dash-stat-label">Balance</p>
                  <span className="dash-stat-trend is-up">
                    <span className="dash-trend-dot" aria-hidden="true" /> +0.0% today
                  </span>
                </div>
              </div>
              <p className="dash-stat-value">
                {loading && !wallet ? "…" : formatMoney(balance, currency)}
              </p>
              <p className="dash-stat-note">
                {me?.tier ? <span className="dash-tier-chip">{me.tier} TIER</span> : null}
                {me?.spent != null ? <span className="dash-spent">Spent {formatMoney(me.spent, currency)}</span> : null}
              </p>
              <div className="dash-stat-chart">
                <ChartSparkline color="var(--lime)" />
              </div>
            </article>

            <article className="dash-stat premium-card stat-orders">
              <div className="dash-stat-head">
                <Image
                  src="/assets/Total-orders.png"
                  alt=""
                  aria-hidden="true"
                  width={54}
                  height={54}
                  className="dash-stat-image"
                />
                <div>
                  <p className="dash-stat-label">Total orders</p>
                  <span className="dash-stat-trend is-neutral">All time</span>
                </div>
              </div>
              <p className="dash-stat-value">
                {loading && totalOrders == null ? "…" : totalOrders ?? "—"}
              </p>
              <p className="dash-stat-note">Orders placed on your account</p>
              <div className="dash-stat-chart">
                <ChartSparkline color="#4d96ff" />
              </div>
            </article>

            <article className="dash-stat premium-card stat-progress">
              <div className="dash-stat-head">
                <Image
                  src="/assets/In-progress.png"
                  alt=""
                  aria-hidden="true"
                  width={54}
                  height={54}
                  className="dash-stat-image"
                />
                <div>
                  <p className="dash-stat-label">In progress</p>
                  <span className="dash-stat-trend is-active">
                    Pending · Processing · Partial
                  </span>
                </div>
              </div>
              <p className="dash-stat-value">
                {loading && inProgress == null ? "…" : inProgress ?? "—"}
              </p>
              <p className="dash-stat-note">Orders currently being worked on</p>
              <div className="dash-stat-chart">
                <ChartSparkline color="rgba(255,170,35,0.72)" />
              </div>
            </article>
          </section>

          {/* Recent orders */}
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
              <div className="dash-skeleton-table">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="dash-skeleton-row">
                    <span className="dash-skel" style={{ width: "12%" }} />
                    <span className="dash-skel" style={{ width: "26%" }} />
                    <span className="dash-skel" style={{ width: "14%" }} />
                    <span className="dash-skel" style={{ width: "14%" }} />
                    <span className="dash-skel" style={{ width: "12%" }} />
                    <span className="dash-skel" style={{ width: "18%" }} />
                  </div>
                ))}
              </div>
            ) : recent.length === 0 ? (
              <div className="dash-empty-state" role="status">
                <div className="dash-empty-illustration" aria-hidden="true">
                  <Image
                    src="/assets/orders-empty-state.png"
                    alt=""
                    width={1742}
                    height={903}
                    className="dash-empty-art"
                  />
                  <div className="dash-empty-glow" />
                </div>
                <h3 className="dash-empty-title">No orders yet.</h3>
                <p className="dash-empty-copy">
                  Place your first order to get started.
                </p>
                {NEW_ORDER_ENABLED ? (
                  <Link href="/dashboard/new-order/" className="btn-primary dash-empty-btn">
                    Place your first order <ArrowIcon className="inline h-4 w-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="btn-primary dash-empty-btn"
                    disabled
                    title="New orders are temporarily disabled"
                  >
                    Place your first order <ArrowIcon className="inline h-4 w-4" />
                  </button>
                )}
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
                      <tr key={order.id} className="dash-table-row">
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
                    <li key={deposit.id} className="dash-pending-item">
                      <span className="dash-pending-amount">{formatMoney(deposit.amount, deposit.currency)}</span>
                      <span className="dash-pending-meta">
                        {deposit.method ? deposit.method : "Method not set"} · requested {formatDateTime(deposit.created_at)}
                      </span>
                      <StatusBadge status={deposit.status} kind="deposit" />
                    </li>
                  ))}
              </ul>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
