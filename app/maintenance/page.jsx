import Link from "next/link";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { getMaintenanceState } from "../../lib/maintenance";
import { FooterCredit } from "../../components/site/FooterCredit";

/**
 * The maintenance screen.
 *
 * Shown while Admin → Settings → Maintenance has the switch on. It says very
 * little on purpose: a customer who cannot order needs to know the site is
 * closed, roughly how long, and where to write — not a wall of text. The
 * motion carries the rest.
 */

export const metadata = {
  title: "Temporarily unavailable | Growoxa",
  description:
    "Growoxa is carrying out scheduled maintenance. We will be back shortly.",
  robots: { index: false, follow: false },
};

export default async function MaintenancePage() {
  const { message, email, whatsappUrl, siteName } = await getMaintenanceState();

  const notice =
    message ||
    "We are carrying out scheduled maintenance on the panel. Everything is back shortly.";

  return (
    <>
      <div className="min-h-screen overflow-x-clip">
        <header className="site-header sticky top-0 z-50">
          <nav
            className="nav-inner site-container flex items-center justify-between"
            aria-label="Main navigation"
          >
            <BrandLogoLink />
            <div className="hidden items-center gap-3 nav:flex">
              <Link
                href="/contact/"
                className="px-3 py-2 text-[13px] font-semibold text-slate-200 transition"
              >
                Contact support
              </Link>
            </div>
          </nav>
        </header>

        <main id="main" className="grid flex-1 place-items-center">
          <section
            className="section-divider relative isolate overflow-hidden bg-hero-radial px-5 py-20"
            aria-labelledby="maintenance-title"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" />

            <div className="site-container relative z-10 text-center">
              {/* The scene: a panel that is being tuned, drawn rather than
                  photographed, so it matches the site's own language. */}
              <div className="maint-scene" aria-hidden="true">
                <svg
                  viewBox="0 0 320 320"
                  className="h-56 w-56 sm:h-72 sm:w-72"
                  fill="none"
                >
                  {/* The slow outer ring of ticks. */}
                  <g className="maint-ring">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <rect
                        key={i}
                        x="159"
                        y="6"
                        width="2"
                        height={i % 6 === 0 ? 14 : 7}
                        rx="1"
                        fill="rgba(71,223,160,.34)"
                        transform={`rotate(${i * 7.5} 160 160)`}
                      />
                    ))}
                  </g>

                  {/* The gear that turns the other way. */}
                  <g className="maint-gear">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <rect
                        key={i}
                        x="154"
                        y="72"
                        width="12"
                        height="26"
                        rx="3"
                        fill="rgba(189,255,74,.26)"
                        transform={`rotate(${i * 30} 160 160)`}
                      />
                    ))}
                    <circle
                      cx="160"
                      cy="160"
                      r="72"
                      stroke="rgba(71,223,160,.4)"
                      strokeWidth="2"
                    />
                    <circle
                      cx="160"
                      cy="160"
                      r="60"
                      stroke="rgba(71,223,160,.16)"
                      strokeWidth="14"
                    />
                  </g>

                  {/* The pulse in the middle. */}
                  <circle
                    cx="160"
                    cy="160"
                    r="42"
                    fill="rgba(189,255,74,.1)"
                    className="maint-core"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="22"
                    fill="rgba(7,17,13,.9)"
                    stroke="rgba(189,255,74,.5)"
                    strokeWidth="2"
                  />
                  <path
                    d="M152 160h16M160 152v16"
                    stroke="#bdff4a"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="maint-plus"
                  />

                  {/* Two dots on their own orbits. */}
                  <circle
                    cx="160"
                    cy="34"
                    r="6"
                    fill="#47dfa0"
                    className="maint-dot maint-dot--a"
                  />
                  <circle
                    cx="160"
                    cy="34"
                    r="4"
                    fill="#bdff4a"
                    className="maint-dot maint-dot--b"
                  />
                </svg>
              </div>

              <p className="eyebrow-line mt-10 justify-center">
                <span className="eyebrow-anim" aria-hidden="true">
                  <svg viewBox="0 0 18 18" fill="none">
                    <path
                      d="M2 15.5h14"
                      stroke="#47dfa0"
                      strokeWidth={1}
                      strokeLinecap="round"
                      opacity=".5"
                    />
                    <rect
                      className="hero-badge-bar hero-badge-bar-one"
                      x={3}
                      y={10}
                      width="2.6"
                      height="4.5"
                      rx=".9"
                      fill="#bdff4a"
                    />
                    <rect
                      className="hero-badge-bar hero-badge-bar-two"
                      x={7.2}
                      y={7.5}
                      width="2.6"
                      height={7}
                      rx=".9"
                      fill="#47dfa0"
                    />
                    <rect
                      className="hero-badge-bar hero-badge-bar-three"
                      x={11.4}
                      y={5}
                      width="2.6"
                      height="9.5"
                      rx=".9"
                      fill="#bdff4a"
                      opacity=".7"
                    />
                    <path
                      className="hero-badge-trend"
                      pathLength={30}
                      d="m2.5 8.5 3-2.4 2.8 1.7 5-4.5"
                      stroke="#bdff4a"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      className="hero-badge-signal"
                      cx="13.3"
                      cy="3.3"
                      r="1.1"
                      fill="#47dfa0"
                    />
                  </svg>
                </span>
                <span className="h-px w-8 bg-mint/40" />
                Scheduled maintenance
              </p>

              <h1
                id="maintenance-title"
                className="mt-5 text-[2.4rem] font-semibold leading-[1.05] tracking-[-.06em] text-white sm:text-5xl"
              >
                We are doing a bit of{" "}
                <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                  tidying up.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-[46ch] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8">
                {notice}
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="maint-btn maint-btn--whatsapp min-h-[52px] px-6"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12s-.64.8-.79.97c-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.71c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.69 2.58 4.1 3.61.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.11-.22-.17-.47-.29Z" />
                    </svg>
                    WhatsApp
                  </a>
                )}

                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="maint-btn maint-btn--email min-h-[52px] px-6"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor"
                      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                      aria-hidden="true">
                      {/* An envelope, not a handset. */}
                      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-9Z" />
                      <path d="m3.6 7.4 8.4 5.9 8.4-5.9" />
                    </svg>
                    Email us
                  </a>
                )}
              </div>
            </div>
          </section>
        </main>

        <footer
          id="footer"
          className="section-divider footer-section relative isolate overflow-hidden border-t border-white/[0.07] bg-[#060e0a]"
        >
          <div className="footer-wordmark" aria-hidden="true">
            {siteName.toUpperCase()}
          </div>
          <div className="site-container relative z-10 py-12 sm:py-14">
            <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.07] pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                © <span id="year">{new Date().getFullYear()}</span> {siteName}.
                All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <FooterCredit />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
