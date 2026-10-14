import PageScripts from "../../../components/PageScripts";
import Link from "next/link";

import { findPlatform } from "../../../lib/platforms";
import PlatformServiceCard from "../../../components/PlatformServiceCard";
import Image from "next/image";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const platform = findPlatform(params.platform);
  const title = platform
    ? `${platform.name} Services | PulseGrow`
    : "Platform Not Found | PulseGrow";
  const description = platform
    ? `${platform.description} View illustrative ${platform.name} service options in the PulseGrow panel.`
    : "Explore platform-specific example services in the PulseGrow panel.";
  return {
    title,
    description,
    alternates: {
      canonical: "https://luminous-fudge-d9f701.netlify.app/services/platform/",
    },
    openGraph: {
      title,
      description: platform
        ? `${platform.description} View illustrative options in the PulseGrow panel.`
        : description,
      type: "website",
      url: "https://luminous-fudge-d9f701.netlify.app/services/platform/",
      images: [
        {
          url: "https://luminous-fudge-d9f701.netlify.app/assets/pulsegrow-services-hero-bg.png",
        },
      ],
    },
  };
}

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const platform = findPlatform(params.platform);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-lime focus:px-4 focus:py-3 focus:font-bold focus:text-night"
      >
        Skip to content
      </a>
      <div className="min-h-screen overflow-x-clip">
        <header className="site-header sticky top-0 z-50">
          <nav
            className="nav-inner site-container flex items-center justify-between"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className="flex items-center gap-2.5"
              aria-label="Growoxa home"
            >
              <Image
                src="/assets/growoxa-logo-transparent.png"
                alt="Growoxa"
                className="h-9"
                style={{ width: "auto", height: "2.25rem" }}
                width={1271}
                height={291}
                quality={90}
                loading="eager"
              />
            </Link>
            <div className="hidden items-center gap-8 text-[13px] font-medium text-slate-300 nav:flex">
              <Link className="nav-link transition" href="/">
                Home
              </Link>
              <Link className="nav-link transition" href="/about/">
                About
              </Link>
              <Link
                className="nav-link transition text-lime"
                href="/services/"
                aria-current="page"
              >
                Services
              </Link>
              <Link className="nav-link transition" href="/api/">
                API
              </Link>
              <Link className="nav-link transition" href="/blog/">
                Blog
              </Link>
              <Link className="nav-link transition" href="/contact/">
                Contact
              </Link>
            </div>
            <div className="hidden items-center gap-3 nav:flex">
              <Link
                href="/login/"
                className="px-3 py-2 text-[13px] font-semibold text-slate-200 transition"
              >
                Log in
              </Link>
              <Link
                href="/register/"
                className="btn-primary min-h-10 rounded-lg px-4 text-[13px]"
              >
                Sign up <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <button
              id="menu-toggle"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white nav:hidden"
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="mobile-menu"
            >
              <svg
                id="menu-open-icon"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                id="menu-close-icon"
                viewBox="0 0 24 24"
                className="hidden h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </nav>
          <div
            id="mobile-menu"
            className="mobile-menu site-container pb-4 nav:hidden"
            hidden
          >
            <div className="grid gap-1 rounded-2xl border border-white/10 bg-[#0c1912] p-3 shadow-card">
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/"
              >
                Home
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/about/"
              >
                About
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-lime"
                href="/services/"
                aria-current="page"
              >
                Services
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/api/"
              >
                API
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/blog/"
              >
                Blog
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/contact/"
              >
                Contact
              </Link>
              <div className="mt-1 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <Link
                  href="/login/"
                  className="btn-secondary min-h-10 rounded-lg px-3 text-xs"
                >
                  Log in
                </Link>
                <Link
                  href="/register/"
                  className="btn-primary min-h-10 rounded-lg px-3 text-xs"
                >
                  Sign up <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </header>
        <main id="main">
          <section
            className="platform-detail-hero section-divider relative isolate overflow-hidden"
            aria-label="Platform details"
          >
            <div className="site-container relative z-10 py-12 sm:py-16 lg:py-20">
              <nav
                aria-label="Breadcrumb"
                className="mb-8 text-[11px] text-muted"
              >
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link
                      href="/services/"
                      className="transition hover:text-white"
                    >
                      Services
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li
                    id="platform-detail-breadcrumb"
                    className="text-lime"
                    aria-current="page"
                  >
                    {platform?.name || "Platform"}
                  </li>
                </ol>
              </nav>
              <div id="platform-detail-content" hidden={!platform}>
                <div className="platform-detail-intro">
                  <div className="platform-detail-identity">
                    <Image
                      id="platform-detail-mark"
                      src={
                        platform
                          ? `/assets/platform-icons/${platform.icon}`
                          : "/assets/platform-icons/youtube-3d.png"
                      }
                      className="platform-detail-mark"
                      width={256}
                      height={256}
                      alt=""
                      aria-hidden="true"
                      decoding="async"
                      quality={90}
                      loading="eager"
                    />
                    <div className="min-w-0">
                      <p className="eyebrow-line mb-3">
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
                              rx="0.9"
                              fill="#bdff4a"
                            />
                            <rect
                              className="hero-badge-bar hero-badge-bar-two"
                              x="7.2"
                              y="7.5"
                              width="2.6"
                              height={7}
                              rx="0.9"
                              fill="#47dfa0"
                            />
                            <rect
                              className="hero-badge-bar hero-badge-bar-three"
                              x="11.4"
                              y={5}
                              width="2.6"
                              height="9.5"
                              rx="0.9"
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
                        Platform details
                      </p>
                      <h1
                        id="platform-detail-title"
                        className="platform-detail-title"
                      >
                        {platform
                          ? `${platform.name} services`
                          : "Platform services"}
                      </h1>
                      <p
                        id="platform-detail-description"
                        className="platform-detail-description"
                      >
                        {platform?.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/services/#catalog"
                    className="btn-secondary min-h-11 shrink-0 px-4 text-xs"
                  >
                    <span aria-hidden="true">←</span> All platforms
                  </Link>
                </div>
              </div>
              <div
                id="platform-detail-unavailable"
                className="platform-detail-unavailable"
                hidden={!!platform}
              >
                <p className="eyebrow-line mb-3">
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
                        rx="0.9"
                        fill="#bdff4a"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-two"
                        x="7.2"
                        y="7.5"
                        width="2.6"
                        height={7}
                        rx="0.9"
                        fill="#47dfa0"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-three"
                        x="11.4"
                        y={5}
                        width="2.6"
                        height="9.5"
                        rx="0.9"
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
                  Platform not found
                </p>
                <h1 className="section-title">Choose a platform to explore.</h1>
                <p className="section-copy">
                  Pick a platform from the directory to see its example service
                  list.
                </p>
                <Link
                  href="/services/#catalog"
                  className="btn-primary mt-6 min-h-11 px-5 text-xs"
                >
                  Back to all platforms <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </section>
          <section
            id="platform-service-section"
            className="section-divider site-container section-space"
            aria-labelledby="platform-services-title"
            hidden={!platform}
          >
            <div className="platform-services-heading">
              <div>
                <p className="eyebrow-line mb-4">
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
                        rx="0.9"
                        fill="#bdff4a"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-two"
                        x="7.2"
                        y="7.5"
                        width="2.6"
                        height={7}
                        rx="0.9"
                        fill="#47dfa0"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-three"
                        x="11.4"
                        y={5}
                        width="2.6"
                        height="9.5"
                        rx="0.9"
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
                  Platform service list
                </p>
                <h2 id="platform-services-title" className="section-title">
                  Services for{" "}
                  <span id="platform-services-title-name" className="text-lime">
                    {platform?.name}
                  </span>
                </h2>
                <p className="section-copy">
                  Browse the example services associated with this platform.
                  Each option is shown with its category, description, and
                  illustrative rate.
                </p>
              </div>
              <p
                id="platform-service-count"
                className="platform-service-count"
                role="status"
                aria-live="polite"
              >
                {platform ? `${platform.services.length} example services` : ""}
              </p>
            </div>
            <div
              id="platform-service-grid"
              className="platform-services-grid mt-8"
              role="list"
              aria-label={
                platform
                  ? `Example services for ${platform.name}`
                  : "Example services"
              }
            >
              {platform?.services.map((service) => (
                <PlatformServiceCard
                  key={service.name}
                  service={service}
                  platformName={platform.name}
                  platformKey={params.platform}
                />
              ))}
            </div>
            <p className="platform-services-disclaimer mt-6">
              Examples only — service names, rates, availability, and delivery
              details are placeholders, not live quotes. Follow the terms and
              policies of the selected platform.
            </p>
          </section>
          <section
            id="platform-detail-signup"
            className="section-divider site-container pb-16 sm:pb-20"
            hidden={!platform}
          >
            <div className="platform-detail-cta rounded-[24px] border border-mint/15 px-6 py-7 sm:px-9 sm:py-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow-line mb-3">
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
                          rx="0.9"
                          fill="#bdff4a"
                        />
                        <rect
                          className="hero-badge-bar hero-badge-bar-two"
                          x="7.2"
                          y="7.5"
                          width="2.6"
                          height={7}
                          rx="0.9"
                          fill="#47dfa0"
                        />
                        <rect
                          className="hero-badge-bar hero-badge-bar-three"
                          x="11.4"
                          y={5}
                          width="2.6"
                          height="9.5"
                          rx="0.9"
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
                    Ready to continue?
                  </p>
                  <h2 className="text-2xl font-semibold tracking-[-.04em] text-white sm:text-3xl">
                    Explore your options in the panel.
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    Create an account to continue to the PulseGrow panel and
                    review current service information.
                  </p>
                </div>
                <Link
                  id="platform-detail-register"
                  aria-label={
                    platform
                      ? `Create an account to explore ${platform.name} services`
                      : undefined
                  }
                  href="/register/"
                  className="btn-primary min-h-12 shrink-0 px-5"
                >
                  Create an account <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </section>
        </main>
        <footer className="section-divider border-t border-white/[0.07] bg-[#060e0a]">
          <div className="site-container py-8 sm:py-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src="/assets/growoxa-logo-transparent.png"
                  alt="Growoxa"
                  className="h-9"
                  style={{ width: "auto", height: "2.25rem" }}
                  width={1271}
                  height={291}
                  quality={90}
                  loading="eager"
                />
              </Link>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
                <Link href="/services/" className="transition hover:text-white">
                  All platforms
                </Link>
                <Link
                  href="/services/catalog/"
                  className="transition hover:text-white"
                >
                  Service catalog
                </Link>
                <Link href="/contact/" className="transition hover:text-white">
                  Contact support
                </Link>
                <Link
                  href="/privacy-policy/"
                  className="transition hover:text-white"
                >
                  Privacy policy
                </Link>
              </div>
            </div>
            <p className="mt-5 border-t border-white/[0.07] pt-4 text-[11px] leading-5 text-slate-500">
              Growoxa is a concept site. Service names, rates, and descriptions
              are examples and should be replaced with verified panel details
              before launch.
            </p>
          </div>
        </footer>
      </div>
      <PageScripts sources={["/scripts/app.js?v=20261009-api"]} />
    </>
  );
}
