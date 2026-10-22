import { apiFetch, ApiError } from "../../../../../lib/server-api";
import {
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/tickets/[id]/messages — reply on a ticket. */
export async function POST(request, { params }) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const { id } = await params;

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  try {
    const result = await apiFetch(
      `/api/tickets/${encodeURIComponent(id)}/messages`,
      {
        method: "POST",
        token,
        body: { message: String(body?.message ?? "").trim() },
      },
    );
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/tickets/:id/messages]", error);
    return jsonError(502, "Could not reach the tickets service.");
  }
}
