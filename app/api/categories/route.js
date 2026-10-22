import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/categories — service categories from the public marketing API,
 *  passed through so the dashboard needs only one origin. */
export async function GET() {
  try {
    const result = await apiFetch("/services/categories");
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/categories]", error);
    return jsonError(502, "Could not reach the catalogue service.");
  }
}
