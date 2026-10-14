import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Create your account | PulseGrow",
  description:
    "Create a free PulseGrow account and start your next campaign in minutes.",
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
                className="px-3 py-2 text-[13px] font-semibold text-slate-200 transition"
              >
                Log in
              </Link>
              <Link
                href="/register/"
                aria-current="page"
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
                  aria-current="page"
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
            aria-labelledby="register-title"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="hero-orb pointer-events-none absolute -right-36 top-24 h-64 w-64 rounded-full sm:h-[420px] sm:w-[420px]" />
            <div className="site-container relative section-space">
              <div className="auth-layout grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
                <aside
                  data-about-reveal
                  className="auth-visual auth-visual-register premium-card relative hidden min-h-[650px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1711] lg:order-1 lg:block"
                  aria-label="A creator getting a campaign ready to launch"
                >
                  <Image
                    className="auth-visual-image"
                    src="/assets/pulsegrow-auth-register.png"
                    width={900}
                    height={1099}
                    alt="Illustrated creator preparing a new campaign beside a glowing rocket and checklist."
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
                  <div className="auth-visual-content auth-visual-register-content">
                    <ul className="auth-benefit-list">
                      <li>
                        <span className="pg-check" aria-hidden="true">
                          ✓
                        </span>
                        No setup fee
                      </li>
                      <li>
                        <span className="pg-check" aria-hidden="true">
                          ✓
                        </span>
                        Clear service details
                      </li>
                      <li>
                        <span className="pg-check" aria-hidden="true">
                          ✓
                        </span>
                        Track orders in one place
                      </li>
                    </ul>
                    <div
                      className="auth-social-proof"
                      aria-label="Rated 4.9 out of 5. Loved by creators and agencies. More than 32 thousand happy customers."
                    >
                      <span className="text-lime" aria-hidden="true">
                        ★★★★★
                      </span>
                      <span>
                        <strong>4.9/5</strong> · Loved by creators &amp;
                        agencies · <strong>32k+</strong> happy customers
                      </span>
                    </div>
                  </div>
                </aside>
                <section
                  data-about-reveal
                  className="auth-form-card premium-card relative z-10 rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-5 sm:p-8 lg:order-2 lg:p-9"
                  aria-labelledby="register-title"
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
                    GET STARTED
                  </p>
                  <h1
                    id="register-title"
                    className="max-w-xl text-3xl font-semibold leading-[1.12] tracking-[-.05em] text-white sm:text-4xl lg:text-[3.3rem]"
                  >
                    Create your <span className="text-lime">free account.</span>
                  </h1>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                    Start your next campaign in minutes. No setup fee, no
                    commitments.
                  </p>
                  <div className="pg-demo-notice mt-6" role="note">
                    <span className="pg-demo-notice-mark" aria-hidden="true">
                      i
                    </span>
                    <p>
                      <strong>Demo only:</strong> registration isn’t connected.
                      No account will be created and your details are not saved.
                    </p>
                  </div>
                  <form
                    id="register-form"
                    className="pg-form mt-7 space-y-4"
                    method="post"
                    noValidate
                  >
                    <div className="pg-field">
                      <label className="pg-label" htmlFor="register-name">
                        Full name
                      </label>
                      <input
                        className="pg-control"
                        id="register-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        data-validate
                        data-field-label="Full name"
                        data-error-id="register-name-error"
                        aria-describedby="register-name-error"
                        aria-invalid="false"
                      />
                      <p className="pg-error" id="register-name-error" hidden />
                    </div>
                    <div className="pg-field">
                      <label className="pg-label" htmlFor="register-email">
                        Email address
                      </label>
                      <input
                        className="pg-control"
                        id="register-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        data-validate
                        data-field-label="Email address"
                        data-error-id="register-email-error"
                        aria-describedby="register-email-error"
                        aria-invalid="false"
                      />
                      <p
                        className="pg-error"
                        id="register-email-error"
                        hidden
                      />
                    </div>
                    <div className="pg-field">
                      <label className="pg-label" htmlFor="register-password">
                        Password
                      </label>
                      <div className="pg-password-wrap">
                        <input
                          className="pg-control pg-password-control"
                          id="register-password"
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          minLength={8}
                          required
                          data-validate
                          data-field-label="Password"
                          data-error-id="register-password-error"
                          aria-describedby="register-password-help register-password-error"
                          aria-invalid="false"
                        />
                        <button
                          className="pg-password-toggle"
                          type="button"
                          data-password-toggle
                          aria-controls="register-password"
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
                      <p className="pg-help" id="register-password-help">
                        Use 8+ characters. A mix of letters, numbers, or symbols
                        makes it stronger.
                      </p>
                      <div
                        className="pg-strength-meter mt-2"
                        id="register-strength"
                        role="meter"
                        aria-label="Password strength"
                        aria-valuemin={0}
                        aria-valuemax={4}
                        aria-valuenow={0}
                        data-strength={0}
                      >
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                      <p
                        id="register-strength-text"
                        className="pg-strength-text"
                      >
                        Password strength: not entered
                      </p>
                      <p
                        className="pg-error"
                        id="register-password-error"
                        hidden
                      />
                    </div>
                    <div className="pg-field">
                      <label
                        className="pg-label"
                        htmlFor="register-confirm-password"
                      >
                        Confirm password
                      </label>
                      <div className="pg-password-wrap">
                        <input
                          className="pg-control pg-password-control"
                          id="register-confirm-password"
                          name="confirm_password"
                          type="password"
                          autoComplete="new-password"
                          required
                          data-validate
                          data-equals="register-password"
                          data-field-label="Confirm password"
                          data-error-id="register-confirm-password-error"
                          aria-describedby="register-confirm-password-error"
                          aria-invalid="false"
                        />
                        <button
                          className="pg-password-toggle"
                          type="button"
                          data-password-toggle
                          aria-controls="register-confirm-password"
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
                        id="register-confirm-password-error"
                        hidden
                      />
                    </div>
                    <div className="pg-field">
                      <label
                        className="pg-checkbox-label pg-terms-label"
                        htmlFor="register-terms"
                      >
                        <input
                          className="pg-checkbox"
                          id="register-terms"
                          name="accepted_terms"
                          type="checkbox"
                          defaultValue="yes"
                          required
                          data-validate
                          data-field-label="Terms agreement"
                          data-error-id="register-terms-error"
                          aria-describedby="register-terms-help register-terms-error"
                          aria-invalid="false"
                        />
                        <span>
                          I agree to the{" "}
                          <Link href="/terms-of-service/">Terms of Service</Link> and{" "}
                          <Link href="/privacy-policy/">Privacy Policy</Link>.
                        </span>
                      </label>
                      <p className="pg-help" id="register-terms-help">
                        Legal pages are placeholders and must be added before
                        launch.
                      </p>
                      <p
                        className="pg-error"
                        id="register-terms-error"
                        hidden
                      />
                    </div>
                    <p
                      id="register-status"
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
                        Create free account <span aria-hidden="true">↗</span>
                      </span>
                      <span data-submit-progress hidden>
                        <span className="form-spinner" aria-hidden="true" />{" "}
                        Preparing…
                      </span>
                    </button>
                  </form>
                  <p className="mt-6 text-center text-sm text-muted">
                    Already have an account?{" "}
                    <Link
                      className="font-semibold text-lime underline decoration-lime/30 underline-offset-4"
                      href="/login/"
                    >
                      Log in
                    </Link>
                  </p>
                </section>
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
