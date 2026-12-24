"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  dashboardFetch,
  formatMoney,
  formatRefId,
  notify,
} from "../../../lib/client-api";
import StatusBadge from "../../../components/dashboard/StatusBadge";
import PaymentInstructions from "../../../components/dashboard/PaymentInstructions";
import { ArrowIcon, DepositIcon } from "../../../components/dashboard/icons";
import { amountChips, depositMinimums, MIN_DEPOSIT_TAKA } from "../../../lib/deposit";

/* Shown only while the method APIs are unreachable. These entries carry no
 * id, so the wizard stops before the form — filing needs a real method. */
const FALLBACK_METHODS = ["Bank", "bKash", "Nagad", "Crypto"];

const STEPS = [
  { label: "Method", hint: "How you'll pay" },
  { label: "Details", hint: "Amount & proof" },
];

/* Fallback only: the live rate is managed in the admin panel (Exchange Rates)
 * and read from /api/exchange-rates. This keeps the form usable — in Taka —
 * if that request fails, instead of blocking deposits entirely. */
const FALLBACK_TAKA_PER_USD = 120;

/* Matches `smm.deposits.proof_max_kb` on the API, so the visitor is told
 * before the upload is sent rather than by a 422 afterwards. */
const PROOF_MAX_KB = 5120;
const PROOF_ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";

const EMPTY_FORM = {
  amount: "",
  method: "",
  payment_method_id: null,
  transaction_id: "",
  sender_account: "",
  tx_hash: "",
  crypto_asset: "",
  crypto_network: "",
  proof: "",
};

/* Error key → control id, so a rejected submit moves the caret to the first
 * field that needs attention instead of leaving the visitor hunting. */
const FIELD_IDS = {
  amount: "deposit-amount",
  transaction_id: "deposit-transaction",
  sender_account: "deposit-sender",
  tx_hash: "deposit-txhash",
  crypto_asset: "deposit-asset",
  crypto_network: "deposit-network",
  proof: "deposit-proof",
  method: "deposit-method-list",
};

const FOCUS_ORDER = [
  "amount",
  "transaction_id",
  "sender_account",
  "tx_hash",
  "crypto_asset",
  "crypto_network",
  "proof",
  "method",
];

/** Digits and a single dot; anything past the first dot is dropped. */
function sanitizeAmount(value) {
  const digits = String(value).replace(/[^0-9.]/g, "");
  const dot = digits.indexOf(".");
  if (dot === -1) return digits;
  return `${digits.slice(0, dot + 1)}${digits.slice(dot + 1).replace(/\./g, "")}`;
}

