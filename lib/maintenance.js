import { API_URL } from "./server-api";

/**
 * Whether the site is in maintenance, and what to say about it.
 *
 * The switch lives in Admin → Settings → Maintenance. The check runs on the
 * server for every page, so a short cache keeps it from turning into a
 * request per visitor: the notice can be a minute late without anyone
 * noticing, and turning maintenance off is picked up quickly.
 */
const REVALIDATE_SECONDS = 15;

/** What we show when the panel cannot be reached. */
const OFF = {
  enabled: false,
  message: "",
  email: "",
  whatsappUrl: "",
  siteName: "Growoxa",
};

export async function getMaintenanceState() {
  try {
    const res = await fetch(`${API_URL}/api/settings`, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      return OFF;
    }

    const json = await res.json();
    const settings = json?.data ?? {};

    // The setting is stored as '1' or '0'.
    const enabled = String(settings.maintenance_mode ?? "0") === "1";

    if (!enabled) {
      return {
        ...OFF,
        email: settings.support_email ?? "",
        whatsappUrl: settings.whatsapp_url ?? "",
        siteName: settings.site_name ?? "Growoxa",
      };
    }

    return {
      enabled: true,
      message: String(settings.maintenance_message ?? "").trim(),
      email: settings.support_email ?? "",
      whatsappUrl: settings.whatsapp_url ?? "",
      siteName: settings.site_name ?? "Growoxa",
    };
  } catch {
    // The panel being unreachable must not take the site down.
    return OFF;
  }
}
