import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/services?category=&platform=&search=&limit=&page=&per_page= — the
 *  order-form catalogue. Public data (the same rows are on the marketing
 *  site), so no auth needed. */
export async function GET(request) {
  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/api/services", {
      query: {
        category: params.get("category") || undefined,
        platform: params.get("platform") || undefined,
        search: params.get("search") || undefined,
        limit: params.get("limit") || undefined,
        page: params.get("page") || undefined,
        per_page: params.get("per_page") || undefined,
        id: params.get("id") || undefined,
        sort: params.get("sort") || undefined,
      },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/services]", error);
    return jsonError(502, "Could not reach the catalogue service.");
  }
}
