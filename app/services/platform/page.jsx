import PageScripts from "../../../components/PageScripts";
import Link from "next/link";
import PlatformServicesList from "../../../components/services/PlatformServicesList";
import { platformName, findPlatform } from "../../../lib/platforms";

import { BrandLogoLink } from "../../../components/site/BrandLogo";
import { SiteFooter } from "../../../components/site/SiteFooter";
export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const platformSlug = params.platform || "";
  const known = findPlatform(platformSlug);
  const label = known ? known.name : platformSlug.replace(/-/g, " ");
  const title = platformSlug
    ? `${label} Services | Growoxa`
    : "Platform Not Found | Growoxa";
  const description = `Browse every ${label} service available on Growoxa.`;
  return {
    title,
    description,
    alternates: {
      canonical: "https://luminous-fudge-d9f701.netlify.app/services/platform/",
    },
    openGraph: {
      title,
      description,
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
  const platformSlug = params.platform || "";
  const platform = findPlatform(platformSlug);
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
            <BrandLogoLink />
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
          <PlatformServicesList platformSlug={platformSlug} />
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
                    Create an account to continue to the Growoxa panel and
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
        <SiteFooter active="services" />
      </div>
      <PageScripts sources={["/scripts/app.js?v=20261009-api"]} />
    </>
  );
}
