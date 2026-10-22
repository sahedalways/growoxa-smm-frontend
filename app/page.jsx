import PageScripts from "../components/PageScripts";
import ServicePicker from "../components/ServicePicker";
import Link from "next/link";
import Image from "next/image";

import { BrandLogoLink } from "../components/site/BrandLogo";
import { getSiteSettings } from "../lib/siteSettings";
import { SiteFooter } from "../components/site/SiteFooter";
import { SupportButton } from "../components/site/SupportButton";
import TestimonialMarquee from "../components/site/TestimonialMarquee";
/* The home page's browser-tab title, shown next to the favicon.
 *
 * The tagline is fixed — it is the claim the site makes — while the brand
 * name comes from Admin → Settings, so a rename reaches the tab title
 * without a redeploy. */
export async function generateMetadata() {
  const settings = await getSiteSettings();
  const brand = settings?.site_name || "Growoxa";

  return {
    title: `Best SMM Panel In Bangladesh | ${brand}`,
    description:
      "Grow your social presence with fast, affordable and reliable social media services. One simple SMM panel for creators, brands and agencies.",
    alternates: {
      canonical: "https://luminous-fudge-d9f701.netlify.app/",
    },
    openGraph: {
      title: `Best SMM Panel In Bangladesh | ${brand}`,
      description:
        "Grow your social presence with fast, affordable and reliable social media services. One simple SMM panel for creators, brands and agencies.",
      type: "website",
      url: "https://luminous-fudge-d9f701.netlify.app/",
      images: [
        {
          url: "/assets/og-api.png",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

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
        {/* Navigation */}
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
              <Link className="nav-link transition" href="/services/">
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
                href="/services/"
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
          {/* Hero */}
          <section
            id="home"
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
          >
            <picture>
              <source
                media="(max-width: 1023.5px)"
                srcSet="/assets/pulsegrow-home-hero-bg-mobile.png?v=20261013-creator"
              />
              <Image
                className="about-hero-mesh"
                src="/assets/pulsegrow-home-hero-bg.png?v=20261013-creator"
                width={1264}
                height={848}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                quality={90}
                loading="eager"
              />
            </picture>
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
                  <span>SMM panel · social growth</span>
                </div>
                <h1
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  The best &amp; most affordable{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    SMM panel.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[560px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  Grow your social presence without the guesswork. Top up with{" "}
                  <span className="font-semibold text-white">
                    bKash or Nagad
                  </span>{" "}
                  in seconds and get reliable services, transparent pricing and
                  a dashboard that keeps every order easy to track.
                </p>

                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <Link
                    href="/register/"
                    className="btn-primary min-h-[52px] px-6"
                  >
                    Create free account{" "}
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4 transition"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.2 10h11.6m-4.7-4.7 4.7 4.7-4.7 4.7"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/services/"
                    className="btn-secondary min-h-[52px] px-6"
                  >
                    Explore services{" "}
                    <svg
                      className="h-4 w-4 text-mint"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10h12m-5-5 5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
                <div
                  data-intro-order={5}
                  className="hero-intro-item mt-9 flex flex-wrap items-center gap-x-4 gap-y-3"
                >
                  <div
                    className="flex -space-x-2"
                    aria-label="A community of social media creators"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-night bg-[#c58c67] text-[11px] font-bold text-white">
                      AM
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-night bg-[#6f8da9] text-[11px] font-bold text-white">
                      JL
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-night bg-[#b27586] text-[11px] font-bold text-white">
                      RK
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-night bg-[#9b9a5c] text-[11px] font-bold text-white">
                      +
                    </span>
                  </div>
                  <div>
                    <div
                      className="flex items-center gap-1 text-[11px] text-lime"
                      aria-label="Rated 4.9 out of 5"
                    >
                      ★★★★★{" "}
                      <span className="ml-1 text-[11px] font-semibold text-white">
                        4.9/5
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Loved by creators &amp; agencies
                    </p>
                  </div>
                  <span className="hidden h-8 w-px bg-white/10 sm:block" />
                  <p className="text-[11px] text-muted">
                    <span className="font-semibold text-white">32k+</span> happy
                    customers
                  </p>
                </div>
              </div>
              <Link
                id="scroll-hint"
                href="/#features"
                className="scroll-hint absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] font-medium text-muted transition lg:flex"
                aria-label="Scroll to explore"
              >
                <span className="scroll-mouse flex h-5 w-3.5 items-start justify-center rounded-full border border-white/25 pt-1">
                  <span className="h-1 w-px rounded bg-mint" />
                </span>
                Scroll to explore
              </Link>
            </div>
          </section>
          {/* Why us / Features */}
          <section
            id="features"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f] ghost-section"
          >
            <span
              className="ghost-heading"
              data-ghost-text="WHY US"
              aria-hidden="true"
            >
              WHY US
            </span>
            <div className="site-container section-space grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16">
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
                  Why choose us
                </p>
                <h2 className="section-title">
                  <span className="block">Built for growth.</span>
                  <span className="feature-heading-accent block text-mint">
                    Designed for ease.
                  </span>
                </h2>
                <p className="section-copy">
                  All the tools you need to run smooth, confident campaigns —
                  without the busywork.
                </p>
                <div className="mt-7 space-y-3.5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/10 text-mint">
                      ✓
                    </span>
                    <p className="text-sm text-slate-300">
                      <b className="font-semibold text-white">
                        Simple from day one
                      </b>{" "}
                      — clean dashboard, no learning curve.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/10 text-mint">
                      ✓
                    </span>
                    <p className="text-sm text-slate-300">
                      <b className="font-semibold text-white">
                        Clear before you order
                      </b>{" "}
                      — service details and pricing upfront.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/10 text-mint">
                      ✓
                    </span>
                    <p className="text-sm text-slate-300">
                      <b className="font-semibold text-white">
                        People when you need them
                      </b>{" "}
                      — real support, around the clock.
                    </p>
                  </div>
                </div>
                <Link
                  href="/#how-it-works"
                  className="btn-secondary mt-8 min-h-11 px-4 text-xs"
                >
                  See how it works{" "}
                  <svg
                    className="h-4 w-4 text-mint"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10h12m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
              <div className="grid gap-3 sm:gap-4">
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  <article className="feature-card premium-card flex min-h-[210px] flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0d1b13] p-6 sm:p-7">
                    <p className="text-5xl font-semibold tracking-[-.04em] text-lime sm:text-6xl">
                      2.4M+
                    </p>
                    <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                      Orders delivered
                    </p>
                  </article>
                  <article className="feature-card premium-card flex min-h-[210px] flex-col justify-between rounded-2xl border border-white/[0.07] bg-mint/[0.06] p-6 sm:p-7">
                    <p className="text-5xl font-semibold tracking-[-.04em] text-mint sm:text-6xl">
                      32k+
                    </p>
                    <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                      Happy customers
                    </p>
                  </article>
                </div>
                <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                  <article className="feature-card premium-card flex min-h-[190px] flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0d1b13] p-6">
                    <p className="text-4xl font-semibold tracking-[-.04em] text-white sm:text-5xl">
                      24/7
                    </p>
                    <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                      Support available
                    </p>
                  </article>
                  <article className="feature-card premium-card flex min-h-[190px] flex-col justify-between rounded-2xl border border-lime/15 bg-lime/[0.05] p-6">
                    <div>
                      <h3 className="text-base font-semibold leading-6 text-white">
                        Growth without guesswork
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-slate-300">
                        Clear pricing, live tracking and real support —
                        everything in one dashboard.
                      </p>
                    </div>
                    <p className="mt-6 border-t border-white/10 pt-4 text-sm font-semibold text-lime">
                      Growoxa
                    </p>
                  </article>
                  <article className="feature-card premium-card flex min-h-[190px] flex-col justify-between rounded-2xl border border-white/[0.07] bg-mint/[0.06] p-6">
                    <p className="text-4xl font-semibold tracking-[-.04em] text-mint sm:text-5xl">
                      1200+
                    </p>
                    <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">
                      Services available
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </section>
          {/* Services */}
          <section
            id="services"
            className="section-divider relative isolate overflow-hidden ghost-section section-space site-container"
          >
            <span
              className="ghost-heading"
              data-ghost-text="SERVICES"
              aria-hidden="true"
            >
              SERVICES
            </span>
            <div>
              <div>
                <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.18em] text-mint">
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
                  Services for every platform
                </p>
                <h2 className="section-title">
                  One panel.{" "}
                  <span className="hand-underline">
                    Everywhere
                    <svg
                      viewBox="0 0 172 13"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 7.8C44 10.8 108 10.8 168 7.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  your audience is.
                </h2>
                <p className="section-copy mt-5">
                  Choose a platform, compare options, and see the starting price
                  before you order.
                </p>
              </div>
            </div>
            <ServicePicker />
            <div className="mt-5 flex justify-center">
              <Link
                href="/services/"
                className="btn-secondary min-h-11 px-5 text-xs"
              >
                Browse all services{" "}
                <svg
                  className="h-4 w-4 text-mint"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10h12m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </section>
          {/* How it works */}
          <section
            id="how-it-works"
            className="section-divider relative isolate overflow-hidden ghost-section section-space site-container"
          >
            <span
              className="ghost-heading"
              data-ghost-text="THE PROCESS"
              aria-hidden="true"
            >
              THE PROCESS
            </span>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow-line mb-4 justify-center">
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
                How it works
              </p>
              <h2 className="section-title">
                Start with one <span className="text-lime">simple order.</span>
              </h2>
              <p className="section-copy mx-auto">
                Choose a service, add your link and follow the order from your
                dashboard.
              </p>
            </div>
            <div className="step-timeline-wrap relative mt-12">
              <div className="step-line" aria-hidden="true">
                <span id="step-line-fill" />
              </div>
              <ol
                id="step-timeline"
                className="step-timeline grid"
                aria-label="Four steps to place an order"
              >
                <li className="step-card step-card--left">
                  <span className="step-number" aria-hidden="true">
                    01
                  </span>
                  <div className="step-content premium-card rounded-2xl border border-white/[0.07] bg-[#0b1711] p-5 sm:p-6">
                    <div className="step-title-row">
                      <span className="mini-icon">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            cx={10}
                            cy={8}
                            r="3.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                          <path
                            d="M4 20c1-3.5 3.5-5 6-5s5 1.5 6 5M18.5 8v6M15.5 11h6"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <h3 className="text-lg font-semibold tracking-[-.02em]">
                        Create your account
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-6 text-muted">
                      Sign up in seconds. No setup fee, no commitments.
                    </p>
                    <span className="step-action mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-mint">
                      Start free{" "}
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10h12m-5-5 5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </li>
                <li className="step-card step-card--right">
                  <span className="step-number" aria-hidden="true">
                    02
                  </span>
                  <div className="step-content premium-card rounded-2xl border border-white/[0.07] bg-[#0b1711] p-5 sm:p-6">
                    <div className="step-title-row">
                      <span className="mini-icon">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <rect
                            x={3}
                            y="5.5"
                            width={18}
                            height={14}
                            rx={3}
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                          <path
                            d="M3 10h18M7 15h4"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                      <h3 className="text-lg font-semibold tracking-[-.02em]">
                        Add funds securely
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-6 text-muted">
                      Top up your balance using a payment method you prefer.
                    </p>
                    <span className="step-action mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-mint">
                      Flexible options{" "}
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10h12m-5-5 5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </li>
                <li className="step-card step-card--left">
                  <span className="step-number" aria-hidden="true">
                    03
                  </span>
                  <div className="step-content premium-card rounded-2xl border border-white/[0.07] bg-[#0b1711] p-5 sm:p-6">
                    <div className="step-title-row">
                      <span className="mini-icon">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <rect
                            x={4}
                            y={4}
                            width={7}
                            height={7}
                            rx={2}
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                          <rect
                            x={13}
                            y={4}
                            width={7}
                            height={7}
                            rx={2}
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                          <rect
                            x={4}
                            y={13}
                            width={7}
                            height={7}
                            rx={2}
                            stroke="currentColor"
                            strokeWidth="1.6"
                          />
                          <rect
                            x={13}
                            y={13}
                            width={7}
                            height={7}
                            rx="3.5"
                            fill="currentColor"
                            opacity=".85"
                          />
                        </svg>
                      </span>
                      <h3 className="text-lg font-semibold tracking-[-.02em]">
                        Choose a service
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-6 text-muted">
                      Find your platform and review service details before you
                      order.
                    </p>
                    <span className="step-action mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-mint">
                      1,200+ choices{" "}
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10h12m-5-5 5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </li>
                <li className="step-card step-card--right">
                  <span className="step-number" aria-hidden="true">
                    04
                  </span>
                  <div className="step-content premium-card rounded-2xl border border-white/[0.07] bg-[#0b1711] p-5 sm:p-6">
                    <div className="step-title-row">
                      <span className="mini-icon">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M21 3 10.5 13.5M21 3l-7 18-3.5-7.5L3 10z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <h3 className="text-lg font-semibold tracking-[-.02em]">
                        Place your order
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-6 text-muted">
                      Add your link, confirm the quantity, and track it from
                      your dashboard.
                    </p>
                    <span className="step-action mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-mint">
                      That&apos;s it <span aria-hidden="true">✓</span>
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </section>
          {/* Blog */}
          <section
            id="blog"
            className="section-divider relative isolate overflow-hidden site-container section-space ghost-section"
            aria-label="Growoxa blog"
          >
            <span
              className="ghost-heading"
              data-ghost-text="JOURNAL"
              aria-hidden="true"
            >
              JOURNAL
            </span>
            <div className="max-w-2xl">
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
                Blog
              </p>
              <h2 className="section-title">
                Ideas for your next <span className="text-lime">campaign.</span>
              </h2>
              <p className="section-copy">
                Practical playbooks, campaign planning tips, and clear metrics
                to help you make your next move with confidence.
              </p>
            </div>
            <div className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
              <Link
                href="/blog/plan-instagram-campaign/"
                aria-label="Read article: A better way to plan your next Instagram campaign"
                className="blog-card soft-card group flex flex-col overflow-hidden"
              >
                <div className="blog-card-art blog-art-one relative h-56 overflow-hidden">
                  <Image
                    className="blog-card-image"
                    src="/assets/blog/pulsegrow-blog-instagram-campaign.png"
                    width={1200}
                    height={675}
                    alt="Illustration of a phone with a photo grid and planning calendar, floating heart icons and a checklist card."
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                  <span className="blog-card-tag">Instagram</span>
                </div>
                <div className="blog-card-body p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span>Growth guide</span>
                    <span aria-hidden="true">·</span>
                    <span>6 min read</span>
                  </div>
                  <h3 className="blog-card-title mt-3 text-[15px] font-semibold leading-6">
                    A better way to plan your next Instagram campaign
                  </h3>
                  <p className="blog-card-excerpt mt-2 text-xs leading-6">
                    Set a clear objective, build a realistic posting rhythm, and
                    use simple checkpoints to learn what resonates with your
                    audience.
                  </p>
                  <span className="blog-read-link mt-auto inline-flex items-center gap-2 pt-5 text-[11px] font-bold text-mint">
                    Read article{" "}
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10h12m-5-5 5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
              <Link
                href="/blog/simple-profitable-reseller-workflow/"
                aria-label="Read article: How to build a simple, profitable reseller workflow"
                className="blog-card soft-card group flex flex-col overflow-hidden"
              >
                <div className="blog-card-art blog-art-two relative h-56 overflow-hidden">
                  <Image
                    className="blog-card-image"
                    src="/assets/blog/pulsegrow-blog-reseller-workflow.png"
                    width={1200}
                    height={675}
                    alt="Illustration of a workflow diagram with request, order, tracking and delivery stages plus a dashboard card."
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                  <span className="blog-card-tag">For resellers</span>
                </div>
                <div className="blog-card-body p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span>Playbook</span>
                    <span aria-hidden="true">·</span>
                    <span>4 min read</span>
                  </div>
                  <h3 className="blog-card-title mt-3 text-[15px] font-semibold leading-6">
                    How to build a simple, profitable reseller workflow
                  </h3>
                  <p className="blog-card-excerpt mt-2 text-xs leading-6">
                    Shape a reliable offer with predictable margins, a
                    repeatable order flow, and clear tracking for every client
                    request.
                  </p>
                  <span className="blog-read-link mt-auto inline-flex items-center gap-2 pt-5 text-[11px] font-bold text-mint">
                    Read article{" "}
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10h12m-5-5 5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
              <Link
                href="/blog/meaningful-metrics-audience-growth/"
                aria-label="Read article: Meaningful metrics to watch as your audience grows"
                className="blog-card soft-card group flex flex-col overflow-hidden"
              >
                <div className="blog-card-art blog-art-three relative h-56 overflow-hidden">
                  <Image
                    className="blog-card-image"
                    src="/assets/blog/pulsegrow-blog-metrics.png"
                    width={1200}
                    height={675}
                    alt="Illustration of an analytics scorecard dashboard with charts trending upward."
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                  <span className="blog-card-tag">Social strategy</span>
                </div>
                <div className="blog-card-body p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span>Insights</span>
                    <span aria-hidden="true">·</span>
                    <span>5 min read</span>
                  </div>
                  <h3 className="blog-card-title mt-3 text-[15px] font-semibold leading-6">
                    Meaningful metrics to watch as your audience grows
                  </h3>
                  <p className="blog-card-excerpt mt-2 text-xs leading-6">
                    Look beyond vanity counts with a simple scorecard for reach,
                    saves, engagement, and signals of lasting audience growth.
                  </p>
                  <span className="blog-read-link mt-auto inline-flex items-center gap-2 pt-5 text-[11px] font-bold text-mint">
                    Read article{" "}
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10h12m-5-5 5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            </div>
            <div className="mt-8 flex justify-center">
              <Link
                href="/blog/"
                className="btn-secondary min-h-11 px-5 text-xs"
              >
                View all articles{" "}
                <svg
                  className="h-4 w-4 text-mint"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10h12m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </section>
          {/* Testimonials */}
          <section
            id="reviews"
            className="section-divider border-y border-white/[0.055] bg-[#09140f]"
          >
            <div className="relative isolate overflow-hidden ghost-section site-container section-space">
              <span
                className="ghost-heading"
                data-ghost-text="REAL STORIES"
                aria-hidden="true"
              >
                REAL STORIES
              </span>
              <div className="max-w-2xl">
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
                  Testimonials
                </p>
                <h2 className="section-title">
                  What customers <span className="text-lime">value.</span>
                </h2>
                <p className="section-copy">
                  Real stories from creators, agencies and brands growing with
                  Growoxa.
                </p>
              </div>
              <TestimonialMarquee />
              <div
                id="review-carousel"
                className="review-carousel mt-9 lg:hidden"
                aria-label="Customer reviews"
                tabIndex={0}
              >
                <article className="review-card premium-card soft-card p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className="text-[11px] tracking-[.12em] text-lime"
                      aria-label="Five stars"
                    >
                      ★★★★★
                    </div>
                    <span className="review-platform">Instagram</span>
                  </div>
                  <blockquote className="mt-5 text-sm leading-7 text-slate-200">
                    “The dashboard is clear, and I can track client orders in
                    one place. It has saved me a few hours every week.”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#385f4a] text-[11px] font-bold text-lime">
                      AM
                    </span>
                    <div>
                      <p className="text-xs font-semibold">Ava M.</p>
                      <p className="mt-1 text-[11px] text-muted">
                        Social media manager
                      </p>
                    </div>
                  </div>
                </article>
                <article className="review-card premium-card soft-card p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className="text-[11px] tracking-[.12em] text-lime"
                      aria-label="Five stars"
                    >
                      ★★★★★
                    </div>
                    <span className="review-platform">YouTube</span>
                  </div>
                  <blockquote className="mt-5 text-sm leading-7 text-slate-200">
                    “The support team gets back to me, and the order history
                    makes it easy to check what’s running during a launch.”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#344d72] text-[11px] font-bold text-[#a9c8ff]">
                      JL
                    </span>
                    <div>
                      <p className="text-xs font-semibold">Jonah L.</p>
                      <p className="mt-1 text-[11px] text-muted">
                        Agency founder
                      </p>
                    </div>
                  </div>
                </article>
                <article className="review-card premium-card soft-card p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className="text-[11px] tracking-[.12em] text-lime"
                      aria-label="Five stars"
                    >
                      ★★★★★
                    </div>
                    <span className="review-platform">Agency</span>
                  </div>
                  <blockquote className="mt-5 text-sm leading-7 text-slate-200">
                    “I started with a small test, checked the delivery notes,
                    then scaled the services that fit my clients.”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#714653] text-[11px] font-bold text-[#ffd0dc]">
                      RK
                    </span>
                    <div>
                      <p className="text-xs font-semibold">Riya K.</p>
                      <p className="mt-1 text-[11px] text-muted">
                        Content creator
                      </p>
                    </div>
                  </div>
                </article>
              </div>
              <div className="review-controls mt-5 flex items-center justify-between md:hidden">
                <div className="flex items-center gap-2">
                  <button
                    id="review-prev"
                    type="button"
                    className="carousel-arrow"
                    aria-label="Previous review"
                    aria-controls="review-carousel"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4 rotate-180"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10h12m-5-5 5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    id="review-next"
                    type="button"
                    className="carousel-arrow"
                    aria-label="Next review"
                    aria-controls="review-carousel"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10h12m-5-5 5 5-5 5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div
                  className="flex items-center gap-2"
                  role="group"
                  aria-label="Choose a review"
                >
                  <button
                    className="review-dot is-active"
                    type="button"
                    data-review-dot={0}
                    aria-label="Show review 1"
                    aria-current="true"
                  />
                  <button
                    className="review-dot"
                    type="button"
                    data-review-dot={1}
                    aria-label="Show review 2"
                  />
                  <button
                    className="review-dot"
                    type="button"
                    data-review-dot={2}
                    aria-label="Show review 3"
                  />
                </div>
                <span
                  id="review-position"
                  className="text-[11px] text-muted"
                  aria-live="polite"
                >
                  1 / 3
                </span>
              </div>
            </div>
          </section>
          {/* FAQ */}
          <section
            id="faq"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f] ghost-section"
          >
            <span
              className="ghost-heading"
              data-ghost-text="QUESTIONS"
              aria-hidden="true"
            >
              QUESTIONS
            </span>
            <div className="site-container section-space grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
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
                  FAQ
                </p>
                <h2 className="section-title">
                  Got questions?
                  <br />
                  <span className="text-lime">We&apos;ve got answers.</span>
                </h2>
                <p className="section-copy">
                  Find quick answers to common questions about our services,
                  orders, payments, delivery and support.
                </p>
                <Link
                  href="/services/"
                  className="btn-primary mt-8 min-h-[52px] px-6"
                >
                  Explore services{" "}
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4 transition"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.2 10h11.6m-4.7-4.7 4.7 4.7-4.7 4.7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
              <div className="space-y-2.5" id="faq-list">
                <article
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="true"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="true"
                      aria-controls="faq-a1"
                    >
                      <span>What is an SMM panel and how does it work?</span>
                      <span className="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg font-normal text-slate-300 transition">
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3v10M3 8h10"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id="faq-a1" className="faq-answer" aria-hidden="false">
                    <div>
                      <p className="pb-5 pr-10 text-xs leading-6 text-muted">
                        An SMM panel helps you grow your social media with fast
                        and reliable services. Choose what you need, place an
                        order, and track the results easily.
                      </p>
                    </div>
                  </div>
                </article>
                <article
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="false"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="false"
                      aria-controls="faq-a2"
                    >
                      <span>
                        How quickly will my order start after payment?
                      </span>
                      <span className="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg font-normal text-slate-300 transition">
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3v10M3 8h10"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id="faq-a2" className="faq-answer" aria-hidden="true">
                    <div>
                      <p className="pb-5 pr-10 text-xs leading-6 text-muted">
                        Start times vary by service. Many orders begin within a
                        few minutes, while some can take longer during busy
                        periods. Each service listing shows an estimated start
                        time before you order.
                      </p>
                    </div>
                  </div>
                </article>
                <article
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="false"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="false"
                      aria-controls="faq-a3"
                    >
                      <span>Which social media platforms do you support?</span>
                      <span className="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg font-normal text-slate-300 transition">
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3v10M3 8h10"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id="faq-a3" className="faq-answer" aria-hidden="true">
                    <div>
                      <p className="pb-5 pr-10 text-xs leading-6 text-muted">
                        YouTube, Facebook, Instagram, TikTok, Telegram, X,
                        LinkedIn, Discord, Spotify, Twitch, SoundCloud and
                        website traffic — 1,200+ services in one panel.
                      </p>
                    </div>
                  </div>
                </article>
                <article
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="false"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="false"
                      aria-controls="faq-a4"
                    >
                      <span>Can I track the status of my order?</span>
                      <span className="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg font-normal text-slate-300 transition">
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3v10M3 8h10"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id="faq-a4" className="faq-answer" aria-hidden="true">
                    <div>
                      <p className="pb-5 pr-10 text-xs leading-6 text-muted">
                        Yes. Every order gets an ID you can follow from your
                        dashboard, with live status changes kept together in one
                        order history.
                      </p>
                    </div>
                  </div>
                </article>
                <article
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="false"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="false"
                      aria-controls="faq-a5"
                    >
                      <span>What should I do if my order is delayed?</span>
                      <span className="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg font-normal text-slate-300 transition">
                        <svg
                          viewBox="0 0 16 16"
                          className="h-3.5 w-3.5"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 3v10M3 8h10"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div id="faq-a5" className="faq-answer" aria-hidden="true">
                    <div>
                      <p className="pb-5 pr-10 text-xs leading-6 text-muted">
                        Contact support with your order ID. Eligible services
                        carry a refill window, and our team is around 24/7 to
                        help.
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>
          {/* CTA */}
          <section
            id="signup"
            className="section-divider site-container py-16 sm:py-20"
          >
            <div className="cta-surface relative overflow-hidden rounded-[28px] border border-mint/15 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <div className="cta-layout relative z-10 grid gap-8 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-10">
                <div className="cta-copy">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.07] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Make
                    your next move
                  </span>
                  <h2 className="cta-heading mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl xl:text-5xl">
                    Ready to grow?
                    <span className="cta-heading-accent block text-lime">
                      Let&apos;s get started.
                    </span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                    Find the right services for your next campaign, compare the
                    details up front, and keep every order easy to follow.
                  </p>
                  <div className="cta-benefits mt-5 flex flex-wrap gap-x-5 gap-y-3 text-[11px] font-medium text-slate-200">
                    <span className="inline-flex items-center gap-2">
                      <span className="cta-benefit-check" aria-hidden="true">
                        ✓
                      </span>
                      No setup fee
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
                      Track orders in one place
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
                      href="/services/"
                      className="btn-secondary min-h-[52px] px-6"
                    >
                      Explore services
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
        {/* Footer */}
        <SiteFooter />
      </div>
      {/* Floating support shortcut */}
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
