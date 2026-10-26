/* Server-side client for the Laravel API (skyasmm-backend).
 *
 * Imported only by the BFF route handlers under app/api/**, so API_URL and
 * the backend's error shapes stay on the server. Every call is `fetch` with
 * no-store: these are authenticated, per-user reads and a shared cache must
 * never mix two customers' data. */

export const API_URL = (process.env.API_URL || "http://localhost:8000").replace(
  /\/+$/,
  "",
);

export const PUBLIC_API_URL = (
  process.env.PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

/** The Laravel paginator embeds the backend's own origin in `links` URLs.
 *  Rewrite them to same-origin relative paths so the browser never learns
 *  API_URL — the BFF is the only place the backend address may exist. */
export function sanitizePagination(payload) {
  if (!payload || typeof payload !== "object") return payload;

  const relative = (value) =>
    typeof value === "string" ? value.replace(API_URL, "") || null : value;

  if (payload.links && typeof payload.links === "object") {
    payload.links = Object.fromEntries(
      Object.entries(payload.links).map(([key, value]) => [key, relative(value)]),
    );
  }

  const meta = payload.meta;
  if (meta && typeof meta === "object") {
    if (typeof meta.path === "string") meta.path = relative(meta.path);
    if (Array.isArray(meta.links)) {
      meta.links = meta.links.map((item) =>
        item && typeof item === "object" ? { ...item, url: relative(item.url) } : item,
      );
    }
  }

  return payload;
}

/** Used only when the backend sends no usable message of its own. */
const FALLBACK_MESSAGES = {
  401: "Your session has expired. Please log in again.",
  403: "You do not have access to this action.",
  404: "Not found.",
  422: "Please check the form and try again.",
  429: "Too many attempts. Please wait a moment and try again.",
  502: "The service provider is unavailable right now. Please try again shortly.",
};

export async function apiFetch(
  path,
  { method = "GET", body, token, query } = {},
) {
  const url = new URL(API_URL + path);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  /* A FormData body is forwarded as-is so the runtime sets its own multipart
   * content type (boundary included); stringifying it here would send
   * "[object FormData]" and lose every uploaded file. */
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  const res = await fetch(url, {
    method,
    headers: {
      Accept: "application/json",
      ...(body !== undefined && !isFormData ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body:
      body === undefined
        ? undefined
        : isFormData
          ? body
          : JSON.stringify(body),
    cache: "no-store",
  });

  const text = await res.text();
  let payload = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      // Non-JSON error body: fall through to the status-based message.
    }
  }

  if (!res.ok) {
    const message =
      (typeof payload?.message === "string" && payload.message) ||
      (typeof payload?.error === "string" && payload.error) ||
      FALLBACK_MESSAGES[res.status] ||
      "Something went wrong. Please try again.";

    throw new ApiError(res.status, message, payload?.errors ?? null);
  }

  return payload;
}
