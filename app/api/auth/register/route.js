import { apiFetch, ApiError } from "../../../../lib/server-api";
import {
  authCookieOptions,
  jsonError,
  originAllowed,
  setAuthToken,
} from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/auth/register — creates the account, then signs it in the same
 *  way as login: token into an httpOnly cookie, never into page JS. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid request body.");
  }

  const username = String(body?.username ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const password = String(body?.password ?? "");
  const confirmation = String(body?.password_confirmation ?? password);

  if (!username || !email || !password) {
    return jsonError(422, "Username, email and password are required.");
  }

  if (password !== confirmation) {
    return jsonError(422, "Passwords do not match.", {
      password_confirmation: ["Passwords do not match."],
    });
  }

  try {
    const result = await apiFetch("/api/auth/register", {
      method: "POST",
      body: {
        username,
        email,
        password,
        password_confirmation: confirmation,
        device_name: "web",
      },
    });

    const token = result?.data?.token;
    if (!token) return jsonError(502, "The server did not return a session token.");

    await setAuthToken(token, authCookieOptions({ remember: true }));

    const { token: _issued, ...user } = result.data;
    return Response.json({ data: user }, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return jsonError(error.status, error.message, error.details);
    }
    console.error("[api/auth/register]", error);
    return jsonError(502, "Could not reach the authentication service.");
  }
}
