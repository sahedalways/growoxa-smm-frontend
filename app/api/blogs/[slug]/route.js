import { apiFetch, ApiError } from "../../../../lib/server-api";
import { jsonError } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/blogs/{slug} — one post, with its body, passed through. */
export async function GET(request, { params }) {
  const { slug } = await params;

  try {
    const result = await apiFetch(`/blogs/${encodeURIComponent(slug)}`);
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/blogs]", error);
    return jsonError(502, "Could not reach the blog service.");
  }
}
