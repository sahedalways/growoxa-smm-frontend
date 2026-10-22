import { apiFetch, ApiError } from "../../../../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../../../../lib/bff";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    // Try to fetch proof URL/reference; if backend returns file stream, we need to handle
    const result = await apiFetch(`/api/wallet/deposits/${params.id}/proof`, { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/wallet/deposits/[id]/proof]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
