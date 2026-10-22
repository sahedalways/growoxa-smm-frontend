import { apiFetch, ApiError } from "../../../../lib/server-api";
import {
  authCookieOptions,
  jsonError,
  originAllowed,
  setAuthToken,
} from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/auth/login — verifies credentials with Laravel, then stores the
 *  issued bearer token in an httpOnly cookie. The token itself is never sent
 *  to the browser. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  const email = String(body?.email ?? "").trim();
  const password = String(body?.password ?? "");

  if (!email || !password) {
    return jsonError(422, "Email and password are required.");
  }

  try {
    const result = await apiFetch("/api/auth/login", {
      method: "POST",
      body: { email, password, device_name: "web" },
    });

    const token = result?.data?.token;
    if (!token) return jsonError(502, "The server did not return a session token.");

    await setAuthToken(token, authCookieOptions({ remember: Boolean(body?.remember) }));

    const { token: _issued, ...user } = result.data;
    return Response.json({ data: user });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/auth/login]", error);
    return jsonError(502, "Could not reach the authentication service.");
  }
}
