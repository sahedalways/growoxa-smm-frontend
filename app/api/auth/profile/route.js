import { apiFetch, ApiError } from "../../../../lib/server-api";
import { getAuthToken, jsonError, originAllowed } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** PUT /api/auth/profile — update the signed-in user's display name. */
export async function PUT(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  const username = String(body?.username ?? "").trim();
  if (!username) return jsonError(422, "A name is required.");

  try {
    const result = await apiFetch("/api/auth/profile", {
      method: "PUT",
      token,
      body: { username },
    });
    // Same rule as /me: never forward token-shaped fields, even nulls.
    const { token: _token, ...user } = result?.data || {};
    return Response.json({ data: user });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/auth/profile]", error);
    return jsonError(502, "Could not reach the authentication service.");
  }
}
