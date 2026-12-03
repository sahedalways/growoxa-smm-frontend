import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import ServiceCatalogExplorer from "../../components/ServiceCatalogExplorer";
import ServicesCatalog from "../../components/services/ServicesCatalog";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
export const metadata = {
  title: "Social Media Services | Growoxa",
  description:
    "Search Growoxa’s service catalog by name or ID, filter by platform, and compare rates and order limits.",
  alternates: {
    canonical: "https://growoxa.com/services/",
  },
  openGraph: {
    title: "Social Media Services | Growoxa",
    description:
      "Browse Growoxa’s social media services, rates, and order limits.",
    type: "website",
    url: "https://growoxa.com/services/",
    images: [
      {
        url: "/assets/growoxa-logo-transparent.png",
        width: 1271,
        height: 291,
        alt: "Growoxa logo",
      },
    ],
  },
};

export default function Page() {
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
              <Link className="nav-link transition hidden lg:inline" href="/how-it-works/">
                How it works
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
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/how-it-works/"
              >
                How it works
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
            id="services-hero"
            className="section-divider bg-hero-radial"
            aria-labelledby="services-title"
          >
            <div className="site-container flex flex-wrap items-end justify-between gap-5 py-8 sm:py-12">
              <div>
                <h1
                  id="services-title"
                  className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
                >
                  Social media <span className="text-lime">services</span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
                  Search by service name or ID and compare rates and order limits.
                </p>
              </div>
              <a href="#catalog" className="btn-secondary min-h-10 px-4 text-sm">
                Browse platforms <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>
          <div id="service-catalog" className="site-container py-6 sm:py-8">
            <ServiceCatalogExplorer compact />
            <Link
              href="/services/catalog/#service-catalog"
              className="mt-4 inline-flex text-sm font-semibold text-mint hover:text-lime"
            >
              Advanced filters and sorting <span className="ml-1" aria-hidden="true">↗</span>
            </Link>
          </div>
          <section
            id="catalog"
            className="section-divider site-container scroll-mt-24 py-10 sm:py-14"
            aria-labelledby="catalog-title"
          >
            <h2 id="catalog-title" className="section-title">
              Browse by <span className="text-lime">platform</span>
            </h2>
            <ServicesCatalog />
          </section>
          <section
            id="service-signup"
            className="site-container pb-12 sm:pb-16"
            aria-labelledby="service-signup-title"
          >
            <div className="cta-surface relative isolate flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-mint/15 p-6 sm:p-8">
              <h2 id="service-signup-title" className="text-2xl font-semibold text-white">
                Ready to place an order?
              </h2>
              <Link href="/register/" className="btn-primary min-h-11 px-5 text-sm">
                Create your free account <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>
        </main>
        <SiteFooter active="services" />
      </div>
      <SupportButton />
      <button
        id="back-to-top"
        className="back-to-top fixed bottom-[76px] right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#102017] text-white shadow-card transition"
        type="button"
        aria-label="Back to top"
        aria-hidden="true"
        tabIndex={-1}
      >
        <svg
          viewBox="0 0 20 20"
          className="h-4 w-4"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 16V4m-5 5 5-5 5 5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <PageScripts
        sources={[
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
