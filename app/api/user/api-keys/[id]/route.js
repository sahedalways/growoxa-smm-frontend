import { apiFetch, ApiError } from "../../../../../lib/server-api";
import {
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../../../lib/bff";

export const dynamic = "force-dynamic";

/** DELETE /api/user/api-keys/[id] — revoke a key for good. */
export async function DELETE(request, { params }) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const { id } = await params;

  try {
    const result = await apiFetch(
      `/api/user/api-keys/${encodeURIComponent(id)}`,
      { method: "DELETE", token },
    );
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/user/api-keys/:id]", error);
    return jsonError(502, "Could not reach the API keys service.");
  }
}
