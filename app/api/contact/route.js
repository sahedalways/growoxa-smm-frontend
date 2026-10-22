import { apiFetch, ApiError } from "../../../lib/server-api";
import { jsonError, originAllowed } from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/contact — the marketing contact form. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  try {
    const result = await apiFetch("/api/contact", { method: "POST", body });
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/contact]", error);
    return jsonError(502, "Could not reach the support service.");
  }
}
