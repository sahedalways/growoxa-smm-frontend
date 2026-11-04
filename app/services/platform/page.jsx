import PageScripts from "../../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";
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
      canonical: "https://growoxa.com/services/platform/",
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: "https://growoxa.com/services/platform/",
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
          <PlatformServicesList platformSlug={platformSlug} />
          <section
            id="platform-detail-signup"
            className="section-divider site-container pb-16 sm:pb-20"
            aria-labelledby="platform-cta-title"
            hidden={!platform}
          >
            <div className="cta-surface relative overflow-hidden rounded-[28px] border border-mint/15 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <div className="cta-layout relative z-10 grid gap-8 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-10">
                <div className="cta-copy">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.07] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Make your next move
                  </span>
                  <h2
                    id="platform-cta-title"
                    className="cta-heading mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl xl:text-5xl"
                  >
                    Ready to grow?
                    <span className="cta-heading-accent block text-lime">
                      {platform ? `Start with ${platform.name}.` : "Let's get started."}
                    </span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                    {platform
                      ? `Create your account to access real-time ${platform.name} services, transparent pricing, and instant dashboard tracking.`
                      : "Create your account to continue to the Growoxa panel and review current service information."}
                  </p>
                  <div className="cta-benefits mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[11px] font-medium text-slate-200">
                    <span className="inline-flex items-center gap-2">
                      <span className="cta-benefit-check" aria-hidden="true">
                        ✓
                      </span>
                      Simple to get started
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="cta-benefit-check" aria-hidden="true">
                        ✓
                      </span>
                      Clear service details
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="cta-benefit-check" aria-hidden="true">
                        ✓
                      </span>
                      Track in one place
                    </span>
                  </div>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                      id="platform-detail-register"
                      aria-label={
                        platform
                          ? `Create an account to explore ${platform.name} services`
                          : undefined
                      }
                      href="/register/"
                      className="btn-primary min-h-[52px] px-6"
                    >
                      Create your free account <span aria-hidden="true">↗</span>
                    </Link>
                    <Link
                      href="/services/"
                      className="btn-secondary min-h-[52px] px-6"
                    >
                      All platforms
                    </Link>
                  </div>
                </div>
                <Image
                  src="/assets/pulsegrow-cta-growth.png"
                  width={1536}
                  height={1024}
                  alt="Growoxa dashboard showing growth metrics and analytics"
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                  quality={90}
                />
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
