import { apiFetch } from "../../../../lib/server-api";
import {
  clearAuthToken,
  getAuthToken,
  jsonError,
  originAllowed,
} from "../../../../lib/bff";

export const dynamic = "force-dynamic";

/** POST /api/auth/logout — revokes the token server-side (best effort) and
 *  always clears the cookie, so the device is signed out either way. */
export async function POST(request) {
  if (!originAllowed(request)) return jsonError(403, "Cross-origin request blocked.");

  const token = await getAuthToken();

  if (token) {
    try {
      await apiFetch("/api/auth/logout", { method: "POST", token });
    } catch (error) {
      // The cookie is cleared regardless; a failed revocation just means the
      // key remains valid until it is replaced. Log for diagnosis only.
      console.error("[api/auth/logout] token revocation failed:", error?.message);
    }
  }

  await clearAuthToken();
  return Response.json({ data: { message: "Signed out." } });
}
