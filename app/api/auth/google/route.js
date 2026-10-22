import { NextResponse } from "next/server";

import { API_URL } from "../../../../lib/server-api";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/google — start a sign-in with Google.
 *
 * The browser is sent to the panel, because Google's consent screen redirects
 * back to the redirect URI registered in the cloud console — and that URI
 * lives on the panel's domain, not on the site's. The panel signs the
 * customer in and passes them back to the site with a one-time code.
 *
 * `from` says which page the customer should end up on. It is only ever a
 * path on this site: the panel checks it against its own allow-list, so it
 * cannot be used to bounce somebody elsewhere.
 */
export async function GET(request) {
  const url = new URL(request.url);
  const from = url.searchParams.get("from") || "/dashboard/";

  /* The site's own address, taken from the request headers rather than from
   * the request URL: behind a proxy the URL can carry the server's internal
   * address, and the customer would be sent back to the wrong place. */
  const host = request.headers.get("host") || url.host;
  const proto =
    request.headers.get("x-forwarded-proto") ||
    (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");
  const origin = `${proto}://${host}`;

  /* Only a path on this site is ever passed on. */
  const path = from.startsWith("/") && !from.startsWith("//") ? from : "/dashboard/";
  const target = new URL(path, origin).toString();

  const backend = new URL(`${API_URL}/auth/google/redirect`);
  backend.searchParams.set("redirect", target);

  return NextResponse.redirect(backend.toString(), 302);
}
