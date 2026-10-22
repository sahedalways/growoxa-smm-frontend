"use client";

import { useState } from "react";

/* The right-hand panel of the Add funds form.
 *
 * A customer about to send money to an unfamiliar number is the moment a
 * payment panel is most likely to lose them — and the moment a scammer most
 * likely tries to step in. So this panel shows the gateway the way the
 * gateway itself would: its own official logo, the account to pay, the
 * official paying process in the order the app asks for it, and a link to the
 * gateway's own website so the customer can confirm the process without
 * taking our word for it.
 *
 * Every account number is copyable: a customer paying on their phone should
 * never have to type a 13-digit account by hand.
 *
 * Everything here comes from the backend — the brand, the recipient details
 * and the steps are all read from the payment method, so an admin controls
 * what a customer sees from Admin → Payment methods. */

const BRAND_FALLBACK = {
  name: "",
  colour: "#47DFA0",
  logo: "",
  official_url: "",
  help_url: "",
  app_name: "",
  steps: [],
};

/** `**bold**` inside a step, rendered as strong text. */
function renderStep(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g).filter(Boolean);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <span key={index}>{part}</span>;
  });
}

/**
 * Everywhere the customer can send the money, as a flat list of copyable
 * values.
 *
 * A wallet method may accept several asset/network pairs, and each one is a
 * real destination — so every one of them is listed, with its network, and
 * never merged into a single ambiguous address.
 */
function accountRows(details, type) {
  if (!details || typeof details !== "object") return [];

  const rows = [];

  /* A wallet method shows the number and nothing else: a bKash or Nagad
   * payment needs the number, and the app shows the recipient masked
   * anyway. A bank transfer is different — the account has to be paid under
   * the right name, so the holder and the branch are shown there. */
  const isBank = type === "bank";

  if (details.account_number) {
    rows.push({
      key: "account",
      label: isBank ? "Account number" : "Recipient number",
      value: String(details.account_number),
      hint: isBank ? details.account_holder || null : null,
    });

    if (details.routing_number) {
      rows.push({
        key: "routing",
        label: "Routing number",
        value: String(details.routing_number),
        hint: details.branch || null,
      });
    }

    if (details.swift) {
      rows.push({
        key: "swift",
        label: "SWIFT code",
        value: String(details.swift),
        hint: "International transfers",
      });
    }

    if (details.branch) {
      rows.push({
        key: "branch",
        label: "Branch",
        value: String(details.branch),
        hint: details.bank_name || null,
      });
    }
  }

  if (Array.isArray(details.wallets)) {
    details.wallets
      .filter((wallet) => wallet && wallet.address)
      .forEach((wallet, index) => {
        rows.push({
          key: `wallet-${index}`,
          label: "Wallet address",
          value: String(wallet.address),
          hint: [wallet.asset, wallet.network].filter(Boolean).join(" · ") || null,
        });
      });
  }

  return rows;
}

/** A single account value, with a copy button. */
function AccountRow({ row }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let done = false;

    /* The modern clipboard API first. It is refused when the page is not
     * focused or the browser blocks it, so the older selection trick is
     * tried as well rather than the customer being left with nothing. */
    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(row.value);
        done = true;
      } catch {
        done = false;
      }
    }

    if (!done) {
      try {
        const field = document.createElement("textarea");
        field.value = row.value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "-1000px";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        field.setSelectionRange(0, row.value.length);
        done = document.execCommand("copy");
        document.body.removeChild(field);
      } catch {
        done = false;
      }
    }

    setCopied(done);

    if (done) {
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="pay-guide-row">
      <div className="pay-guide-row-text">
        <p className="pay-guide-recipient-label">{row.label}</p>
        <p className="pay-guide-recipient-value">{row.value}</p>
        {row.hint ? (
          <p className="pay-guide-recipient-meta">{row.hint}</p>
        ) : null}
      </div>
      <button
        type="button"
        className="pay-guide-copy"
        onClick={copy}
        aria-label={`Copy the ${row.label.toLowerCase()}`}
        title={`Copy the ${row.label.toLowerCase()}`}
      >
        {copied ? (
          <>
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
              <path
                d="m4.5 10.5 3.5 3.5 7.5-8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
              <rect x="7" y="7" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M13 4.5H6A1.5 1.5 0 0 0 4.5 6v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Copy
          </>
        )}
      </button>
    </div>
  );
}

export default function PaymentInstructions({ method, amount, currency }) {
  const brand = { ...BRAND_FALLBACK, ...(method?.brand || {}) };
  const details = method?.details || {};
  const rows = accountRows(details, method?.type);
  const steps = Array.isArray(brand.steps) ? brand.steps : [];

  const colour = brand.colour || BRAND_FALLBACK.colour;
  const name = brand.name || method?.name || "This method";

  return (
    <aside
      className="pay-guide"
      style={{ "--pay-colour": colour }}
      aria-label="How to pay"
    >
      <header className="pay-guide-head">
        {brand.logo ? (
          /* The gateway's own logo, straight from the brand. */
          // eslint-disable-next-line @next/next/no-img-element
          <img className="pay-guide-logo" src={brand.logo} alt={name} />
        ) : (
          <span className="pay-guide-mark" aria-hidden="true">
            <span className="pay-guide-initial">
              {name.charAt(0).toUpperCase()}
            </span>
          </span>
        )}
      </header>

      <div className="pay-guide-headings">
        <p className="pay-guide-eyebrow">
          Pay with
          {details.payment_type_label ? ` · ${details.payment_type_label}` : ""}
        </p>
        <p className="pay-guide-name">{name}</p>
        {brand.app_name ? (
          <p className="pay-guide-app">Open the {brand.app_name}</p>
        ) : null}
      </div>

      {amount !== null && amount !== undefined && amount !== "" ? (
        <p className="pay-guide-amount">
          <span>Send</span>
          <strong>
            {currency === "BDT" ? "৳" : "$"}
            {Number(amount).toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </strong>
        </p>
      ) : null}

      {rows.length > 0 ? (
        <div className="pay-guide-rows">
          {rows.map((row) => (
            <AccountRow key={row.key} row={row} />
          ))}
        </div>
      ) : null}

      {method?.instructions ? (
        <p className="pay-guide-note">{method.instructions}</p>
      ) : null}

      {steps.length > 0 ? (
        <div className="pay-guide-steps">
          <p className="pay-guide-steps-title">The official process</p>
          <ol className="pay-guide-steps-list">
            {steps.map((step, index) => (
              <li key={index}>
                <span className="pay-guide-step-index" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="pay-guide-step-text">{renderStep(step)}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <footer className="pay-guide-foot">
        {brand.official_url ? (
          <a
            className="pay-guide-link"
            href={brand.official_url}
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            {name} official site
            <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {brand.help_url ? (
          <a
            className="pay-guide-link"
            href={brand.help_url}
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            Need help with {name}?
            <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        <p className="pay-guide-trust">
          Pay only through the {brand.app_name || "official app"}. We only match
          a deposit by the reference it carries, so send the exact amount shown
          above.
        </p>
      </footer>
    </aside>
  );
}
