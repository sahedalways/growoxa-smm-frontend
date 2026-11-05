/* Client-side helper for the dashboard pages: calls the same-origin BFF
 * routes (app/api/**) and normalises errors. A 401 means the cookie is gone
 * or the token was revoked — send the visitor back to login once. */

export class ApiClientError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.details = details;
  }
}

/* Reads are safe to repeat, so a transient 5xx on a GET is retried a couple of
 * times before the page shows an error. Writes are never retried. */
const READ_RETRY_DELAYS_MS = [400, 1000];

export async function dashboardFetch(path, options = {}) {
  /* FormData bodies need the browser's own multipart content type (with its
   * boundary); setting the JSON header here would make the API unable to read
   * the uploaded file. */
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  const isRead = !options.method || options.method.toUpperCase() === "GET";

  const send = () =>
    fetch(path, {
      ...options,
      headers: {
        Accept: "application/json",
        ...(options.body && !isFormData ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {}),
      },
      cache: "no-store",
    });

  let res = await send();
  for (const delay of isRead ? READ_RETRY_DELAYS_MS : []) {
    if (res.status < 500) break;
    await new Promise((resolve) => setTimeout(resolve, delay));
    res = await send();
  }

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    // Empty or non-JSON body; status handling below still applies.
  }

  if (res.status === 401 && typeof window !== "undefined") {
    const next = encodeURIComponent(
      window.location.pathname + window.location.search,
    );
    window.location.replace(`/login/?next=${next}`);
    throw new ApiClientError(401, "Your session has expired.");
  }

  if (!res.ok) {
    throw new ApiClientError(
      res.status,
      payload?.message || "Something went wrong. Please try again.",
      payload?.errors || null,
    );
  }

  return payload;
}

/** First validation message Laravel sent for `field`, if any. */
export function fieldError(error, field) {
  const details = error?.details;
  const value = details?.[field];
  if (Array.isArray(value) && value.length > 0) return value[0];
  return null;
}

/* Global notice channel: any page announces a submit result here and the
 * dashboard shell renders it in one shared modal (see DashboardShell). */
export function notify(tone, message) {
  if (typeof window === "undefined" || !message) return;
  window.dispatchEvent(
    new CustomEvent("dash:notice", {
      detail: { tone: tone === "error" ? "error" : "success", message: String(message) },
    }),
  );
}

/** Reference ids render zero-padded: 47 → "#00047". */
export function formatRefId(id) {
  const raw = String(id ?? "").trim();
  if (!/^\d+$/.test(raw)) return raw ? `#${raw}` : "";
  return `#${raw.padStart(5, "0")}`;
}

/** "0" → "$0.00", "8.9" → "$8.90". Amount strings from the API, display only. */
export function formatMoney(amount, currency = "USD") {
  const value = Number(amount);
  if (!Number.isFinite(value)) return `${amount} ${currency}`;
  const symbol = currency === "USD" ? "$" : currency === "BDT" ? "\u09F3" : "";
  return `${symbol}${value.toFixed(2)}`;
}

/** Provider rates can be tinier than two decimals; keep them readable. */
export function formatRate(rate) {
  const value = Number(rate);
  if (!Number.isFinite(value) || value <= 0) return String(rate);
  return `$${value < 0.01 ? String(value) : value.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}`;
}

export function formatDateTime(iso) {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
