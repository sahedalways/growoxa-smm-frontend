import { apiFetch, ApiError, sanitizePagination } from "../../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/wallet/transactions — paginated ledger with search. */
export async function GET(request) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/api/wallet/transactions", {
      token,
      query: {
        search: params.get("search") || undefined,
        page: params.get("page") || undefined,
        per_page: params.get("per_page") || undefined,
      },
    });
    return Response.json(sanitizePagination(result));
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/wallet/transactions]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
