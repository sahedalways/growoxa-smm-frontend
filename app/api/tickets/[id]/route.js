import { apiFetch, ApiError } from "../../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/tickets/[id] — one ticket with its thread, owner-scoped by the
 *  backend. */
export async function GET(request, { params }) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const { id } = await params;

  try {
    const result = await apiFetch(`/api/tickets/${encodeURIComponent(id)}`, { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/tickets/:id]", error);
    return jsonError(502, "Could not reach the tickets service.");
  }
}
