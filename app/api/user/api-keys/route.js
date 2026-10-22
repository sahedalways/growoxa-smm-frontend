import { apiFetch, ApiError } from "../../../../lib/server-api";
import {
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/user/api-keys — the signed-in user's API keys. */
export async function GET() {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    const result = await apiFetch("/api/user/api-keys", { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/user/api-keys]", error);
    return jsonError(502, "Could not reach the API keys service.");
  }
}

/** POST /api/user/api-keys — issue a new key. The plaintext comes back
 *  once, at creation time only. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  try {
    const result = await apiFetch("/api/user/api-keys", {
      method: "POST",
      token,
      body: { name: String(body?.name ?? "").trim() },
    });
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/user/api-keys] create:", error);
    return jsonError(502, "Could not reach the API keys service.");
  }
}
