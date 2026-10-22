import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/pages — the pages written in the admin, with their body. */
export async function GET(request) {
  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/pages", {
      query: {
        slug: params.get("slug") || undefined,
        category: params.get("category") || undefined,
        limit: params.get("limit") || undefined,
      },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/pages]", error);
    return jsonError(502, "Could not reach the pages service.");
  }
}
