"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  dashboardFetch,
  fieldError,
  formatMoney,
  formatRate,
} from "../../../lib/client-api";
import { SearchIcon } from "../../../components/dashboard/icons";
import Modal from "../../../components/dashboard/Modal";

const STEPS = [
  { label: "Service", hint: "Choose a service" },
  { label: "Details", hint: "Quantity & link" },
  { label: "Confirm", hint: "Review & place" },
];

/* New order as a three-step wizard: pick a service → set quantity & link with
 * a live server-side quote → review and confirm in a modal. The quote comes
 * from the backend's own pricing rules, so the charge shown here is the charge
 * the wallet takes. */
export default function NewOrderPage() {
  const [step, setStep] = useState(1);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [services, setServices] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState(null);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [link, setLink] = useState("");
  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState(null);
  const [balance, setBalance] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [result, setResult] = useState(null);
  const [orderError, setOrderError] = useState(null);
  const searchTimer = useRef(null);

  /* ── catalogue ─────────────────────────────────────────────────────── */

  useEffect(() => {
    let cancelled = false;
    dashboardFetch("/api/categories/")
      .then((payload) => {
        if (cancelled) return;
        const rows = (payload?.data ?? []).map((item) => ({
          id: item.id,
          name: item.attributes?.name ?? "",
          slug: item.attributes?.slug ?? "",
        })).filter((c) => c.slug);
        setCategories(rows);
        if (rows.length > 0) setActiveCategory((prev) => prev ?? rows[0]);
      })
      .catch((error) => {
        if (!cancelled && error?.status !== 401) {
          setCatalogError(error.message);
          setCatalogLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  /* Balance is a nicety for the review step — the backend still validates
   * funds on placement, so a failed read is not fatal. */
  const refreshWallet = useCallback(() => {
    dashboardFetch("/api/wallet/")
      .then((payload) => setBalance(payload?.data?.balance ?? null))
      .catch(() => {});
  }, []);

  useEffect(() => {
    refreshWallet();
  }, [refreshWallet]);

  const loadServices = useCallback(({ category, search: term }) => {
    let cancelled = false;
    setCatalogLoading(true);
    setCatalogError(null);

    dashboardFetch(
      term
        ? `/api/services/?search=${encodeURIComponent(term)}&limit=50`
        : `/api/services/?category=${encodeURIComponent(category.slug)}&limit=50`,
    )
      .then((payload) => {
        if (cancelled) return;
        setServices(payload?.data ?? []);
      })
      .catch((error) => {
        if (!cancelled && error?.status !== 401) {
          setCatalogError(error.message);
          setServices([]);
        }
      })
      .finally(() => {
        if (!cancelled) setCatalogLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (search.trim()) return undefined;
    if (!activeCategory) return undefined;
    return loadServices({ category: activeCategory });
  }, [activeCategory, search, loadServices]);

  const onSearchChange = (value) => {
    setSearch(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    const term = value.trim();
    if (!term) return;
    searchTimer.current = setTimeout(() => {
      loadServices({ search: term });
    }, 350);
  };

  /* ── quote ─────────────────────────────────────────────────────────── */

  const quantityNumber = Number.parseInt(quantity, 10);
  const withinRange =
    selected &&
    Number.isInteger(quantityNumber) &&
    quantityNumber >= selected.min &&
    quantityNumber <= selected.max;
  const linkTrimmed = link.trim();
  const linkOk = /^https?:\/\/\S+$/i.test(linkTrimmed);

  useEffect(() => {
    if (!withinRange) {
      setQuote(null);
      setQuoteError(null);
      return undefined;
    }

    let cancelled = false;
    setQuoteLoading(true);
    setQuoteError(null);

    const timer = setTimeout(() => {
      dashboardFetch("/api/quote/", {
        method: "POST",
        body: JSON.stringify({ service_id: selected.id, quantity: quantityNumber }),
      })
        .then((payload) => {
          if (!cancelled) setQuote(payload?.data ?? null);
        })
        .catch((error) => {
          if (!cancelled && error?.status !== 401) {
            setQuote(null);
            setQuoteError(error.message);
          }
        })
        .finally(() => {
          if (!cancelled) setQuoteLoading(false);
        });
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [selected, quantityNumber, withinRange]);

  /* ── flow ──────────────────────────────────────────────────────────── */

  const pickService = (service) => {
    setSelected(service);
    setQuantity(String(service.min));
    setQuote(null);
    setQuoteError(null);
    setStep(2);
  };

  /* A deep link such as /dashboard/new-order/?service=42 comes from the
   * marketing catalogue: the service is already chosen, so go straight to
   * the details step with it loaded. */
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("service");
    if (!id) return undefined;

    let cancelled = false;

    dashboardFetch(`/api/services/?id=${encodeURIComponent(id)}&limit=1`)
      .then((payload) => {
        if (cancelled) return;
        const service = payload?.data?.[0];
        if (service) pickService(service);
      })
      .catch((error) => {
        if (!cancelled && error?.status !== 401) {
          setCatalogError(error.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const canReview =
    withinRange && linkOk && Boolean(quote) && !quoteLoading;
  const insufficient =
    quote != null &&
    balance != null &&
    Number(quote.charge) > Number(balance);

  const placeOrder = async () => {
    if (submitting || !selected || !quote) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const payload = await dashboardFetch("/api/orders/", {
        method: "POST",
        body: JSON.stringify({
          service_id: selected.id,
          quantity: quantityNumber,
          link: linkTrimmed,
        }),
      });
      setResult(payload?.data ?? null);
      setConfirmOpen(false);
      refreshWallet();
    } catch (error) {
      if (error?.status !== 401) {
        const msg =
          fieldError(error, "link") ||
          fieldError(error, "quantity") ||
          error.message;
        setSubmitError(null);
        setOrderError(msg);
        notify("error", msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const resetAll = () => {
    setResult(null);
    setSelected(null);
    setQuantity("");
    setLink("");
    setQuote(null);
    setQuoteError(null);
    setSubmitError(null);
    setOrderError(null);
    setStep(1);
    refreshWallet();
  };

  /* ── view ──────────────────────────────────────────────────────────── */

  const stepState = (n) => {
    if (n === step) return "is-active";
    if (n < step) return "is-done";
    return "is-todo";
  };
  const gotoStep = (n) => {
    if (n === 1) setStep(1);
    else if (n === 2 && selected) setStep(2);
    else if (n === 3 && selected && quote && withinRange && linkOk) setStep(3);
  };

  return (
    <div className="dash-page">
      <header className="dash-page-head">
        <div>
          <p className="dash-eyebrow">New order</p>
          <h1 className="dash-title">Start a campaign</h1>
        </div>
      </header>

      <div className="dash-wizard">
        <ol className="dash-steps" aria-label="Order steps">
          {STEPS.map((s, index) => {
            const n = index + 1;
            const backable = n < step && (n === 1 || Boolean(selected));
            return (
              <li key={s.label} className={`dash-step-item ${stepState(n)}`}>
                <button
                  type="button"
                  className="dash-step"
                  aria-current={n === step ? "step" : undefined}
                  disabled={!backable && n !== step}
                  onClick={() => gotoStep(n)}
                >
                  <span className="dash-step-badge" aria-hidden="true">
                    {n < step ? "✓" : n}
                  </span>
                  <span className="dash-step-text">
                    <span className="dash-step-label">{s.label}</span>
                    <span className="dash-step-hint">{s.hint}</span>
                  </span>
                </button>
                {index < STEPS.length - 1 ? (
                  <span
                    className={`dash-step-line${n < step ? " is-done" : ""}`}
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            );
          })}
        </ol>

        <section className="dash-card premium-card" aria-live="polite">
          {/* ── Step 1 · service ── */}
          {step === 1 ? (
            <div className="dash-step-panel">
              <div className="dash-card-head">
                <h2 className="dash-card-title">Pick a service</h2>
              </div>

              <div className="dash-catalog-filters">
                <div className="pg-field dash-catalog-field">
                  <label className="pg-label" htmlFor="order-category">
                    Category
                  </label>
                  <div className="pg-select-wrap">
                    <select
                      className="pg-control pg-select"
                      id="order-category"
                      value={activeCategory?.slug ?? ""}
                      disabled={Boolean(search.trim()) || categories.length === 0}
                      onChange={(event) => {
                        const next = categories.find(
                          (category) => category.slug === event.target.value,
                        );
                        if (next) setActiveCategory(next);
                      }}
                    >
                      {categories.length === 0 ? (
                        <option value="">Loading…</option>
                      ) : null}
                      {categories.map((category) => (
                        <option key={category.slug} value={category.slug}>
                          {category.name}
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

                <div className="pg-field dash-catalog-field">
                  <label className="pg-label" htmlFor="order-service-search">
                    Search
                  </label>
                  <div className="dash-search is-compact">
                    <SearchIcon className="dash-search-icon h-4 w-4" />
                    <input
                      id="order-service-search"
                      type="search"
                      className="dash-search-input pg-control"
                      placeholder="Search services…"
                      value={search}
                      onChange={(event) => onSearchChange(event.target.value)}
                      aria-label="Search services"
                    />
                  </div>
                </div>
              </div>

              {search.trim() ? (
                <p className="pg-help dash-catalog-hint">
                  Searching all categories for “{search.trim()}”.
                </p>
              ) : null}

              {catalogError ? (
                <p className="pg-status is-visible mt-4" data-tone="error" role="alert">
                  {catalogError}
                </p>
              ) : null}

              {catalogLoading ? (
                <p className="dash-empty">Loading services…</p>
              ) : services.length === 0 ? (
                <p className="dash-empty">
                  {search.trim()
                    ? "No services match your search."
                    : "This category has no services right now."}
                </p>
              ) : (
                <ul className="dash-service-list">
                  {services.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        className={`dash-service${selected?.id === service.id ? " is-selected" : ""}`}
                        onClick={() => pickService(service)}
                        aria-pressed={selected?.id === service.id}
                      >
                        <span className="dash-service-main">
                          <span className="dash-service-name">{service.name}</span>
                          <span className="dash-service-meta">
                            {service.category}
                            <span className="dash-service-sep">·</span>
                            Min {service.min.toLocaleString()} · Max {service.max.toLocaleString()}
                          </span>
                        </span>
                        <span className="dash-service-side">
                          <span className="dash-service-rate">{formatRate(service.rate)}</span>
                          <span className="dash-service-badges">
                            {service.refill ? <span className="pg-badge pg-badge-mint">Refill</span> : null}
                            {service.cancel ? <span className="pg-badge pg-badge-slate">Cancel</span> : null}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}

          {/* ── Step 2 · details ── */}
          {step === 2 && selected ? (
            <div className="dash-step-panel">
              <div className="dash-card-head">
                <h2 className="dash-card-title">Quantity &amp; link</h2>
                <button type="button" className="dash-link" onClick={() => setStep(1)}>
                  Change service
                </button>
              </div>

              <p className="dash-selected-service">
                <span>{selected.name}</span>
                <span className="pg-table-muted">
                  {formatRate(selected.rate)} per unit ·{" "}
                  {selected.min.toLocaleString()}–{selected.max.toLocaleString()}
                </span>
              </p>

              <div className="pg-field mt-5">
                <label className="pg-label" htmlFor="order-quantity">
                  Quantity
                </label>
                <input
                  className="pg-control"
                  id="order-quantity"
                  name="quantity"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={quantity}
                  onChange={(event) => {
                    setQuantity(event.target.value.replace(/\D/g, ""));
                    setOrderError(null);
                    setSubmitError(null);
                  }}
                  required
                  aria-invalid={quantity !== "" && !withinRange ? true : undefined}
                  aria-describedby={quantity !== "" && !withinRange ? "order-quantity-error" : undefined}
                />
                <div className="dash-qty-chips">
                  <button
                    type="button"
                    className="dash-qty-chip"
                    onClick={() => setQuantity(String(selected.min))}
                  >
                    Min {selected.min.toLocaleString()}
                  </button>
                  <button
                    type="button"
                    className="dash-qty-chip"
                    onClick={() => setQuantity(String(selected.max))}
                  >
                    Max {selected.max.toLocaleString()}
                  </button>
                </div>
                {quantity !== "" && !withinRange ? (
                  <p className="pg-help pg-help-error" id="order-quantity-error" role="alert">
                    Allowed: {selected.min.toLocaleString()} – {selected.max.toLocaleString()}.
                  </p>
                ) : null}
              </div>

              <div className="pg-field mt-5">
                <label className="pg-label" htmlFor="order-link">
                  Target link
                </label>
                <input
                  className="pg-control"
                  id="order-link"
                  name="link"
                  type="url"
                  inputMode="url"
                  placeholder="https://www.instagram.com/p/…"
                  value={link}
                  onChange={(event) => {
                    setLink(event.target.value);
                    setOrderError(null);
                    setSubmitError(null);
                  }}
                  required
                  aria-invalid={orderError && (orderError.toLowerCase().includes("link") || orderError.toLowerCase().includes("url")) ? true : undefined}
                  aria-describedby={orderError && (orderError.toLowerCase().includes("link") || orderError.toLowerCase().includes("url")) ? "order-link-error" : "order-link-help"}
                />
                <p className="pg-help" id="order-link-help">
                  The post, profile or channel this order should deliver to.
                </p>
                {orderError && (orderError.toLowerCase().includes("link") || orderError.toLowerCase().includes("url")) ? (
                  <p className="pg-help pg-help-error" id="order-link-error" role="alert">
                    {orderError}
                  </p>
                ) : null}
              </div>

              <div className="dash-quote mt-5" aria-live="polite">
                {quoteLoading ? (
                  <p className="dash-quote-line">Calculating the exact price…</p>
                ) : quoteError ? (
                  <p className="dash-quote-line dash-quote-error">{quoteError}</p>
                ) : quote ? (
                  <>
                    <p className="dash-quote-line">
                      <span>
                        {formatRate(quote.rate)} × {Number(quote.quantity).toLocaleString()}
                      </span>
                      <strong>{formatMoney(quote.charge, quote.currency)}</strong>
                    </p>
                    <p className="dash-quote-note">
                      Charged from your balance when the order is placed.
                      {balance != null ? ` Current balance: ${formatMoney(balance, quote.currency)}.` : ""}
                    </p>
                  </>
                ) : (
                  <p className="dash-quote-line dash-quote-idle">
                    Enter a quantity to see the exact charge.
                  </p>
                )}
              </div>

              <div className="dash-wizard-foot">
                <button type="button" className="btn-secondary" onClick={() => setStep(1)}>
                  Back
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setStep(3)}
                  disabled={!canReview}
                >
                  Review order <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ) : null}

          {/* ── Step 3 · review ── */}
          {step === 3 && selected && quote ? (
            <div className="dash-step-panel">
              <div className="dash-card-head">
                <h2 className="dash-card-title">Review your order</h2>
              </div>

              <dl className="dash-review">
                <div className="dash-review-row">
                  <dt>Service</dt>
                  <dd>{selected.name}</dd>
                </div>
                <div className="dash-review-row">
                  <dt>Rate</dt>
                  <dd>{formatRate(quote.rate)} per unit</dd>
                </div>
                <div className="dash-review-row">
                  <dt>Quantity</dt>
                  <dd>{Number(quote.quantity).toLocaleString()}</dd>
                </div>
                <div className="dash-review-row">
                  <dt>Target link</dt>
                  <dd className="dash-break">{linkTrimmed}</dd>
                </div>
                <div className="dash-review-row">
                  <dt>Charge</dt>
                  <dd className="dash-review-charge">{formatMoney(quote.charge, quote.currency)}</dd>
                </div>
                {balance != null ? (
                  <>
                    <div className="dash-review-row">
                      <dt>Balance</dt>
                      <dd>{formatMoney(balance, quote.currency)}</dd>
                    </div>
                    <div className="dash-review-row">
                      <dt>After this order</dt>
                      <dd>
                        {formatMoney(
                          Math.max(0, Number(balance) - Number(quote.charge)),
                          quote.currency,
                        )}
                      </dd>
                    </div>
                  </>
                ) : null}
              </dl>

              {insufficient ? (
                <p className="pg-status is-visible mt-5" data-tone="error" role="alert">
                  Not enough balance for this order.{" "}
                  <Link className="dash-link" href="/dashboard/funds/">
                    Add funds
                  </Link>{" "}
                  and come back.
                </p>
              ) : null}

              <div className="dash-wizard-foot">
                <button type="button" className="btn-secondary" onClick={() => setStep(2)}>
                  Back
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setConfirmOpen(true)}
                  disabled={insufficient}
                >
                  Place order <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          ) : null}
        </section>
      </div>

      {/* ── Confirm modal ── */}
      <Modal
        open={confirmOpen && !result && Boolean(quote)}
        title="Confirm your order"
        onClose={() => setConfirmOpen(false)}
        busy={submitting}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setConfirmOpen(false)}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={placeOrder}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="form-spinner" aria-hidden="true" /> Placing order…
                </>
              ) : (
                <>
                  Confirm &amp; pay {formatMoney(quote?.charge, quote?.currency)}
                </>
              )}
            </button>
          </>
        }
      >
        <dl className="dash-review">
          <div className="dash-review-row">
            <dt>Service</dt>
            <dd>{selected?.name}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Quantity</dt>
            <dd>{quote ? Number(quote.quantity).toLocaleString() : "—"}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Target link</dt>
            <dd className="dash-break">{linkTrimmed}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Charge</dt>
            <dd className="dash-review-charge">
              {quote ? formatMoney(quote.charge, quote.currency) : "—"}
            </dd>
          </div>
        </dl>
        {submitError ? (
          <p className="pg-status is-visible mt-4" data-tone="error" role="alert">
            {submitError}
          </p>
        ) : null}
      </Modal>

      {/* ── Success modal ── */}
      <Modal
        open={Boolean(result)}
        title="Order placed"
        onClose={resetAll}
        footer={
          <>
            <button type="button" className="btn-secondary" onClick={resetAll}>
              Place another order
            </button>
            <Link href="/dashboard/orders/" className="btn-primary">
              Track in Orders <span aria-hidden="true">↗</span>
            </Link>
          </>
        }
      >
        <p className="dash-success-check" aria-hidden="true">✓</p>
        <p className="dash-modal-lead">
          Order <strong className="text-lime">#{result?.id}</strong> is in the queue.
        </p>
        <dl className="dash-review">
          <div className="dash-review-row">
            <dt>Service</dt>
            <dd>{result?.service || `Service #${result?.service_id}`}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Quantity</dt>
            <dd>{result ? Number(result.quantity).toLocaleString() : "—"}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Charge</dt>
            <dd>{result ? formatMoney(result.charge, result.currency) : "—"}</dd>
          </div>
        </dl>
      </Modal>
    </div>
  );
}
