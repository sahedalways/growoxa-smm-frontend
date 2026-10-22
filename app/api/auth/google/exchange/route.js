import { apiFetch, ApiError } from "../../../../../lib/server-api";
import {
  authCookieOptions,
  jsonError,
  originAllowed,
  setAuthToken,
} from "../../../../../lib/bff";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/google/exchange — swap the one-time code for the token.
 *
 * The panel hands the site a single-use code after a Google sign-in. This
 * route redeems it on the server and puts the resulting token straight into
 * the httpOnly cookie, so the credential never reaches the browser's
 * JavaScript or its address bar.
 */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  const code = String(body?.code ?? "").trim();

  if (!code) return jsonError(400, "Missing sign-in code.");

  try {
    const result = await apiFetch("/api/auth/google/exchange", {
      method: "POST",
      body: { code },
    });

    const token = result?.data?.token;

    if (typeof token !== "string" || token === "") {
      return jsonError(502, "The sign-in could not be completed.");
    }

    await setAuthToken(token, authCookieOptions({ remember: true }));

    return Response.json({ data: { ok: true } });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/auth/google/exchange]", error);
    return jsonError(502, "The sign-in could not be completed.");
  }
}
