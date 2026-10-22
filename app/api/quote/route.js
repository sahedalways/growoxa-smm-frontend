import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError, originAllowed } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/quote — server-side price preview (nothing is persisted). The
 *  same rate and quantity rules as a real order are applied here, so the
 *  figure the form shows and the figure the wallet is charged cannot drift. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  const serviceId = Number.parseInt(body?.service_id, 10);
  const quantity = Number.parseInt(body?.quantity, 10);

  if (!Number.isInteger(serviceId) || serviceId < 1) {
    return jsonError(422, "Pick a service first.");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    return jsonError(422, "Enter a quantity.", {
      quantity: ["The quantity must be at least 1."],
    });
  }

  try {
    const result = await apiFetch("/api/services/quote", {
      method: "POST",
      body: { service_id: serviceId, quantity },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/quote]", error);
    return jsonError(502, "Could not reach the pricing service.");
  }
}
