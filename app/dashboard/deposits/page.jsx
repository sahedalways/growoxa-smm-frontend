"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  dashboardFetch,
  formatDateTime,
  formatMoney,
  formatRefId,
} from "../../../lib/client-api";
import StatusBadge from "../../../components/dashboard/StatusBadge";
import Pagination from "../../../components/dashboard/Pagination";
import { RefreshIcon } from "../../../components/dashboard/icons";

/* Admin-managed methods live in the backend (`/admin/payment-methods`); this
 * list is only the fallback shown until /api/payment-methods answers. */
const FALLBACK_METHODS = ["Bank", "bKash", "Nagad", "Crypto"];
const STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];
const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

/* Deposit requests: paginated history with a filter bar — payment method,
 * status, transaction id, request id (separate inputs), custom date range
 * and sort order. Text filters debounce; dropdowns/dates/sort apply at once.
 * Request ids render zero-padded (#00047); the id input accepts either
 * spelling ("47" or "00047"). */
export default function DepositsPage() {
  const [filters, setFilters] = useState({
    method: "",
    status: "",
    date_from: "",
    date_to: "",
    sort: "newest",
  });
  const [txnInput, setTxnInput] = useState("");
  const [txnSearch, setTxnSearch] = useState("");
  const [idInput, setIdInput] = useState("");
  const [idSearch, setIdSearch] = useState("");
  const [page, setPage] = useState(1);
  const [methods, setMethods] = useState([]);
  const [state, setState] = useState({ loading: true, error: null, payload: null });
  const txnTimer = useRef(null);
  const idTimer = useRef(null);

  const load = useCallback(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    const query = new URLSearchParams({ per_page: "20", page: String(page) });
    if (filters.method) query.set("method", filters.method);
    if (filters.status) query.set("status", filters.status);
    if (filters.date_from) query.set("date_from", filters.date_from);
    if (filters.date_to) query.set("date_to", filters.date_to);
    query.set("sort", filters.sort);
    if (txnSearch.trim()) query.set("transaction_id", txnSearch.trim());
    if (idSearch.trim()) query.set("reference", idSearch.trim());

    dashboardFetch(`/api/wallet/deposits/?${query.toString()}`)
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
  }, [page, filters, txnSearch, idSearch]);

  useEffect(load, [load]);

  /* The filter options come from the same admin-managed list as the Add
   * funds form. The fallback only bridges the first paint. */
  useEffect(() => {
    let cancelled = false;

    dashboardFetch("/api/payment-methods")
      .then((payload) => {
        if (!cancelled && Array.isArray(payload?.data)) setMethods(payload.data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const methodOptions = methods.length
    ? methods.map((item) => item.name)
    : FALLBACK_METHODS;

  const applyFilter = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const onTxnChange = (value) => {
    setTxnInput(value);
    setPage(1);
    if (txnTimer.current) clearTimeout(txnTimer.current);
    txnTimer.current = setTimeout(() => setTxnSearch(value), 350);
  };

  const onIdChange = (value) => {
    setIdInput(value.toUpperCase());
    setPage(1);
    if (idTimer.current) clearTimeout(idTimer.current);
    idTimer.current = setTimeout(() => setIdSearch(value.trim()), 350);
  };

  const deposits = Array.isArray(state.payload?.data) ? state.payload.data : [];

  return (
    <div className="dash-page">
      <header className="dash-page-head">
        <div>
          <p className="dash-eyebrow">Wallet</p>
          <h1 className="dash-title">Deposit requests</h1>
        </div>
        <button type="button" className="btn-secondary" onClick={load} disabled={state.loading}>
          <RefreshIcon className={`h-4 w-4${state.loading ? " animate-spin" : ""}`} /> Refresh
        </button>
      </header>

      <div className="dash-filters" role="search" aria-label="Filter deposit requests">
        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="dep-method">
            Payment method
          </label>
          <div className="pg-select-wrap">
            <select
              id="dep-method"
              className="pg-control pg-select"
              value={filters.method}
              onChange={(event) => applyFilter({ method: event.target.value })}
            >
              <option value="">All methods</option>
              {methodOptions.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
            <svg className="pg-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="dep-status">
            Status
          </label>
          <div className="pg-select-wrap">
            <select
              id="dep-status"
              className="pg-control pg-select"
              value={filters.status}
              onChange={(event) => applyFilter({ status: event.target.value })}
            >
              <option value="">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
            <svg className="pg-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="dash-filters-field dash-filters-field-wide">
          <label className="dash-filters-label" htmlFor="dep-txn">
            Transaction ID
          </label>
          <input
            id="dep-txn"
            type="text"
            className="pg-control"
            placeholder="Search transaction id…"
            value={txnInput}
            onChange={(event) => onTxnChange(event.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="dash-filters-field dash-filters-field-wide">
          <label className="dash-filters-label" htmlFor="dep-ref">
            Reference No.
          </label>
          <input
            id="dep-ref"
            type="text"
            className="pg-control"
            placeholder="e.g. DEP-ETYHSRRS"
            value={idInput}
            onChange={(event) => onIdChange(event.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="dep-from">
            From
          </label>
          <input
            id="dep-from"
            type="date"
            className="pg-control"
            value={filters.date_from}
            max={filters.date_to || undefined}
            onChange={(event) => applyFilter({ date_from: event.target.value })}
          />
        </div>

        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="dep-to">
            To
          </label>
          <input
            id="dep-to"
            type="date"
            className="pg-control"
            value={filters.date_to}
            min={filters.date_from || undefined}
            onChange={(event) => applyFilter({ date_to: event.target.value })}
          />
        </div>

        <div className="dash-filters-field">
          <label className="dash-filters-label" htmlFor="dep-sort">
            Sort
          </label>
          <div className="pg-select-wrap">
            <select
              id="dep-sort"
              className="pg-control pg-select"
              value={filters.sort}
              onChange={(event) => applyFilter({ sort: event.target.value })}
            >
              {SORTS.map((sort) => (
                <option key={sort.value} value={sort.value}>
                  {sort.label}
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

      {state.error ? (
        <p className="pg-status is-visible" data-tone="error" role="alert">
          {state.error}
        </p>
      ) : null}

      {state.loading && !state.payload ? (
        <p className="dash-empty">Loading…</p>
      ) : deposits.length === 0 ? (
        <p className="dash-empty">No deposit requests found.</p>
      ) : (
        <div className="pg-table-wrap w-full overflow-x-auto">
          <table className="pg-table min-w-[1300px] w-full">
            <thead>
              <tr>
                <th scope="col">Request ID</th>
                <th scope="col">Reference No.</th>
                <th scope="col">Amount</th>
                <th scope="col">Method</th>
                <th scope="col">Transaction ID</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {deposits.map((deposit) => (
                <tr key={deposit.id}>
                  <td className="pg-table-id">{formatRefId(deposit.id)}</td>
                  <td className="pg-table-muted">{deposit.reference || "—"}</td>
                  <td className="pg-table-strong">{formatMoney(deposit.amount, deposit.currency)}</td>
                  <td>{deposit.method || "—"}</td>
                  <td className="pg-table-muted">{deposit.transaction_id || deposit.transaction_reference || "—"}</td>
                  <td>
                    <StatusBadge status={deposit.status} kind="deposit" />
                  </td>
                  <td className="pg-table-muted">{formatDateTime(deposit.created_at)}</td>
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
