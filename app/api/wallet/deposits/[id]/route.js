import { apiFetch, ApiError } from "../../../../../lib/server-api";
import { getAuthToken, jsonError } from "../../../../../lib/bff";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    const result = await apiFetch(`/api/wallet/deposits/${params.id}`, { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/wallet/deposits/[id]]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
