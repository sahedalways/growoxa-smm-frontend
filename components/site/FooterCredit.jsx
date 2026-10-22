"use client";

import { useSite } from "./SiteContext";

/**
 * The credit line at the bottom-right of every footer (marketing pages, the
 * shared public footer and the dashboard). Text and link come from the backend
 * settings — Admin → Settings → Footer — and fall back to the studio credit so
 * the footer never renders empty while settings load or the API is down.
 */
export function FooterCredit() {
  const { footerCredit, footerCreditUrl } = useSite();

  return (
    <a
      href={footerCreditUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white  transition hover:text-mint"
    >
      {footerCredit}
    </a>
  );
}
