import { apiFetch, ApiError } from "../../../../lib/server-api";
import { getAuthToken, jsonError, originAllowed } from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** PUT /api/auth/password — change the signed-in user's password. */
export async function PUT(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();
  if (!token) return jsonError(401, "Unauthenticated.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  const currentPassword = String(body?.current_password ?? "");
  const password = String(body?.password ?? "");
  const passwordConfirmation = String(body?.password_confirmation ?? "");

  if (!currentPassword || !password) {
    return jsonError(422, "Your current password and a new password are required.");
  }

  try {
    const result = await apiFetch("/api/auth/password", {
      method: "PUT",
      token,
      body: {
        current_password: currentPassword,
        password,
        password_confirmation: passwordConfirmation || password,
      },
    });
    return Response.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/auth/password]", error);
    return jsonError(502, "Could not reach the authentication service.");
  }
}
