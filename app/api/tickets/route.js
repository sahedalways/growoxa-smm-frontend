import { apiFetch, ApiError } from "../../../lib/server-api";
import {
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/tickets — the signed-in user's support tickets. */
export async function GET(request) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/api/tickets", {
      token,
      query: { status: params.get("status") || undefined },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/tickets]", error);
    return jsonError(502, "Could not reach the tickets service.");
  }
}

/** POST /api/tickets — open a support ticket. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  try {
    const result = await apiFetch("/api/tickets", {
      method: "POST",
      token,
      body: {
        subject: String(body?.subject ?? "").trim(),
        message: String(body?.message ?? "").trim(),
        priority: body?.priority || undefined,
      },
    });
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/tickets] create:", error);
    return jsonError(502, "Could not reach the tickets service.");
  }
}
