import { apiFetch, ApiError, sanitizePagination } from "../../../lib/server-api";
import {
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../lib/bff";

export const dynamic = "force-dynamic";

/** GET /api/orders?status=&page=&per_page= — the signed-in user's orders. */
export async function GET(request) {
  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const params = new URL(request.url).searchParams;

  try {
    const result = await apiFetch("/api/orders", {
      token,
      query: {
        status: params.get("status") || undefined,
        page: params.get("page") || undefined,
        per_page: params.get("per_page") || undefined,
      },
    });
    return Response.json(sanitizePagination(result));
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/orders]", error);
    return jsonError(502, "Could not reach the orders service.");
  }
}

/** POST /api/orders — place an order. Pricing is computed server-side by the
 *  backend; the client's numbers are never trusted with the charge. */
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

  const serviceId = Number.parseInt(body?.service_id, 10);
  const link = String(body?.link ?? "").trim();
  const quantity = Number.parseInt(body?.quantity, 10);

  if (!Number.isInteger(serviceId) || serviceId < 1) {
    return jsonError(422, "Pick a service first.");
  }
  if (!link) {
    return jsonError(422, "A target link is required.", {
      link: ["A target link is required."],
    });
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    return jsonError(422, "Enter a quantity.", {
      quantity: ["The quantity must be at least 1."],
    });
  }

  const extra = {};
  if (typeof body?.comments === "string" && body.comments.trim()) {
    extra.comments = body.comments.trim();
  }
  if (typeof body?.usernames === "string" && body.usernames.trim()) {
    extra.usernames = body.usernames.trim();
  }
  const runs = Number.parseInt(body?.runs, 10);
  if (Number.isInteger(runs) && runs > 0) extra.runs = runs;
  const interval = Number.parseInt(body?.interval, 10);
  if (Number.isInteger(interval) && interval > 0) extra.interval = interval;
  const answerNumber = Number.parseInt(body?.answer_number, 10);
  if (Number.isInteger(answerNumber) && answerNumber > 0) {
    extra.answer_number = answerNumber;
  }

  try {
    const result = await apiFetch("/api/orders", {
      method: "POST",
      token,
      body: { service_id: serviceId, link, quantity, ...extra },
    });
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/orders] place:", error);
    return jsonError(502, "Could not reach the orders service.");
  }
}