/** Labelled input with a hint underneath and an announced error when invalid. */
function TextField({ id, label, hint, marker, error, ...props }) {
  const suffix =
    marker ?? <span aria-hidden="true"> *</span>;

  return (
    <div className="pg-field">
      <label className="pg-label" htmlFor={id}>
        {label} {suffix}
      </label>
      <input
        id={id}
        className="pg-control"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-help` : undefined}
        {...props}
      />
      {hint ? (
        <p className="pg-help" id={`${id}-help`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="pg-help pg-help-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* Two-step manual deposit: pick a method, then file the amount with a
 * reference and a receipt. The customer pays in Taka and the wallet is
 * credited in the converted USD amount. */
export default function FundsPage() {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [methods, setMethods] = useState([]);
  const [methodsLoading, setMethodsLoading] = useState(true);
  const [step, setStep] = useState(1);
  /* The currency the customer types the amount in. Either side of the
   * conversion is theirs to pick; the gateway's own currency is what they
   * actually send, and the wallet's currency is what they are credited. */
  const [amountCurrency, setAmountCurrency] = useState("BDT");
  const [result, setResult] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [proofFile, setProofFile] = useState(null);
  const [errors, setErrors] = useState({});
  /* Live USD→BDT rate from the admin panel; null until it loads (or if it
   * fails), in which case the fallback below keeps the form working. */
  const [takaRate, setTakaRate] = useState(null);
  const proofInputRef = useRef(null);

  const load = useCallback(() => {
    let cancelled = false;

    dashboardFetch("/api/wallet")
      .then((payload) => {
        if (!cancelled) setWallet(payload?.data ?? null);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(load, [load]);

  const loadMethods = useCallback(() => {
    let cancelled = false;
    setMethodsLoading(true);

    dashboardFetch("/api/deposit-methods")
      .then(async (payload) => {
        const list = Array.isArray(payload?.data) ? payload.data : [];
        if (list.length > 0) return list;
        const fallback = await dashboardFetch("/api/payment-methods");
        return Array.isArray(fallback?.data) ? fallback.data : [];
      })
      .then((list) => {
        if (!cancelled) setMethods(list);
      })
      .catch(() => {
        if (!cancelled) setMethods([]);
      })
      .finally(() => {
        if (!cancelled) setMethodsLoading(false);
      });

    /* The customer pays in Taka, so the USD figure shown must use the rate the
     * admin panel publishes. The server divides by the same number when it
     * records the deposit, so the preview and the stored credit agree. */
    dashboardFetch("/api/exchange-rates")
      .then((payload) => {
        const rows = Array.isArray(payload?.data) ? payload.data : [];
        const row =
          rows.find((r) => r.base === "USD" && r.target === "BDT") ||
          rows.find((r) => r.base === "BDT" && r.target === "USD");
        if (!row) return;
        const rate = Number(row.rate);
        if (!Number.isFinite(rate) || rate <= 0) return;
        if (!cancelled) setTakaRate(row.base === "USD" ? rate : 1 / rate);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(loadMethods, [loadMethods]);

  /* ── derived state ─────────────────────────────────────────────────── */

  const methodsReady = methods.length > 0;
  const methodOptions = methodsReady
    ? methods
    : FALLBACK_METHODS.map((name) => ({ name, id: null }));

  const selectedMethod =
    methods.find((item) => item.name === form.method || item.id === form.payment_method_id) ??
    methodOptions.find((item) => item.name === form.method) ??
    null;

  const baseCurrency = wallet?.currency ?? "USD";

  /* The rate the admin panel publishes, falling back to the seeded default
   * if it is unavailable. 1 USD = `bdtRate` Taka. */
  const bdtRate = takaRate && takaRate > 0 ? takaRate : FALLBACK_TAKA_PER_USD;
  const amountValue = form.amount;

  const typedAmount =
    amountValue !== "" && Number.isFinite(Number(amountValue)) && Number(amountValue) > 0
      ? Number(amountValue)
      : null;

  /* The currency the customer actually sends in: the gateway's own. A bKash
   * deposit is paid in Taka, a crypto one in dollars. */
  const methodCurrency = selectedMethod?.currency || baseCurrency;

  /* What the customer sends, expressed in the gateway's currency. They may
   * type it in either currency; the other side of the pair is worked out
   * here, with the same rate the server uses. */
  const paidAmount =
    typedAmount === null
      ? null
      : methodCurrency === "BDT"
        ? amountCurrency === "BDT"
          ? typedAmount
          : typedAmount * bdtRate
        : amountCurrency === "USD"
          ? typedAmount
          : typedAmount / bdtRate;

  /* What lands in the wallet — always the wallet's own currency. */
  const creditAmount =
    paidAmount === null
      ? null
      : methodCurrency === baseCurrency
        ? paidAmount
        : methodCurrency === "BDT"
          ? paidAmount / bdtRate
          : paidAmount * bdtRate;

  const creditReady = creditAmount !== null && Number.isFinite(creditAmount) && creditAmount > 0;

  /* The same figure in the currency the customer did NOT type in, for the
   * line under the amount field. */
  const otherCurrency = amountCurrency === "BDT" ? "USD" : "BDT";
  const otherAmount =
    typedAmount === null
      ? null
      : otherCurrency === "BDT"
        ? typedAmount * bdtRate
        : typedAmount / bdtRate;
  const minLimit =
    selectedMethod?.min !== null && selectedMethod?.min !== undefined && Number.isFinite(Number(selectedMethod.min))
      ? Number(selectedMethod.min)
      : null;
  const maxLimit =
    selectedMethod?.max !== null && selectedMethod?.max !== undefined && selectedMethod.max !== "" &&
    Number.isFinite(Number(selectedMethod.max))
      ? Number(selectedMethod.max)
      : null;
  /* The limits are in the currency the customer pays in, so they are checked
   * against the amount they are about to send. */
  const checkLimits = true;

  const methodType = selectedMethod?.type || "";
  const fieldHints = selectedMethod?.fields || {};
  const wantsCrypto =
    fieldHints.crypto === true ||
    methodType === "crypto" ||
    /\b(crypto|usdt|btc|eth)\b/i.test(selectedMethod?.name || "");
  const needsTransactionId =
    fieldHints.transaction_id === true || ["bkash", "nagad", "bank"].includes(methodType);
  const wantsSenderAccount = fieldHints.sender_account === true;

  /* Minimum deposit: 1,000 Taka, or the dollar value of 1,000 Taka for a USD
   * method (rounded up to the cent). A method's own minimum can be higher. */
  const minimum = depositMinimums({
    methodCurrency,
    methodMin: minLimit,
    takaPerUsd: bdtRate,
  });
  const minimumMethod = minimum.method ?? (methodCurrency === "BDT" ? MIN_DEPOSIT_TAKA : 0);
  /* The minimum written in the currency the customer chose — 1,000 Taka in
   * Taka, or the dollar value of 1,000 Taka in dollars ($8.34 at 120). A
   * customer paying in dollars never needs to see a Taka figure. */
  const minimumInEntry = amountCurrency === "BDT" ? minimum.taka : minimum.usd;
  const minimumHelp = minimumInEntry !== null ? formatMoney(minimumInEntry, amountCurrency) : null;

  /* Limits in the currency the customer is typing in, for the same reason. */
  const maxInEntry =
    maxLimit === null
      ? null
      : methodCurrency === amountCurrency
        ? maxLimit
        : methodCurrency === "BDT"
          ? maxLimit / bdtRate
          : maxLimit * bdtRate;

  const chips = amountChips(amountCurrency, minimum);
  const limitText = [
    minimumInEntry !== null
      ? `Min ${formatMoney(minimumInEntry, amountCurrency)}`
      : minimum.method !== null
        ? `Min ${formatMoney(minimum.method, methodCurrency)}`
        : null,
    maxInEntry !== null ? `Max ${formatMoney(maxInEntry, amountCurrency)}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  /* The rate line under the amount field is for Taka payers only; someone
   * typing dollars is not shown Taka at all. */
  const showRateLine = amountCurrency === "BDT";
  const amountDescribedBy = errors.amount
    ? "deposit-amount-error"
    : [minimumHelp ? "deposit-min-help" : null, showRateLine ? "deposit-amount-help" : null]
        .filter(Boolean)
        .join(" ") || undefined;

  /* First load hands the visitor a preselected method (the old default), but
   * never overrides a choice they already made. */
  useEffect(() => {
    if (methods.length === 0) return;
    setForm((prev) =>
      prev.payment_method_id || prev.method
        ? prev
        : { ...prev, method: methods[0].name, payment_method_id: methods[0].id },
    );
  }, [methods]);

  /* ── interactions ──────────────────────────────────────────────────── */

  const onAmountChange = (value) => {
    const clean = sanitizeAmount(value);
    setErrors((prev) => ({ ...prev, amount: undefined }));
    setForm((prev) => ({ ...prev, amount: clean }));
  };

  /* Switching currency keeps the MONEY the same, not the digits: 1,000 Taka
   * becomes $8.34. Dollars are rounded UP to the cent so exactly 1,000 Taka
   * does not become $8.33 and fall under the dollar minimum. */
  const switchCurrency = (next) => {
    if (next === amountCurrency) return;

    const current = form.amount === "" ? null : Number(form.amount);

    if (current !== null && Number.isFinite(current) && current > 0) {
      const converted =
        next === "BDT"
          ? current * bdtRate
          : Math.ceil((current / bdtRate) * 100 - 1e-9) / 100;

      setForm((prev) => ({ ...prev, amount: String(Number(converted.toFixed(2))) }));
    }

    setAmountCurrency(next);
  };

  const pickMethod = (method) => {
    setErrors((prev) => ({ ...prev, method: undefined }));
    setForm((prev) => ({
      ...prev,
      method: method.name,
      payment_method_id: method.id ?? prev.payment_method_id,
    }));

    /* The amount defaults to the currency the gateway takes: Taka for bKash
     * and Nagad, dollars for crypto. The customer can still type it in
     * either — the switch is right there. The figure is carried over, so
     * the money they were paying does not change underneath them. */
    switchCurrency(method.currency === "USD" ? "USD" : "BDT");
  };

  const focusFirstError = (nextErrors) => {
    const key = FOCUS_ORDER.find((name) => nextErrors[name]);
    const el = key ? document.getElementById(FIELD_IDS[key]) : null;
    if (el && typeof el.focus === "function") el.focus();
  };

  const gotoStep = (n) => {
    if (step === 3) return;
    if (n === 1) {
      setErrors({});
      setStep(1);
    } else if (n === 2 && methodsReady && selectedMethod) {
      setErrors({});
      setStep(2);
    }
  };

  const goNext = () => {
    if (!methodsReady) {
      setErrors({ method: "We couldn't load the payment methods. Refresh the page and try again." });
      return;
    }
    if (!selectedMethod) {
      setErrors({ method: "Select a payment method to continue." });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const goBack = () => {
    setErrors({});
    setStep((current) => Math.max(1, current - 1));
  };

  const validate = () => {
    const next = {};

    if (!methodsReady) {
      next.method = "We couldn't load the payment methods. Refresh the page and try again.";
    } else if (!selectedMethod) {
      next.method = "Select a payment method to continue.";
    }

    if (!creditReady) {
      next.amount = `Enter the amount you're sending in ${amountCurrency === "BDT" ? "Taka" : "dollars"}.`;
    } else if (checkLimits) {
      if (minimumMethod > 0 && paidAmount + 1e-9 < minimumMethod) {
        const shown = minimumHelp || formatMoney(minimumMethod, methodCurrency);
        next.amount = `The minimum deposit for ${selectedMethod?.name} is ${shown}.`;
      } else if (maxLimit !== null && paidAmount > maxLimit) {
        next.amount = `The maximum deposit for ${selectedMethod?.name} is ${formatMoney(maxLimit, methodCurrency)}.`;
      }
    }

    if (wantsCrypto) {
      if (!form.crypto_asset.trim()) next.crypto_asset = "Enter the asset you sent (e.g. USDT).";
      if (!form.crypto_network.trim()) next.crypto_network = "Enter the network you sent on (e.g. TRC20).";
      if (!form.tx_hash.trim()) next.tx_hash = "Paste the transaction hash from your wallet.";
    } else if (!form.transaction_id.trim()) {
      next.transaction_id = "Enter the transaction ID from your payment confirmation.";
    }

    if (!proofFile && !form.proof.trim()) {
      next.proof = "Upload your receipt, or paste a link to it.";
    } else if (proofFile && proofFile.size > PROOF_MAX_KB * 1024) {
      next.proof = `The receipt must be ${Math.round(PROOF_MAX_KB / 1024)} MB or smaller.`;
    }

    return next;
  };

  const onProofChange = (event) => {
    const file = event.target.files?.[0] || null;
    setErrors((prev) => ({ ...prev, proof: undefined }));
    if (file && file.size > PROOF_MAX_KB * 1024) {
      setProofFile(null);
      setErrors((prev) => ({ ...prev, proof: `The receipt must be ${Math.round(PROOF_MAX_KB / 1024)} MB or smaller.` }));
      return;
    }
    setProofFile(file);
  };

  const clearProof = () => {
    setProofFile(null);
    if (proofInputRef.current) proofInputRef.current.value = "";
    setErrors((prev) => ({ ...prev, proof: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    const trim = (value) => String(value ?? "").trim();
    const payload = {
      /* The amount the customer is sending, in the gateway's own currency —
       * 1,000 Taka to a bKash number. The server converts it to the wallet's
       * currency with the same rate it quotes, and credits the result. */
      amount: Number(paidAmount.toFixed(4)),
      paid_amount: Number(paidAmount.toFixed(4)),
      currency: methodCurrency,
      payment_method_id: form.payment_method_id || undefined,
      method: form.method || undefined,
      transaction_id: trim(form.transaction_id) || undefined,
      sender_account: trim(form.sender_account) || undefined,
      tx_hash: trim(form.tx_hash) || undefined,
      crypto_asset: trim(form.crypto_asset) || undefined,
      crypto_network: trim(form.crypto_network) || undefined,
      proof: trim(form.proof) || undefined,
    };

    setSubmitting(true);
    try {
      let body;
      if (proofFile) {
        /* FormData.append() stringifies every value, so an undefined field
         * would arrive as the literal "undefined" — only real values go in. */
        const fd = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          if (value === undefined || value === null || value === "") return;
          fd.append(key, String(value));
        });
        fd.append("proof_file", proofFile);
        body = fd;
      } else {
        body = JSON.stringify(payload);
      }

      const response = await dashboardFetch("/api/wallet/deposit/", {
        method: "POST",
        body,
      });

      const data = response?.data ?? null;
      const label = formatRefId(data?.id) || data?.reference || "your deposit";
      setResult(data);
      setStep(1);
      notify(
        "success",
        `Deposit request ${label} submitted successfully. It's pending review by our admin team. We'll verify your payment and credit your wallet after approval. You can track status from the Deposits page.`
      );

      setForm({
        ...EMPTY_FORM,
        method: selectedMethod?.name || form.method,
        payment_method_id: form.payment_method_id,
      });
      setProofFile(null);
      if (proofInputRef.current) proofInputRef.current.value = "";
      setErrors({});
      load();
    } catch (error) {
      if (error?.status === 401) return;

      /* Server-side field errors land back on the field that caused them. */
      const details = error?.details || {};
      const mapped = {};
      Object.keys(FIELD_IDS).forEach((key) => {
        const value = details[key];
        if (Array.isArray(value) && value.length > 0) mapped[key] = value[0];
      });

      if (Object.keys(mapped).length > 0) {
        setErrors(mapped);
        focusFirstError(mapped);
      } else {
        const message = error.message || "Something went wrong. Please try again.";
        setErrors({ amount: message });
        focusFirstError({ amount: message });
        notify("error", message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const startOver = () => {
    setResult(null);
    setErrors({});
    setStep(1);
  };

  const stepState = (n) => {
    if (n === step) return "is-active";
    if (n < step) return "is-done";
    return "is-todo";
  };

  /* ── view ──────────────────────────────────────────────────────────── */

  return (
    <div className="dash-page">
      <header className="no-hero dash-page-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">Add Funds</h1>
            <p className="no-hero-sub">
              Choose a payment method and add balance to your wallet.
            </p>
            <div className="no-hero-divider" />
          </div>
          <div className="no-hero-actions">
            <Link href="/dashboard/deposits/" className="btn-secondary no-hero-btn no-hero-btn-dark dash-funds-deposits">
              <DepositIcon aria-hidden="true" />
              <span>Deposits</span>
              <ArrowIcon aria-hidden="true" className="dash-funds-deposits-arrow" />
            </Link>
          </div>
        </div>
      </header>

      <section className="dash-stats">
        <article className="dash-stat premium-card stat-balance dash-funds-balance">
          <Image
            src="/assets/Balance.png"
            alt=""
            width={96}
            height={96}
            className="dash-stat-image"
          />
          <p className="dash-stat-label">Balance</p>
          <p className="dash-stat-value">
            {loading && !wallet ? "…" : formatMoney(wallet?.balance ?? 0, wallet?.currency ?? "USD")}
          </p>
        </article>
      </section>

      <div className="dash-wizard">
        <ol className="dash-steps" aria-label="Deposit steps">
          {STEPS.map((definition, index) => {
            const n = index + 1;
            const backable = step !== 3 && n < step;
            return (
              <li key={definition.label} className={`dash-step-item ${stepState(n)}`}>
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
                    <span className="dash-step-label">{definition.label}</span>
                    <span className="dash-step-hint">{definition.hint}</span>
                  </span>
                </button>
                {index < STEPS.length - 1 ? (
                  <span className={`dash-step-line${n < step ? " is-done" : ""}`} aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ol>

        <section className="dash-card premium-card" aria-live="polite">
          {/* ── Step 1 · method ── */}
          {step === 1 ? (
            <div className="dash-step-panel">
              <div className="dash-card-head">
                <h2 className="dash-card-title">How would you like to pay?</h2>
              </div>

              {methodsLoading ? (
                <p className="dash-empty">Loading payment methods…</p>
              ) : (
                <div id="deposit-method-list" tabIndex={-1}>
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {methodOptions.map((method) => {
                      const active =
                        form.method === method.name || form.payment_method_id === method.id;
                      const min = method.min != null && method.min !== "" && Number.isFinite(Number(method.min))
                        ? Number(method.min)
                        : null;
                      const max = method.max != null && method.max !== "" && Number.isFinite(Number(method.max))
                        ? Number(method.max)
                        : null;
                      /* The card advertises the same floor the form enforces:
                       * 1,000 Taka, or its dollar value for a USD method. */
                      const cardCurrency = method.currency || "USD";
                      const methodMinimum = depositMinimums({
                        methodCurrency: cardCurrency,
                        methodMin: min,
                        takaPerUsd: bdtRate,
                      });
                      const cardMin = methodMinimum.method ?? min;
                      const meta = [
                        cardMin !== null || max !== null
                          ? [
                              cardMin !== null ? `Min ${formatMoney(cardMin, cardCurrency)}` : null,
                              max !== null ? `Max ${formatMoney(max, cardCurrency)}` : null,
                            ]
                              .filter(Boolean)
                              .join(" · ")
                          : null,
                        method.processing_time || null,
                      ].filter(Boolean);

                      return (
                        <li key={method.name + (method.id ?? "")} className="list-none">
                          <button
                            type="button"
                            className={`dash-service w-full h-full${active ? " is-selected" : ""}`}
                            aria-pressed={active}
                            onClick={() => pickMethod(method)}
                          >
                            {/* The logo and the name belong together: they
                                are one thing the customer is choosing, so
                                they must not drift apart across the card. */}
                            <span className="dash-service-body">
                              {method.brand?.logo ? (
                                /* The gateway's own logo, so the customer
                                   picks the brand they are about to open on
                                   their phone rather than reading a name. */
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  className="dash-service-logo"
                                  src={method.brand.logo}
                                  alt=""
                                  width="52"
                                  height="30"
                                />
                              ) : null}
                              <span className="dash-service-main">
                                <span className="dash-service-name">{method.name}</span>
                                {meta.length > 0 ? (
                                  <span className="dash-service-meta">
                                    {meta.map((text, metaIndex) => (
                                      <span key={`${metaIndex}-${text}`}>
                                        {metaIndex > 0 ? (
                                          <span className="dash-service-sep"> · </span>
                                        ) : null}
                                        {text}
                                      </span>
                                    ))}
                                  </span>
                                ) : null}
                              </span>
                            </span>
                            <span className="dash-service-side">
                              <span className="dash-service-badges">
                                <span
                                  className={`pg-badge ${active ? "pg-badge-lime" : "pg-badge-slate"}`}
                                >
                                  {active ? "Selected" : "Select"}
                                </span>
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {errors.method ? (
                <p className="pg-help pg-help-error" id="deposit-method-error" role="alert">
                  {errors.method}
                </p>
              ) : null}

              <div className="dash-wizard-foot">
                <span />
                <button type="button" className="btn-primary" onClick={goNext} disabled={methodsLoading}>
                  Continue <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ) : null}

          {/* ── Step 2 · amount, reference, proof ── */}
          {step === 2 ? (
            <form onSubmit={submit} noValidate className="dash-step-panel">
              <div className="dash-card-head">
                <h2 className="dash-card-title">Deposit details</h2>
                <button type="button" className="dash-link" onClick={goBack}>
                  ← Change method
                </button>
              </div>

              <div className="dash-deposit-grid">
                {/* ── The form ── */}
                <div className="dash-deposit-form">
                <p className="dash-selected-service">
                  <span>{selectedMethod?.name}</span>
                  <span className="pg-table-muted">{limitText}</span>
                </p>

                <div className="flex flex-col gap-8">

                <div className="pg-field">
                  <label className="pg-label" htmlFor="deposit-amount">
                    Amount you&rsquo;re sending{" "}
                    {amountCurrency === "BDT" ? "(Taka)" : "(USD)"}{" "}
                    <span aria-hidden="true"> *</span>
                  </label>

                  {/* The customer types in whichever currency they hold; the
                      other side of the pair is worked out live underneath. */}
                  <div className="dash-amount-switch" role="group" aria-label="Amount currency">
                    {["BDT", "USD"].map((code) => (
                      <button
                        key={code}
                        type="button"
                        className={`dash-amount-switch-btn${amountCurrency === code ? " is-active" : ""}`}
                        aria-pressed={amountCurrency === code}
                        onClick={() => switchCurrency(code)}
                      >
                        {code === "BDT" ? "৳ Taka" : "$ USD"}
                      </button>
                    ))}
                  </div>

                  <input
                    id="deposit-amount"
                    className="pg-control"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder={amountCurrency === "BDT" ? "e.g. 1000" : "e.g. 10"}
                    value={amountValue}
                    onChange={(event) => onAmountChange(event.target.value)}
                    aria-invalid={errors.amount ? true : undefined}
                    aria-describedby={amountDescribedBy}
                  />
                  <div className="dash-qty-chips">
                    {chips.map((value) => (
                      <button
                        type="button"
                        key={value}
                        className="dash-qty-chip"
                        onClick={() => onAmountChange(String(value))}
                      >
                        {amountCurrency === "BDT"
                          ? `৳ ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
                          : `$ ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`}
                      </button>
                    ))}
                  </div>
                  {minimumHelp ? (
                    <p className="pg-help" id="deposit-min-help">
                      <strong>Minimum deposit:</strong> {minimumHelp}
                    </p>
                  ) : null}
                  {showRateLine ? (
                    <p className="pg-help" id="deposit-amount-help">
                      {otherAmount !== null ? (
                        <>
                          {`1 USD = ${bdtRate.toFixed(2)} Taka · that is `}
                          <strong>
                            {otherCurrency === "BDT" ? "৳" : "$"}
                            {otherAmount.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </strong>
                        </>
                      ) : (
                        `1 USD = ${bdtRate.toFixed(2)} Taka`
                      )}
                    </p>
                  ) : null}
                  {errors.amount ? (
                    <p className="pg-help pg-help-error" id="deposit-amount-error" role="alert">
                      {errors.amount}
                    </p>
                  ) : null}
                </div>

                <div className="dash-quote" aria-live="polite">
                  {creditReady ? (
                    <>
                      <p className="dash-quote-line">
                        <span>You send</span>
                        <strong>
                          {methodCurrency === "BDT" ? "৳" : "$"}
                          {paidAmount.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </strong>
                      </p>
                      <p className="dash-quote-line dash-quote-sub">
                        <span>You receive</span>
                        <strong>{formatMoney(creditAmount, baseCurrency)}</strong>
                      </p>
                      {methodCurrency !== baseCurrency ? (
                        <p className="dash-quote-note">
                          {`Credited at 1 USD = ${bdtRate.toFixed(2)} Taka`}
                        </p>
                      ) : null}
                    </>
                  ) : (
                    <p className="dash-quote-line dash-quote-idle">Enter an amount above.</p>
                  )}
                </div>



                {!wantsCrypto ? (
                  <TextField
                    id="deposit-transaction"
                    label="Transaction / Reference ID"
                    marker={<span aria-hidden="true"> *</span>}
                    type="text"
                    autoComplete="off"
                    placeholder="e.g. 9FJ2K7QM1X"
                    value={form.transaction_id}
                    onChange={(event) => {
                      setErrors((prev) => ({ ...prev, transaction_id: undefined }));
                      setForm((prev) => ({ ...prev, transaction_id: event.target.value }));
                    }}
                    hint="The ID from your payment confirmation SMS or receipt."
                    error={errors.transaction_id}
                  />
                ) : null}

                {wantsSenderAccount ? (
                  <TextField
                    id="deposit-sender"
                    label="Sender account"
                    marker={<span className="pg-label-optional">(optional)</span>}
                    type="text"
                    autoComplete="off"
                    placeholder="The number or account you paid from"
                    value={form.sender_account}
                    onChange={(event) => {
                      setErrors((prev) => ({ ...prev, sender_account: undefined }));
                      setForm((prev) => ({ ...prev, sender_account: event.target.value }));
                    }}
                    hint={null}
                    error={errors.sender_account}
                  />
                ) : null}

                {wantsCrypto ? (
                  <>
                    <TextField
                      id="deposit-asset"
                      label="Asset"
                      type="text"
                      autoComplete="off"
                      placeholder="e.g. USDT"
                      value={form.crypto_asset}
                      onChange={(event) => {
                        setErrors((prev) => ({ ...prev, crypto_asset: undefined }));
                        setForm((prev) => ({ ...prev, crypto_asset: event.target.value.toUpperCase() }));
                      }}
                      hint={null}
                      error={errors.crypto_asset}
                    />
                    <TextField
                      id="deposit-network"
                      label="Network"
                      type="text"
                      autoComplete="off"
                      placeholder="e.g. TRC20"
                      value={form.crypto_network}
                      onChange={(event) => {
                        setErrors((prev) => ({ ...prev, crypto_network: undefined }));
                        setForm((prev) => ({ ...prev, crypto_network: event.target.value.toUpperCase() }));
                      }}
                      hint="Send on the right network — the wrong one loses the funds."
                      error={errors.crypto_network}
                    />
                    <TextField
                      id="deposit-txhash"
                      label="Transaction hash"
                      type="text"
                      autoComplete="off"
                      placeholder="0x…"
                      value={form.tx_hash}
                      onChange={(event) => {
                        setErrors((prev) => ({ ...prev, tx_hash: undefined }));
                        setForm((prev) => ({ ...prev, tx_hash: event.target.value }));
                      }}
                      hint={null}
                      error={errors.tx_hash}
                    />
                  </>
                ) : null}

                <div className="pg-field" id="deposit-proof" tabIndex={-1}>
                  <label className="pg-label" htmlFor="deposit-proof-file">
                    Receipt screenshot <span aria-hidden="true"> *</span>
                  </label>
                  <label
                    htmlFor="deposit-proof-file"
                    className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed px-4 py-6 text-center transition ${
                      proofFile
                        ? "border-lime/60 bg-lime/[.06]"
                        : "border-white/20 bg-white/[.02] hover:border-mint/50 hover:bg-white/[.04]"
                    }`}
                  >
                    <span className="text-sm font-semibold text-white">
                      {proofFile ? proofFile.name : "Click to upload your receipt"}
                    </span>
                    <span className="text-xs text-muted">
                      {proofFile
                        ? `${Math.max(1, Math.round(proofFile.size / 1024))} KB · click to replace`
                        : "JPEG, PNG, WebP or PDF · up to 5 MB"}
                    </span>
                  </label>
                  <input
                    ref={proofInputRef}
                    id="deposit-proof-file"
                    type="file"
                    className="sr-only"
                    accept={PROOF_ACCEPT}
                    onChange={onProofChange}
                    aria-invalid={errors.proof ? true : undefined}
                    aria-describedby={errors.proof ? "deposit-proof-error" : undefined}
                  />
                  {errors.proof ? (
                    <p className="pg-help pg-help-error" id="deposit-proof-error" role="alert">
                      {errors.proof}
                    </p>
                  ) : null}
                </div>

                <TextField
                  id="deposit-proof-link"
                  label="Proof link"
                  marker={<span className="pg-label-optional">(optional)</span>}
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  placeholder="https://…"
                  value={form.proof}
                  onChange={(event) => {
                    setErrors((prev) => ({ ...prev, proof: undefined }));
                    setForm((prev) => ({ ...prev, proof: event.target.value }));
                  }}
                  hint="Drive, Dropbox or imgur link."
                  error={errors.proof}
                />
              </div>
                </div>

                {/* ── The gateway's own instructions ── */}
                <div className="dash-deposit-aside">
                  <PaymentInstructions
                    method={selectedMethod}
                    amount={paidAmount}
                    currency={methodCurrency}
                  />
                </div>
              </div>

              <div className="dash-wizard-foot">
                <button type="button" className="btn-secondary" onClick={goBack} disabled={submitting}>
                  ← Back
                </button>
                <button className="btn-primary" type="submit" disabled={submitting}>
                  {submitting ? "Submitting…" : "Submit deposit request"}
                </button>
              </div>
            </form>
          ) : null}

          {/* ── Done · confirmation ── */}
          {step === 3 ? null : null}
        </section>
      </div>
    </div>
  );
}
