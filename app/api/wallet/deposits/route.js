import { apiFetch, ApiError } from "../../../../lib/server-api";
import { getAuthToken, jsonError, originAllowed } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  try {
    const searchParams = new URL(request.url).searchParams.toString();
    const result = await apiFetch(`/api/wallet/deposits${searchParams ? `?${searchParams}` : ""}`, { token });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/wallet/deposits]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
