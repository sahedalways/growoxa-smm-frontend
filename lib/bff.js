/* Shared helpers for the dashboard's BFF route handlers (app/api/**).
 *
 * The browser only ever talks to these same-origin routes. The Laravel base
 * URL stays in server env, and the auth token lives in an httpOnly cookie, so
 * neither ever reaches client-side JavaScript (where localStorage tokens are
 * readable by any injected script). */

import { cookies } from "next/headers";

export const AUTH_COOKIE = "pg_auth";

/** HttpOnly cookie options: unreadable from JS, same-site only. */
export function authCookieOptions({ remember = false } = {}) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true",
    path: "/",
    ...(remember ? { maxAge: 60 * 60 * 24 * 30 } : {}),
  };
}

export async function getAuthToken() {
  const store = await cookies();
  return store.get(AUTH_COOKIE)?.value || null;
}

export async function setAuthToken(token, options) {
  const store = await cookies();
  store.set(AUTH_COOKIE, token, options);
}

export async function clearAuthToken() {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
}

/**
 * Same-origin guard for state-changing handlers. Browsers attach `Origin` to
 * cross-site requests, which is exactly what a CSRF attempt looks like;
 * same-origin fetches and server-to-server callers (no Origin) pass through.
 */
export function originAllowed(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export function jsonError(status, message, details) {
  return Response.json(
    { message, ...(details ? { errors: details } : {}) },
    { status },
  );
}
