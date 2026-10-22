import { NextResponse } from "next/server";

import { apiFetch, ApiError } from "../../../../../lib/server-api";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/google/callback — where Google sends the customer back.
 *
 * This is the address registered in the Google cloud console, and it lives
 * on the SITE's domain, so the panel's own address never has to be exposed
 * and the customer stays on one domain throughout.
 *
 * The authorisation code is forwarded to the panel over the
 * server-to-server channel, which exchanges it with Google, signs the
 * customer in and answers with a one-time code. The browser is then sent to
 * the site's own landing page with that one-time code, which redeems it for
 * the session cookie.
 */
export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");

  const host = request.headers.get("host") || url.host;
  const proto =
    request.headers.get("x-forwarded-proto") ||
    (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");
  const origin = `${proto}://${host}`;

  const back = (reason) =>
    NextResponse.redirect(`${origin}/login/?error=${encodeURIComponent(reason)}`, 302);

  if (error) return back("google-failed");
  if (!code || !state) return back("google-missing-code");

  try {
    const result = await apiFetch("/api/auth/google/complete", {
      method: "POST",
      body: { code, state },
    });

    const oneTime = result?.data?.code;

    if (typeof oneTime !== "string" || oneTime === "") {
      return back("google-failed");
    }

    /* The path the customer was heading for before they signed in, so a
     * deep link survives the round trip. */
    const to = result?.data?.to;
    const target =
      typeof to === "string" && to.startsWith("/") && !to.startsWith("//")
        ? to
        : "/dashboard/";

    return NextResponse.redirect(
      `${origin}/login/google/callback/?code=${encodeURIComponent(oneTime)}&to=${encodeURIComponent(target)}`,
      302,
    );
  } catch (err) {
    if (err instanceof ApiError) {
      return back(err.status === 410 ? "google-state" : "google-failed");
    }
    console.error("[api/auth/google/callback]", err);
    return back("google-failed");
  }
}
