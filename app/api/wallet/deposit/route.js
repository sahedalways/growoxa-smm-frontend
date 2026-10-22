import { apiFetch, ApiError } from "../../../../lib/server-api";
import { getAuthToken, jsonError, originAllowed } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  const contentType = request.headers.get("content-type") || "";

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const result = await apiFetch("/api/deposits", {
        method: "POST",
        token,
        body: formData,
      });
      return Response.json(result, { status: 201 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonError(400, "Invalid request body.");
    }

    const amount = Number(body?.amount);

    if (!Number.isFinite(amount) || amount < 1) {
      return jsonError(422, "Enter an amount of at least 1.", {
        amount: ["The amount must be at least 1."],
      });
    }

    const result = await apiFetch("/api/deposits", {
      method: "POST",
      token,
      body: {
        payment_method_id: body?.payment_method_id,
        amount,
        method: String(body?.method ?? "").trim() || undefined,
        transaction_id: String(body?.transaction_id ?? "").trim() || undefined,
        sender_account: String(body?.sender_account ?? "").trim() || undefined,
        tx_hash: String(body?.tx_hash ?? "").trim() || undefined,
        crypto_asset: String(body?.crypto_asset ?? "").trim() || undefined,
        crypto_network: String(body?.crypto_network ?? "").trim() || undefined,
        proof: String(body?.proof ?? "").trim() || undefined,
        currency: String(body?.currency ?? "").trim() || undefined,
        paid_amount: body?.paid_amount,
      },
    });
    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/wallet/deposit]", error);
    return jsonError(502, "Could not reach the wallet service.");
  }
}
