import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";
import ServicesCatalog from "../../components/services/ServicesCatalog";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
export const metadata = {
  title: "Social Media Platforms | Growoxa",
  description:
    "Browse Growoxa’s social media platform directory. Choose Instagram, YouTube, Facebook, TikTok and more to explore platforms in the panel.",
  alternates: {
    canonical: "https://luminous-fudge-d9f701.netlify.app/services/",
  },
  openGraph: {
    title: "Social Media Platforms | Growoxa",
    description:
      "Browse the Growoxa platform directory and choose a social channel to explore in the panel.",
    type: "website",
    url: "https://luminous-fudge-d9f701.netlify.app/services/",
    images: [
      {
        url: "https://luminous-fudge-d9f701.netlify.app/assets/pulsegrow-services-hero-bg.png",
        width: 1376,
        height: 768,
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
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="services-title"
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
            <div
              className="pointer-events-none absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg,#07110d 6%,rgba(7,17,13,.9) 36%,rgba(7,17,13,.6) 66%,rgba(7,17,13,.85) 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(90deg,#07110d 18%,rgba(7,17,13,.82) 42%,rgba(7,17,13,.25) 68%,rgba(7,17,13,.45) 100%)",
              }}
              aria-hidden="true"
            />
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="site-container relative py-16 sm:py-20 lg:py-24">
              <div className="relative z-10 max-w-[620px]">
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
                  <span>Platforms for social growth</span>
                </div>
                <h1
                  id="services-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.15rem]"
                >
                  Explore the platforms for{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    your next move.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  Browse the main channels you use every day. Choose a platform
                  that fits your audience and campaign, then keep your growth
                  journey in one clear place.
                </p>
                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <Link
                    href="/services/catalog/#service-catalog"
                    className="btn-primary min-h-[52px] px-6"
                  >
                    View service catalog <span aria-hidden="true">↗</span>
                  </Link>
                  <a
                    href="#catalog"
                    className="btn-secondary min-h-[52px] px-6"
                  >
                    Browse platforms <span aria-hidden="true">↓</span>
                  </a>
                </div>
                <div
                  data-intro-order={5}
                  className="hero-intro-item mt-8 flex flex-wrap gap-x-5 gap-y-3 text-[11px] font-medium text-slate-300"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="cta-benefit-check" aria-hidden="true">
                      ✓
                    </span>
                    10 social platforms
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="cta-benefit-check" aria-hidden="true">
                      ✓
                    </span>
                    Searchable platform list
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="cta-benefit-check" aria-hidden="true">
                      ✓
                    </span>
                    Live catalogue
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section
            id="catalog"
            className="section-divider relative isolate overflow-hidden site-container section-space"
            aria-labelledby="catalog-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="PLATFORMS"
              aria-hidden="true"
            >
              PLATFORMS
            </span>
            <div data-about-reveal className="max-w-2xl">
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
                Browse Services
              </p>
              <h2 id="catalog-title" className="section-title">
                Choose a <span className="text-lime">platform</span>
              </h2>
              <p className="section-copy">
                Every service we offer, grouped by the platform it belongs to.
                Pick a platform to see what is available for it.
              </p>
            </div>
            <ServicesCatalog />
          </section>
          <section
            id="service-signup"
            className="section-divider site-container py-16 sm:py-20"
            aria-labelledby="service-signup-title"
          >
            <div className="cta-surface relative overflow-hidden rounded-[28px] border border-mint/15 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <div className="cta-layout relative z-10 grid gap-8 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-10">
                <div className="cta-copy">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.07] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                    Make your next move
                  </span>
                  <h2
                    id="service-signup-title"
                    className="cta-heading mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl xl:text-5xl"
                  >
                    Ready to grow?
                    <span className="cta-heading-accent block text-lime">
                      Choose your platforms.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                    Create your account, choose the platforms that fit your
                    campaign, and keep your growth journey easy to follow.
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
                      Explore platforms in one place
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
                      href="/register/"
                      className="btn-primary min-h-[52px] px-6"
                    >
                      Create your free account <span aria-hidden="true">↗</span>
                    </Link>
                    <Link
                      href="/contact/"
                      className="btn-secondary min-h-[52px] px-6"
                    >
                      Talk to support
                    </Link>
                  </div>
                </div>
                <Image
                  src="/assets/pulsegrow-cta-growth.png"
                  width={1536}
                  height={1024}
                  alt=""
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
