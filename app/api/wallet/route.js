import { apiFetch, ApiError } from "../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/wallet — balance, recent transactions and the deposit queue. */
export async function GET() {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    const result = await apiFetch("/api/wallet", { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/wallet]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
