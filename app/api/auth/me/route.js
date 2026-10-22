import { apiFetch, ApiError } from "../../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/auth/me — the signed-in user behind the cookie. */
export async function GET() {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    const result = await apiFetch("/api/auth/me", { token });
    // Never forward token-shaped fields, even nulls — the cookie is the only
    // place a session credential may appear.
    const { token: _token, ...user } = result?.data || {};
    return Response.json({ data: user });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/auth/me]", error);
    return jsonError(502, "Could not reach the authentication service.");
  }
}
