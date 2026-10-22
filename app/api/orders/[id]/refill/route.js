import { apiFetch, ApiError } from "../../../../../lib/server-api";
import {
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/orders/[id]/refill — request a refill from the provider. */
export async function POST(request, { params }) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const { id } = await params;

  try {
    const result = await apiFetch(`/api/orders/${encodeURIComponent(id)}/refill`, {
      method: "POST",
      token,
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/orders/:id/refill]", error);
    return jsonError(502, "Could not reach the orders service.");
  }
}
