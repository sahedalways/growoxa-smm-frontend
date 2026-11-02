"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  dashboardFetch,
  formatDateTime,
  formatMoney,
} from "../../../lib/client-api";
import Pagination from "../../../components/dashboard/Pagination";
import { SearchIcon } from "../../../components/dashboard/icons";

/* Transactions: the wallet ledger — every credit and debit in order, with
 * debounced search and pagination. */
export default function TransactionsPage() {
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    type: "",
    direction: "",
    date_from: "",
    date_to: "",
    sort: "newest",
  });
  const [state, setState] = useState({ loading: true, error: null, payload: null });
  const timer = useRef(null);

  const load = useCallback(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const query = new URLSearchParams({ per_page: "20", page: String(page) });
    if (search.trim()) query.set("search", search.trim());
    if (filters.type) query.set("type", filters.type);
    if (filters.direction) query.set("direction", filters.direction);
    if (filters.date_from) query.set("date_from", filters.date_from);
    if (filters.date_to) query.set("date_to", filters.date_to);
    if (filters.sort) query.set("sort", filters.sort);

    dashboardFetch(`/api/wallet/transactions/?${query.toString()}`)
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
  }, [page, search, filters]);

  useEffect(load, [load]);

  const onSearchChange = (value) => {
    setInput(value);
    setPage(1);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setSearch(value), 350);
  };

  const applyFilter = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const transactions = Array.isArray(state.payload?.data) ? state.payload.data : [];

  return (
    <div className="dash-page">
      <header className="no-hero dash-page-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">Transactions</h1>
            <p className="no-hero-sub">
              Review wallet activity, including credits and charges.
            </p>
            <div className="no-hero-divider" />
          </div>
        </div>
      </header>

      <div className="dash-filters" role="search" aria-label="Filter transactions">
        <div className="dash-filters-field dash-filters-field-wide">
          <label className="dash-filters-label" htmlFor="txn-search">
            Search
          </label>
          <input
            id="txn-search"
            type="search"
            className="pg-control"
            placeholder="Search by description or type…"
            value={input}
            onChange={(event) => onSearchChange(event.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="txn-type">
            Type
          </label>
          <div className="pg-select-wrap">
            <select
              id="txn-type"
              className="pg-control pg-select"
              value={filters.type}
              onChange={(event) => applyFilter({ type: event.target.value })}
            >
              <option value="">All types</option>
              {(state.payload?.types || []).map((type) => (
                <option key={type} value={type}>
                  {type.replace(/_/g, " ")}
                </option>
              ))}
            </select>
            <svg className="pg-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="txn-dir">
            Direction
          </label>
          <div className="pg-select-wrap">
            <select
              id="txn-dir"
              className="pg-control pg-select"
              value={filters.direction}
              onChange={(event) => applyFilter({ direction: event.target.value })}
            >
              <option value="">All</option>
              <option value="in">Credit (In)</option>
              <option value="out">Debit (Out)</option>
            </select>
            <svg className="pg-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="txn-from">
            From
          </label>
          <input
            id="txn-from"
            type="date"
            className="pg-control"
            value={filters.date_from}
            max={filters.date_to || undefined}
            onChange={(event) => applyFilter({ date_from: event.target.value })}
          />
        </div>
        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="txn-to">
            To
          </label>
          <input
            id="txn-to"
            type="date"
            className="pg-control"
            value={filters.date_to}
            min={filters.date_from || undefined}
            onChange={(event) => applyFilter({ date_to: event.target.value })}
          />
        </div>
        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="txn-sort">
            Sort
          </label>
          <div className="pg-select-wrap">
            <select
              id="txn-sort"
              className="pg-control pg-select"
              value={filters.sort}
              onChange={(event) => applyFilter({ sort: event.target.value })}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            <svg className="pg-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {state.error ? (
        <p className="pg-status is-visible" data-tone="error" role="alert">
          {state.error}
        </p>
      ) : null}

      {state.loading && !state.payload ? (
        <p className="dash-empty">Loading…</p>
      ) : transactions.length === 0 ? (
        <p className="dash-empty">No transactions found.</p>
      ) : (
        <div className="pg-table-wrap w-full overflow-x-auto">
          <table className="pg-table w-full min-w-[1000px]">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
                <th scope="col">Amount</th>
                <th scope="col">Balance after</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="pg-table-muted">{formatDateTime(tx.created_at)}</td>
                  <td className="pg-table-strong">{tx.description || tx.type}</td>
                  <td>
                    <span className={tx.direction === "in" ? "dash-amount-credit" : "dash-amount-debit"}>
                      {tx.direction === "in" ? "+" : "−"}
                      {formatMoney(tx.amount)}
                    </span>
                  </td>
                  <td>{formatMoney(tx.balance_after)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        meta={state.payload?.meta}
        links={state.payload?.links}
        onPage={setPage}
      />
    </div>
  );
}
