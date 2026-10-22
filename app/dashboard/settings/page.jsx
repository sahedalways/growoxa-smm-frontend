import { redirect } from "next/navigation";

/* The account area used to live at /dashboard/settings/. The route stays so
 * old bookmarks keep working, but the page itself has moved to
 * /dashboard/account/ — the menu entry is now called "Account", because that
 * is what the page actually holds: profile, password and API keys. */
export default function SettingsRedirect() {
  redirect("/dashboard/account/");
}
