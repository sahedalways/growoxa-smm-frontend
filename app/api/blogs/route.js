import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/blogs?per_page=&page= — the blog directory, straight from the
 *  panel. Public data, so no auth needed. */
export async function GET(request) {
  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/blogs", {
      query: {
        per_page: params.get("per_page") || undefined,
        page: params.get("page") || undefined,
      },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/blogs]", error);
    return jsonError(502, "Could not reach the blog service.");
  }
}
