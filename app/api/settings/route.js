import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/settings — public branding / site configuration (site name, logo,
 *  footer text and the footer credit) from Admin → Settings, passed through so
 *  the storefront needs only one origin. */
export async function GET() {
  try {
    const result = await apiFetch("/api/settings");
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/settings]", error);
    return jsonError(502, "Could not reach the settings service.");
  }
}
