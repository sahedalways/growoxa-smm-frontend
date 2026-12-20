/* Charge & quantity-limit helpers for the New Order page.
 *
 * Pricing rule (all service types, no per-type prices):
 *   charge = rate × quantity ÷ 1000        (rate is per 1,000 units)
 *
 * The server quote (/api/quote/) is the source of truth; calcCharge() is
 * only the instant estimate shown before the quote arrives or when the
 * quote request fails. Display formatting never rounds a non-zero charge
 * to $0.00: values with meaningful digits past 2 decimals show up to 4.
 */

const MAX_CHARGE_DECIMALS = 6;

/** charge = rate × quantity ÷ 1000, rounded to 6 decimals to kill float drift. */
export function calcCharge(rate, quantity) {
  const r = Number(rate);
  const q = Number(quantity);
  if (!Number.isFinite(r) || !Number.isFinite(q) || q <= 0) return null;
  if (r < 0) return null;
  return Math.round(r * q * 1000) / 1e6;
}

/** Currency symbol for the codes the panel uses. */
export function chargeSymbol(currency = "USD") {
  return currency === "USD" ? "$" : currency === "BDT" ? "৳" : "";
}

/** Format a charge: at least 2 decimals, up to 4 when digits beyond 2 matter. */
export function formatCharge(value, currency = "USD") {
  const num = Number(value);
  const symbol = chargeSymbol(currency);
  if (!Number.isFinite(num)) return `${value} ${currency}`;
  if (num === 0) return `${symbol}0.00`;
  const rounded2 = Math.round(num * 100) / 100;
  if (Math.abs(rounded2 - num) < 1e-9) return `${symbol}${num.toFixed(2)}`;
  // Meaningful digits beyond 2 decimals: show up to 4 (e.g. 0.015, 0.0035),
  // never collapsing a non-zero charge to $0.00.
  const rounded4 = Math.round(num * 1e4) / 1e4;
  if (rounded4 > 0) {
    const trimmed = rounded4.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
    return `${symbol}${trimmed}`;
  }
  const trimmed = num.toFixed(MAX_CHARGE_DECIMALS).replace(/0+$/, "").replace(/\.$/, "");
  return `${symbol}${trimmed}`;
}

/** "$x per 1000" rate label formatting (same rate value as the charge). */
export function formatRatePer1k(rate) {
  const value = Number(rate);
  if (!Number.isFinite(value) || value < 0) return String(rate ?? "—");
  if (value === 0) return "$0.00";
  if (value < 0.01) return `$${value.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}`;
  if (value < 1) return `$${value.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}`;
  return `$${value.toFixed(2)}`;
}

/* Quantity bounds for a service: min falls back to 100 when missing/0,
 * max of missing/0 means "no upper limit" (null). */
export function quantityBounds(service) {
  if (!service) return { min: null, max: null };
  const rawMin = Number(service.min);
  const rawMax = Number(service.max);
  return {
    min: Number.isFinite(rawMin) && rawMin > 0 ? Math.trunc(rawMin) : 100,
    max: Number.isFinite(rawMax) && rawMax > 0 ? Math.trunc(rawMax) : null,
  };
}

export function quantityInRange(quantity, service) {
  const q = Number(quantity);
  if (!service || !Number.isInteger(q)) return false;
  const { min, max } = quantityBounds(service);
  return q >= min && (max === null || q <= max);
}

/** "Quantity must be between {min} and {max}." — max omitted when unlimited. */
export function quantityRangeMessage(service) {
  const { min, max } = quantityBounds(service);
  if (min == null) return "Quantity must be between the service minimum and maximum.";
  const fmt = (n) => n.toLocaleString("en-US");
  return max === null
    ? `Quantity must be between ${fmt(min)} and a maximum with no limit.`
    : `Quantity must be between ${fmt(min)} and ${fmt(max)}.`;
}
