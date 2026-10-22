import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/service-platforms?limit=10 — the catalogue grouped by platform.
 *
 *  The raw category names are decorated and number in the hundreds, so the
 *  backend groups them under the platform they belong to ("Instagram",
 *  "YouTube", …) and this route passes that directory through unchanged. */
export async function GET(request) {
  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/api/service-platforms", {
      query: {
        limit: params.get("limit") || undefined,
      },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/service-platforms]", error);
    return jsonError(502, "Could not reach the catalogue service.");
  }
}
