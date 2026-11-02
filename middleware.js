import { NextResponse } from "next/server";

/* Route protection for the customer dashboard.
 *
 * Presence of the auth cookie is the gate here, not validity: a revoked or
 * expired token fails fast at the first BFF call (401), which redirects to
 * login. Keeping middleware cheap avoids a database round trip on every
 * navigation. */

const AUTH_COOKIE = "pg_auth";

/* The panel's own address, used to read the maintenance switch. */
const API_URL = (process.env.API_URL || "http://localhost:8000").replace(/\/+$/, "");

/* How long the maintenance switch is cached for. The notice can be a minute
 * late without anyone noticing, and turning maintenance off is picked up
 * quickly. */
const MAINTENANCE_REVALIDATE = 15;

/** Whether the site is closed for maintenance. */
async function maintenanceOn() {
  try {
    const res = await fetch(`${API_URL}/api/settings`, {
      headers: { Accept: "application/json" },
      next: { revalidate: MAINTENANCE_REVALIDATE },
    });

    if (!res.ok) return false;

    const json = await res.json();
    return String(json?.data?.maintenance_mode ?? "0") === "1";
  } catch {
    // The panel being unreachable must not take the site down.
    return false;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get(AUTH_COOKIE)?.value);
  const previewBypass =
    process.env.NODE_ENV === "development" &&
    Boolean(process.env.PREVIEW_DEMO_TOKEN);

  /* While the site is closed, every public page shows the notice. The
   * dashboard keeps working so staff can still order. */
  if (
    !pathname.startsWith("/dashboard") &&
    !pathname.startsWith("/maintenance") &&
    !pathname.startsWith("/_next")
  ) {
    if (await maintenanceOn()) {
      return NextResponse.rewrite(new URL("/maintenance/", request.url));
    }
  }

  if (pathname.startsWith("/dashboard") && !hasSession && !previewBypass) {
    const url = new URL("/login/", request.url);
    // Keep the query string so a deep link like
    // /dashboard/new-order/?service=42 still lands on the right step after
    // signing in.
    url.searchParams.set(
      "next",
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
    );
    return NextResponse.redirect(url);
  }

  if (
    (pathname === "/login" ||
      pathname === "/login/" ||
      pathname === "/register" ||
      pathname === "/register/") &&
    hasSession
  ) {
    const nextParam = request.nextUrl.searchParams.get("next");
    const target =
      nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
        ? nextParam
        : "/dashboard/";
    return NextResponse.redirect(new URL(target, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/login",
    "/login/",
    "/register",
    "/register/",
    "/((?!_next/static|_next/image|api).*)",
  ],
};
