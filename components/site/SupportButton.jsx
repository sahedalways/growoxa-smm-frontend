"use client";

import Link from "next/link";
import { useSite } from "./SiteContext";
import { whatsappLink } from "../../lib/contact";

/**
 * The floating chat buttons every public page carries.
 *
 * WhatsApp sits on the right and Telegram on the left, each in its own brand
 * colour so a visitor knows which app they are about to open. Both links come
 * from Admin → Settings, so the numbers and channels a visitor reaches are the
 * ones the business actually answers on.
 *
 * Telegram only appears once a channel is configured — a button that goes
 * nowhere is worse than no button.
 */
export function SupportButton() {
  const { brandName, whatsappUrl, telegramUrl } = useSite();

  /* Always WhatsApp: the admin's number when they have set one, the site
   * default otherwise, so the link never changes under the cursor. */
  const href = whatsappLink(whatsappUrl);
  const telegram = (telegramUrl || "").trim();

  return (
    <>
      {telegram && (
        <Link
          href={telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="float-support float-support--telegram fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white transition focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-night"
          aria-label={`Message ${brandName} on Telegram`}
          title="Message on Telegram"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 0a12 12 0 0 0-12 12c0 5.1 3.2 9.4 7.6 11.1.6.1.8-.2.8-.6v-2c-3.1.7-3.8-1.5-3.8-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-3 .1-.3.5-1.3.9-1.3 0 0 .7-.2 2.2.8A12 12 0 0 1 12 0Zm-7.7 18.4c.5 0 .9-.2 1.2-.6l2.1-2.5-4.4-3.5-.9.9a10.4 10.4 0 0 0 4.2 2.9l1.1-1.3-2.5-1.4-.6.6c-.3.2-.6.1-.7-.1l-.9-1.4c-.1-.3 0-.5.2-.6l.8-.5 2.2 1c.2.1.4 0 .5-.2l.8-1.1c.2-.2.4-.2.6 0l3 1.8c.2.1.3.3.2.6l-.4 1c-.1.3-.3.3-.5.3Z" />
          </svg>
        </Link>
      )}

      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="float-support float-support--whatsapp fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white transition focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-night"
        aria-label={`Chat with ${brandName} on WhatsApp`}
        title="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12s-.64.8-.79.97c-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.71c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.69 2.58 4.1 3.61.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.11-.22-.17-.47-.29Z" />
        </svg>
      </Link>
    </>
  );
}
