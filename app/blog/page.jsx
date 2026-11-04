import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
import BlogGrid from "../../components/site/BlogGrid";
export const metadata = {
  title: "Blog | Growoxa: Playbooks, guides and insights",
  description:
    "Practical playbooks, campaign planning tips and clear metrics to help you make your next move with confidence.",
  alternates: {
    canonical: "https://growoxa.com/blog/",
  },
  openGraph: {
    title: "Blog | Growoxa: Playbooks, guides and insights",
    description:
      "Practical playbooks, campaign planning tips and clear metrics to help you make your next move with confidence.",
    type: "website",
    url: "https://growoxa.com/blog/",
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
        {/* Navigation: shared home-page component, with Blog active. */}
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
              <Link className="nav-link transition" href="/services/">
                Services
              </Link>
              <Link className="nav-link transition" href="/api/">
                API
              </Link>
              <Link
                className="nav-link transition"
                href="/blog/"
                aria-current="location"
              >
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
                aria-current="location"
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
            id="blog-hero"
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="blog-title"
          >
            <Image
              className="about-hero-mesh"
              src="/assets/pulsegrow-blog-hero-bg.png"
              width={1600}
              height={900}
              alt="Growoxa blog page hero background with social media growth content"
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              quality={90}
              loading="eager"
            />
            <div
              className="pointer-events-none absolute inset-0"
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
                  <span>Journal</span>
                </div>
                <h1
                  id="blog-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  Ideas for your{" "}
                  <span className="text-lime">next campaign</span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  Practical playbooks, campaign planning tips and clear metrics
                  to help you make your next move with confidence.
                </p>
                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <a href="#articles" className="btn-primary min-h-[52px] px-6">
                    Browse articles{" "}
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4 transition"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 4.2v11.6m-4.7-4.7 4.7 4.7 4.7-4.7"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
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
              </div>
            </div>
          </section>
          {/* Featured article */}
          <section
            id="featured"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f] ghost-section"
            aria-labelledby="featured-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="FEATURED"
              aria-hidden="true"
            >
              FEATURED
            </span>
            <div className="site-container section-space">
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
                  FEATURED ARTICLE
                </p>
                <h2 id="featured-title" className="section-title">
                  Start with <span className="text-lime">this one</span>
                </h2>
              </div>
              <article
                data-about-reveal
                className="featured-card premium-card mt-9 grid overflow-hidden rounded-2xl border border-white/[0.08] md:grid-cols-2"
                aria-labelledby="featured-article-title"
              >
                <Link
                  href="/blog/planning-video-launch-week-checklist/"
                  className="featured-media block min-h-[240px] md:min-h-[320px]"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src="/assets/blog/pulsegrow-blog-youtube-launch.png"
                    width={1200}
                    height={675}
                    alt="Featured blog article illustration about social media growth"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    quality={90}
                  />
                </Link>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tag-chip">Social strategy</span>
                    <span className="text-[11px] text-muted">
                      Guide · 5 min read
                    </span>
                  </div>
                  <h3
                    id="featured-article-title"
                    className="mt-4 text-2xl font-semibold leading-snug tracking-[-.03em] text-white sm:text-3xl"
                  >
                    Planning a video launch week: a simple checklist
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    A calm, day-by-day plan for release week: what to prepare,
                    when to post, and how to keep momentum after launch day.
                  </p>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[.14em] text-muted">
                    <time dateTime="2026-10-06">Oct 6, 2026</time> · Growoxa
                    Team
                  </p>
                  <div className="mt-6">
                    <Link
                      href="/blog/planning-video-launch-week-checklist/"
                      className="btn-primary min-h-[52px] px-6"
                    >
                      Read article{" "}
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
                </div>
              </article>
            </div>
          </section>
          {/* Filters + article grid */}
          <section
            id="articles"
            className="section-divider site-container section-space"
            aria-labelledby="articles-title"
          >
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
                BROWSE
              </p>
              <h2 id="articles-title" className="section-title">
                All <span className="text-lime">articles</span>
              </h2>
              <p className="section-copy">
                Filter by topic or search by keyword — every guide stays short,
                practical and easy to act on.
              </p>
            </div>
            <BlogGrid />
          </section>
          {/* Newsletter strip */}
          <section
            id="newsletter"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f]"
            aria-labelledby="newsletter-title"
          >
            <div className="site-container py-14 sm:py-16">
              <div
                data-about-reveal
                className="panel-card premium-card grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-12"
              >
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
                    NEWSLETTER
                  </p>
                  <h2 id="newsletter-title" className="section-title">
                    Stay in the loop.
                  </h2>
                  <p className="section-copy">
                    Occasional ideas for your next big move. No spam.
                  </p>
                </div>
                <div>
                  <form
                    id="blog-newsletter-form"
                    className="pg-form"
                    noValidate
                  >
                    <label className="pg-label" htmlFor="blog-newsletter-email">
                      Email address
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <input
                        id="blog-newsletter-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        data-validate
                        data-field-label="Email address"
                        data-error-id="blog-newsletter-email-error"
                        aria-describedby="blog-newsletter-email-error"
                        aria-invalid="false"
                        placeholder="Your email address"
                        className="pg-control min-w-0 flex-1"
                      />
                      <button
                        type="submit"
                        data-submit-button
                        className="btn-primary min-h-[52px] px-6"
                      >
                        <span data-submit-label>Subscribe</span>
                        <span data-submit-progress hidden>
                          <span className="form-spinner" aria-hidden="true" />{" "}
                          Subscribing…
                        </span>
                      </button>
                    </div>
                    <p
                      id="blog-newsletter-email-error"
                      className="pg-error"
                      hidden
                    />
                    <p
                      id="blog-newsletter-status"
                      className="pg-status mt-3"
                      role="status"
                      aria-live="polite"
                      hidden
                    />
                  </form>
                </div>
              </div>
            </div>
          </section>
          {/* Shared home-page CTA */}
          <section
            id="signup"
            className="section-divider site-container py-16 sm:py-20"
            aria-labelledby="cta-title"
          >
            <div className="cta-surface relative overflow-hidden rounded-[28px] border border-mint/15 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <div className="cta-layout relative z-10 grid gap-8 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-10">
                <div className="cta-copy">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.07] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Make
                    your next move
                  </span>
                  <h2
                    id="cta-title"
                    className="cta-heading mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl xl:text-5xl"
                  >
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
        {/* Footer: shared home-page component. */}
        <SiteFooter active="blog" />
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
          "/scripts/blog/posts.js?v=20261009-blog",
          "/scripts/blog/blog.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
