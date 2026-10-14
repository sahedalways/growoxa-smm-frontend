import Image from "next/image";
import Link from "next/link";
import AnimatedGrowthMark from "../../../components/AnimatedGrowthMark";
import PageScripts from "../../../components/PageScripts";
import ServiceCatalogExplorer from "../../../components/ServiceCatalogExplorer";
import { serviceCatalog } from "../../../lib/service-catalog";
import { platforms } from "../../../lib/platforms";

export const metadata = {
  title: "Service Catalog | PulseGrow",
  description:
    "Browse PulseGrow's illustrative social media service catalog by platform, service type, and example rate.",
  alternates: {
    canonical: "https://luminous-fudge-d9f701.netlify.app/services/catalog/",
  },
  openGraph: {
    title: "Service Catalog | PulseGrow",
    description:
      "Search and filter illustrative social media service options across PulseGrow's platform directory.",
    type: "website",
    url: "https://luminous-fudge-d9f701.netlify.app/services/catalog/",
    images: [
      {
        url: "https://luminous-fudge-d9f701.netlify.app/assets/pulsegrow-services-hero-bg.png",
        width: 1376,
        height: 768,
      },
    ],
  },
};

const platformCatalogCount = Object.keys(platforms).length;

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const requestedPlatform =
    typeof params?.platform === "string" ? params.platform.toLowerCase() : "all";
  const initialPlatform = Object.hasOwn(platforms, requestedPlatform)
    ? requestedPlatform
    : "all";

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
              type="button"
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
            id="catalog-hero"
            className="catalog-hero section-divider relative isolate overflow-hidden"
            aria-labelledby="catalog-page-title"
          >
            <Image
              className="about-hero-mesh"
              src="/assets/pulsegrow-services-hero-bg.png"
              width={1376}
              height={768}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              quality={90}
              loading="eager"
            />
            <div className="catalog-hero-overlay" aria-hidden="true" />
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="site-container relative py-16 sm:py-20 lg:py-24">
              <div className="relative z-10 max-w-[760px]">
                <div
                  data-intro-order={1}
                  className="hero-intro-item mb-6 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-[#0f2118]/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.13em] text-slate-200 shadow-[0_4px_24px_rgba(0,0,0,.16)]"
                >
                  <span className="hero-badge-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" focusable="false">
                      <path
                        className="hero-badge-axis"
                        d="M4 19.5h16"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-one"
                        x={5}
                        y={13}
                        width="2.8"
                        height="5.5"
                        rx={1}
                        fill="currentColor"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-two"
                        x="10.6"
                        y="9.5"
                        width="2.8"
                        height={9}
                        rx={1}
                        fill="currentColor"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-three"
                        x="16.2"
                        y={6}
                        width="2.8"
                        height="12.5"
                        rx={1}
                        fill="currentColor"
                      />
                      <path
                        className="hero-badge-trend"
                        pathLength={30}
                        d="m4.5 11 4-3.2 3.7 2.3 6.6-6"
                        stroke="currentColor"
                        strokeWidth="1.45"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        className="hero-badge-signal"
                        cx="18.8"
                        cy="4.1"
                        r="1.5"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <span>
                    Service catalog · {platformCatalogCount} platforms
                  </span>
                </div>
                <h1
                  id="catalog-page-title"
                  className="max-w-[760px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.15rem]"
                >
                  Find the right service for{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    your next move.
                  </span>
                </h1>
                <p className="mt-6 max-w-[640px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8">
                  Search the example catalog by platform, service type, or ID.
                  Compare example rates and open each listing for its available
                  notes.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#service-catalog"
                    data-catalog-scroll="service-catalog"
                    className="btn-primary min-h-[52px] px-6"
                  >
                    Browse the catalog <span aria-hidden="true">↓</span>
                  </a>
                  <Link
                    href="/services/#catalog"
                    className="btn-secondary min-h-[52px] px-6"
                  >
                    Browse platforms <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-[11px] font-medium text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="cta-benefit-check" aria-hidden="true">
                      ✓
                    </span>
                    Searchable examples
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="cta-benefit-check" aria-hidden="true">
                      ✓
                    </span>
                    11 platform filters
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="cta-benefit-check" aria-hidden="true">
                      ✓
                    </span>
                    Clearly marked sample rates
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section
            id="service-catalog"
            className="section-divider site-container section-space"
            aria-labelledby="catalog-list-title"
          >
            <div className="catalog-page-heading">
              <div className="max-w-2xl">
                <p className="eyebrow-line mb-4">
                  <AnimatedGrowthMark />
                  Explore by platform and service type
                </p>
                <h2 id="catalog-list-title" className="section-title">
                  Browse the <span className="text-lime">catalog.</span>
                </h2>
                <p className="section-copy">
                  Narrow the list with filters, search by name or ID, and sort
                  the illustrative rates. Choose a platform to see its example
                  service overview.
                </p>
              </div>
              <span className="catalog-page-count">
                {serviceCatalog.length} example listings
              </span>
            </div>

            <div className="catalog-sample-banner mt-8" role="note">
              <span className="catalog-sample-icon" aria-hidden="true">
                i
              </span>
              <p>
                <strong>Sample catalog — not live pricing.</strong> Names and
                USD rates come from this site’s illustrative demo data. Minimum
                and maximum order sizes, delivery estimates, availability, and
                provider ordering are not connected.
              </p>
            </div>

            <div className="mt-8">
              <ServiceCatalogExplorer
                key={initialPlatform}
                services={serviceCatalog}
                initialPlatform={initialPlatform}
              />
            </div>
          </section>

          <section className="section-divider site-container pb-16 sm:pb-20">
            <div className="catalog-bottom-cta rounded-[24px] border border-mint/15 px-6 py-7 sm:px-9 sm:py-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow-line mb-3">
                    <AnimatedGrowthMark />
                    Need a platform overview?
                  </p>
                  <h2 className="text-2xl font-semibold tracking-[-.04em] text-white sm:text-3xl">
                    Browse by social platform.
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                    Return to the platform directory to choose a channel and
                    explore its example options.
                  </p>
                </div>
                <Link
                  href="/services/"
                  className="btn-primary min-h-12 shrink-0 px-5"
                >
                  All platforms <span aria-hidden="true">↗</span>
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
                <Link
                  href="/services/"
                  className="transition hover:text-white"
                >
                  All platforms
                </Link>
                <Link
                  href="/services/catalog/"
                  className="transition text-lime"
                  aria-current="page"
                >
                  Service catalog
                </Link>
                <Link href="/contact/" className="transition hover:text-white">
                  Contact support
                </Link>
              </div>
            </div>
            <p className="mt-5 border-t border-white/[0.07] pt-4 text-[11px] leading-5 text-slate-500">
              Growoxa is a concept site. This catalog contains illustrative
              examples only; replace sample prices and service details with
              verified provider data before launch.
            </p>
          </div>
        </footer>
      </div>
      <PageScripts sources={["/scripts/app.js?v=20261009-api"]} />
    </>
  );
}
