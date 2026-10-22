/**
 * The WhatsApp number the site ships with.
 *
 * Admin → Settings → Site → "WhatsApp URL" overrides it. The default keeps
 * the floating support button pointing at WhatsApp from the first paint
 * instead of swapping its link once the settings arrive.
 */
export const DEFAULT_WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=8801328818080";

/**
 * The WhatsApp link to use: the admin's own number when they have set one,
 * the site default otherwise.
 */
export function whatsappLink(configured) {
  const url = (configured || "").trim();
  if (!url) return DEFAULT_WHATSAPP_URL;
  return url;
}
