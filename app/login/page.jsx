import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Log in | PulseGrow",
  description: "Log in to your PulseGrow dashboard to place and track orders.",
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
        {/* Shared site navigation. */}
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
                aria-current="page"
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
                  aria-current="page"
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
            className="auth-page section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="login-title"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="hero-orb pointer-events-none absolute -right-36 top-24 h-64 w-64 rounded-full sm:h-[420px] sm:w-[420px]" />
            <div className="site-container relative section-space">
              <div className="auth-layout grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
                <section
                  data-about-reveal
                  className="auth-form-card premium-card relative z-10 rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-5 sm:p-8 lg:p-9"
                  aria-labelledby="login-title"
                >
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
                    WELCOME BACK
                  </p>
                  <h1
                    id="login-title"
                    className="max-w-xl text-3xl font-semibold leading-[1.12] tracking-[-.05em] text-white sm:text-4xl lg:text-[3.3rem]"
                  >
                    Log in to your <span className="text-lime">dashboard.</span>
                  </h1>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                    Pick up where you left off and keep every order easy to
                    follow.
                  </p>
                  <div className="pg-demo-notice mt-6" role="note">
                    <span className="pg-demo-notice-mark" aria-hidden="true">
                      i
                    </span>
                    <p>
                      <strong>Demo only:</strong> authentication isn’t
                      connected. Your credentials are not checked, sent or
                      saved.
                    </p>
                  </div>
                  <form
                    id="login-form"
                    className="pg-form mt-7 space-y-5"
                    method="post"
                    noValidate
                  >
                    <div className="pg-field">
                      <label className="pg-label" htmlFor="login-email">
                        Email address
                      </label>
                      <input
                        className="pg-control"
                        id="login-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        data-validate
                        data-field-label="Email address"
                        data-error-id="login-email-error"
                        aria-describedby="login-email-help login-email-error"
                        aria-invalid="false"
                      />
                      <p className="pg-help" id="login-email-help">
                        Use the email linked to your account.
                      </p>
                      <p className="pg-error" id="login-email-error" hidden />
                    </div>
                    <div className="pg-field">
                      <label className="pg-label" htmlFor="login-password">
                        Password
                      </label>
                      <div className="pg-password-wrap">
                        <input
                          className="pg-control pg-password-control"
                          id="login-password"
                          name="password"
                          type="password"
                          autoComplete="current-password"
                          required
                          data-validate
                          data-field-label="Password"
                          data-error-id="login-password-error"
                          aria-describedby="login-password-error"
                          aria-invalid="false"
                        />
                        <button
                          className="pg-password-toggle"
                          type="button"
                          data-password-toggle
                          aria-controls="login-password"
                          aria-label="Show password"
                          aria-pressed="false"
                        >
                          <svg
                            data-password-show-icon
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M2.2 10s2.8-4.6 7.8-4.6 7.8 4.6 7.8 4.6-2.8 4.6-7.8 4.6S2.2 10 2.2 10Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx={10}
                              cy={10}
                              r="2.1"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <svg
                            data-password-hide-icon
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                            hidden
                          >
                            <path
                              d="m3 3 14 14M8.6 5.7c.5-.2 1-.3 1.4-.3 5 0 7.8 4.6 7.8 4.6a13 13 0 0 1-2.2 2.7M5.6 5.7C3.4 7 2.2 10 2.2 10s2.8 4.6 7.8 4.6c.8 0 1.6-.2 2.2-.4M8.2 8.2a2.5 2.5 0 0 0 3.6 3.6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                      <p
                        className="pg-error"
                        id="login-password-error"
                        hidden
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label
                        className="pg-checkbox-label"
                        htmlFor="login-remember"
                      >
                        <input
                          className="pg-checkbox"
                          id="login-remember"
                          name="remember"
                          type="checkbox"
                          defaultValue="yes"
                        />
                        <span>Remember me</span>
                      </label>
                      <Link
                        className="text-xs font-semibold text-mint underline decoration-mint/30 underline-offset-4 transition hover:text-lime"
                        href="/forgot-password/"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <p
                      id="login-status"
                      className="pg-status"
                      role="status"
                      aria-live="polite"
                      hidden
                    />
                    <button
                      className="btn-primary pg-submit w-full min-h-[52px]"
                      type="submit"
                      data-submit-button
                    >
                      <span data-submit-label>
                        Log in <span aria-hidden="true">↗</span>
                      </span>
                      <span data-submit-progress hidden>
                        <span className="form-spinner" aria-hidden="true" />{" "}
                        Preparing…
                      </span>
                    </button>
                  </form>
                  <p className="mt-6 text-center text-sm text-muted">
                    New to PulseGrow?{" "}
                    <Link
                      className="font-semibold text-lime underline decoration-lime/30 underline-offset-4"
                      href="/register/"
                    >
                      Create a free account
                    </Link>
                  </p>
                </section>
                <aside
                  data-about-reveal
                  className="auth-visual auth-visual-login premium-card relative hidden min-h-[650px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1711] lg:block"
                  aria-label="PulseGrow dashboard inspiration"
                >
                  <Image
                    className="auth-visual-image"
                    src="/assets/pulsegrow-auth-login.png"
                    width={880}
                    height={1100}
                    alt="Illustrated creator reviewing campaign orders and a growth chart on a laptop."
                    fetchPriority="high"
                    decoding="async"
                    quality={90}
                    loading="eager"
                  />
                  <span
                    className="auth-visual-glow auth-visual-glow-top"
                    aria-hidden="true"
                  />
                  <div className="auth-visual-shade" aria-hidden="true" />
                  <div className="auth-visual-content">
                    <div
                      className="auth-stat-row"
                      aria-label="PulseGrow statistics"
                    >
                      <div className="auth-stat-chip">
                        <strong>2.4M+</strong>
                        <span>Orders delivered</span>
                      </div>
                      <div className="auth-stat-chip">
                        <strong>24/7</strong>
                        <span>Support available</span>
                      </div>
                    </div>
                    <article
                      className="auth-testimonial-card premium-card"
                      aria-label="Customer testimonial"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className="text-[11px] tracking-[.12em] text-lime"
                          aria-label="Five stars"
                        >
                          ★★★★★
                        </span>
                        <span className="text-[10px] uppercase tracking-[.13em] text-muted">
                          Ava M. · Social media manager
                        </span>
                      </div>
                      <blockquote className="mt-3 text-sm leading-6 text-slate-100">
                        “The dashboard is clear, and I can track client orders
                        in one place. It has saved me a few hours every week.”
                      </blockquote>
                    </article>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </main>
        {/* Shared site footer. */}
        <footer
          id="footer"
          className="section-divider footer-section relative isolate overflow-hidden border-t border-white/[0.07] bg-[#060e0a]"
        >
          <div className="footer-wordmark" aria-hidden="true">
            GROWOXA
          </div>
          <div className="site-container relative z-10 py-12 sm:py-14">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr] lg:gap-12">
              <div>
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
                <p className="mt-4 max-w-xs text-xs leading-6 text-muted">
                  Thoughtful tools for creators, brands and agencies ready to
                  grow their social presence.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white">Explore</h3>
                <ul className="mt-4 space-y-3 text-xs text-muted">
                  <li>
                    <Link href="/about/" className="transition">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/" className="transition">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/api/" className="transition">
                      API
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/" className="transition">
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white">
                  Help &amp; support
                </h3>
                <ul className="mt-4 space-y-3 text-xs text-muted">
                  <li>
                    <Link href="/contact/" className="transition">
                      Contact support
                    </Link>
                  </li>
                  <li>
                    <a
                      href="mailto:support@pulsegrow.com"
                      className="transition"
                    >
                      Email support
                    </a>
                  </li>
                  <li>
                    <Link href="/terms-of-service/" className="transition">
                      Terms of service
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy/" className="transition">
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/refund-policy/" className="transition">
                      Refund policy
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white">
                  Stay in the loop
                </h3>
                <p className="mt-4 text-xs leading-5 text-muted">
                  Occasional ideas for your next big move. No spam.
                </p>
                <form
                  id="newsletter-form"
                  className="pg-form mt-3 flex gap-2"
                  noValidate
                >
                  <label className="sr-only" htmlFor="newsletter-email">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    data-validate
                    data-field-label="Email address"
                    data-error-id="newsletter-email-error"
                    aria-describedby="newsletter-email-error"
                    aria-invalid="false"
                    placeholder="Your email address"
                    className="pg-control pg-newsletter-control min-w-0 flex-1"
                  />
                  <button
                    id="newsletter-submit"
                    type="submit"
                    data-submit-button
                    className="newsletter-submit flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime text-night transition"
                    aria-label="Subscribe"
                    aria-busy="false"
                  >
                    <span data-submit-label>
                      <svg
                        viewBox="0 0 20 20"
                        className="h-4 w-4"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10h12m-5-5 5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span data-submit-progress hidden>
                      <span className="form-spinner" aria-hidden="true" />
                    </span>
                  </button>
                </form>
                <p id="newsletter-email-error" className="pg-error" hidden />
                <p
                  id="newsletter-message"
                  className="pg-newsletter-status mt-2 min-h-4 text-[11px] text-mint"
                  role="status"
                  aria-live="polite"
                  hidden
                />
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.07] pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                © <span id="year">2026</span> Growoxa. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span>Made for creators who keep moving</span>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 transition"
                >
                  Back to top{" "}
                  <svg
                    viewBox="0 0 20 20"
                    className="h-3.5 w-3.5"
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
                </Link>
              </div>
            </div>
            <p className="mt-4 max-w-4xl text-[11px] leading-5 text-slate-400">
              Growoxa is a concept site. Service names, prices, statistics,
              payment options and reviews are examples; replace them with
              verified panel details before launch. Follow the terms and
              policies of each social platform.
            </p>
          </div>
        </footer>
      </div>
      <Link
        href="/contact/"
        className="float-support fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-lime text-night transition focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-night"
        aria-label="Email PulseGrow support"
        title="Contact support"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 18.5 3.8 21l4-1.1c1.3.7 2.7 1.1 4.2 1.1 5 0 9-3.7 9-8.3s-4-8.2-9-8.2-9 3.7-9 8.2c0 2.2.9 4.2 2.4 5.8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 12h.01M12 12h.01M16 12h.01"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </Link>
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
          "/scripts/page-forms.js?v=20261009-api",
        ]}
      />
    </>
  );
}
