import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/testimonials — the customer reviews the site shows. */
export async function GET() {
  try {
    const result = await apiFetch("/testimonials");
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/testimonials]", error);
    return jsonError(502, "Could not reach the testimonials service.");
  }
}
