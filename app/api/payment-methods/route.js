import { apiFetch, ApiError } from "../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/payment-methods — the deposit methods the admin currently
 *  offers (active rows, in display order). Backs the Add funds dropdown and
 *  the deposit-history filter so both are configured from the backend
 *  instead of a hardcoded list. */
export async function GET() {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    const result = await apiFetch("/api/payment-methods", { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/payment-methods]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
