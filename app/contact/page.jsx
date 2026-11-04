import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
import { getSiteSettings } from "../../lib/siteSettings";
export const metadata = {
  title: "Contact Us | Growoxa",
  description:
    "Get in touch with the Growoxa support team. Questions about orders, payments or services? We're here 24/7.",
  openGraph: {
    title: "Contact Us | Growoxa",
    description:
      "Get in touch with the Growoxa support team. Questions about orders, payments or services? We're here 24/7.",
    type: "website",
    images: [
      {
        url: "/assets/growoxa-logo-transparent.png",
        width: 1271,
        height: 291,
      },
    ],
  },
};

export default async function Page() {
  const settings = await getSiteSettings();

  const supportEmail = settings.support_email || "support@growoxa.com";
  const responseTime = settings.response_time || "within a few hours";
  const whatsappUrl = settings.whatsapp_url || "";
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
              <Link className="nav-link transition" href="/blog/">
                Blog
              </Link>
              <Link
                className="nav-link transition"
                href="/contact/"
                aria-current="page"
              >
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
              >
                Blog
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/contact/"
                aria-current="page"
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
            id="contact-hero"
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="contact-title"
          >
            <Image
              className="about-hero-mesh"
              src="/assets/pulsegrow-contact-hero-bg.png"
              width={1600}
              height={900}
              alt="Contact page hero background showing support channels and customer service"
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
                  <span>Contact · 24/7 support</span>
                </div>
                <h1
                  id="contact-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  We&apos;re here{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    when you need us.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  Questions about an order, payments or services? Find the right
                  support option below. For a live reply, email our team
                  directly.
                </p>
                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <a
                    href="#contact-form-section"
                    className="btn-primary min-h-[52px] px-6"
                  >
                    Send us a message <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={`mailto:${supportEmail}`}
                    className="btn-secondary min-h-[52px] px-6"
                  >
                    Email support
                  </a>
                </div>
              </div>
            </div>
          </section>
          <section
            id="contact-options"
            className="section-divider site-container section-space"
            aria-labelledby="contact-options-title"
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
                HOW CAN WE HELP?
              </p>
              <h2 id="contact-options-title" className="section-title">
                A few ways to reach{" "}
                <span className="text-lime">the right person</span>
              </h2>
              <p className="section-copy">
                Choose the path that fits your question. We’ll help you find the
                next step.
              </p>
            </div>
            <div className="contact-option-grid about-spotlight mt-9 grid gap-4 md:grid-cols-3">
              <article
                data-about-reveal
                className="contact-option-card feature-card premium-card rounded-2xl border border-white/[0.07] bg-[#0d1b13] p-6 sm:p-7"
              >
                <span className="contact-option-icon mini-icon">
                  <Image
                    src="/assets/contact-icon-email.png"
                    alt="Email support contact icon"
                    width={512}
                    height={512}
                    className="h-7 w-7"
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  Email support
                </h3>
                <a
                  className="mt-2 inline-block break-all text-sm font-semibold text-lime underline decoration-lime/30 underline-offset-4"
                  href={`mailto:${supportEmail}`}
                >
                  {supportEmail}
                </a>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Best for order and payment questions.
                </p>
              </article>
              <article
                data-about-reveal
                className="contact-option-card feature-card premium-card rounded-2xl border border-white/[0.07] bg-mint/[0.06] p-6 sm:p-7"
              >
                <span className="contact-option-icon mini-icon">
                  <Image
                    src="/assets/contact-icon-support.png"
                    alt="Support contact icon"
                    width={512}
                    height={512}
                    className="h-7 w-7"
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  24/7 support
                </h3>
                <p className="mt-2 text-sm text-slate-200">
                  Our team is around the clock.
                </p>
                <p className="mt-3 text-xs leading-6 text-muted">
                  Typical response time:{" "}
                  <span className="text-slate-200">{responseTime}</span>
                </p>
              </article>
              <article
                data-about-reveal
                className="contact-option-card feature-card premium-card rounded-2xl border border-white/[0.07] bg-[#0d1b13] p-6 sm:p-7"
              >
                <span className="contact-option-icon mini-icon">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7 text-mint"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12s-.64.8-.79.97c-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.71c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.69 2.58 4.1 3.61.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.11-.22-.17-.47-.29Z" />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  WhatsApp
                </h3>
                <p className="mt-2 text-sm text-slate-200">
                  Chat with a human on WhatsApp.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-mint"
                  href={whatsappUrl || `mailto:${supportEmail}`}
                  {...(whatsappUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  Start a chat <span aria-hidden="true">↗</span>
                </a>
              </article>
            </div>
          </section>
          <section
            id="contact-form-section"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f]"
            aria-labelledby="contact-form-title"
          >
            <div className="site-container section-space">
              <div className="grid items-start gap-6 lg:grid-cols-[.82fr_1.18fr] lg:gap-8">
                <div
                  data-about-reveal
                  className="contact-form-panel premium-card rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-5 sm:p-8 lg:order-2 lg:p-9"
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
                    CONTACT SUPPORT
                  </p>
                  <h2
                    id="contact-form-title"
                    className="section-title text-3xl sm:text-4xl"
                  >
                    Tell us how we can <span className="text-lime">help</span>
                  </h2>
                  <p className="mt-3 mb-3 max-w-xl text-sm leading-7 text-muted">
                    Share a few details and we’ll point you in the right
                    direction.
                  </p>

                  <form
                    id="contact-form"
                    className="pg-form mt-7 space-y-5"
                    method="post"
                    noValidate
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="pg-field">
                        <label className="pg-label" htmlFor="contact-name">
                          Full name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          className="pg-control"
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          data-validate
                          data-field-label="Full name"
                          data-error-id="contact-name-error"
                          aria-describedby="contact-name-help contact-name-error"
                          aria-invalid="false"
                        />
                        <p className="pg-help" id="contact-name-help">
                          How should we address you?
                        </p>
                        <p
                          className="pg-error"
                          id="contact-name-error"
                          hidden
                        />
                      </div>
                      <div className="pg-field">
                        <label className="pg-label" htmlFor="contact-email">
                          Email address <span aria-hidden="true">*</span>
                        </label>
                        <input
                          className="pg-control"
                          id="contact-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          required
                          data-validate
                          data-field-label="Email address"
                          data-error-id="contact-email-error"
                          aria-describedby="contact-email-help contact-email-error"
                          aria-invalid="false"
                        />
                        <p className="pg-help" id="contact-email-help">
                          We’ll reply to this address.
                        </p>
                        <p
                          className="pg-error"
                          id="contact-email-error"
                          hidden
                        />
                      </div>
                      <div className="pg-field">
                        <label className="pg-label" htmlFor="contact-subject">
                          Subject <span aria-hidden="true">*</span>
                        </label>
                        <div className="pg-select-wrap">
                          <select
                            className="pg-control pg-select"
                            id="contact-subject"
                            name="subject"
                            required
                            data-validate
                            data-field-label="Subject"
                            data-error-id="contact-subject-error"
                            aria-describedby="contact-subject-help contact-subject-error"
                            aria-invalid="false"
                          >
                            <option value="">Choose a topic</option>
                            <option value="order">Order issue</option>
                            <option value="payment">Payment question</option>
                            <option value="service">Service question</option>
                            <option value="partnership">
                              Partnership / reseller
                            </option>
                            <option value="other">Other</option>
                          </select>
                          <svg
                            className="pg-select-chevron"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="m5 7.5 5 5 5-5"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <p className="pg-help" id="contact-subject-help">
                          Choose the closest match.
                        </p>
                        <p
                          className="pg-error"
                          id="contact-subject-error"
                          hidden
                        />
                      </div>
                      <div className="pg-field">
                        <label className="pg-label" htmlFor="contact-order-id">
                          Order ID <span className="pg-optional">Optional</span>
                        </label>
                        <input
                          className="pg-control"
                          id="contact-order-id"
                          name="order_id"
                          type="text"
                          autoComplete="off"
                          data-validate
                          data-field-label="Order ID"
                          data-error-id="contact-order-id-error"
                          aria-describedby="contact-order-id-help contact-order-id-error"
                          aria-invalid="false"
                        />
                        <p className="pg-help" id="contact-order-id-help">
                          Add this if your message is about an existing order.
                        </p>
                        <p
                          className="pg-error"
                          id="contact-order-id-error"
                          hidden
                        />
                      </div>
                    </div>
                    <div className="pg-field">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <label
                          className="pg-label mb-0"
                          htmlFor="contact-message"
                        >
                          Message <span aria-hidden="true">*</span>
                        </label>
                        <span
                          id="contact-message-count"
                          className="pg-counter"
                          aria-live="polite"
                        >
                          0 / 1000
                        </span>
                      </div>
                      <textarea
                        className="pg-control pg-textarea"
                        id="contact-message"
                        name="message"
                        minLength={10}
                        maxLength={1000}
                        required
                        data-validate
                        data-field-label="Message"
                        data-error-id="contact-message-error"
                        aria-describedby="contact-message-help contact-message-count contact-message-error"
                        aria-invalid="false"
                        defaultValue={""}
                      />
                      <p className="pg-help" id="contact-message-help">
                        Please include at least 10 characters so we can
                        understand your question.
                      </p>
                      <p
                        className="pg-error"
                        id="contact-message-error"
                        hidden
                      />
                    </div>
                    <div className="pg-honeypot" aria-hidden="true">
                      <label htmlFor="contact-company-site">
                        Leave this field empty
                      </label>
                      <input
                        id="contact-company-site"
                        name="company_site"
                        type="text"
                        autoComplete="off"
                        tabIndex={-1}
                      />
                    </div>
                    <p
                      id="contact-status"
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
                        Send message <span aria-hidden="true">↗</span>
                      </span>
                      <span data-submit-progress hidden>
                        <span className="form-spinner" aria-hidden="true" />{" "}
                        Preparing…
                      </span>
                    </button>
                  </form>
                  <section
                    id="contact-success"
                    className="pg-result pg-result-success p-6"
                    tabIndex={-1}
                    aria-labelledby="contact-success-title"
                    hidden
                  >
                    <span className="pg-result-icon" aria-hidden="true">
                      ✓
                    </span>

                    <h3
                      id="contact-success-title"
                      className="mt-4 text-xl font-semibold text-white"
                    >
                      Your message is ready.
                    </h3>

                    <p
                      id="contact-success-copy"
                      className="mt-3 text-sm leading-7 text-slate-300"
                    >
                      Your message is with the support team. We reply to the
                      address you left, usually {responseTime}. If it is urgent,
                      WhatsApp is the fastest way to reach us.
                    </p>

                    <a
                      className="mt-3 inline-block text-sm text-white underline underline-offset-4 transition hover:text-mint"
                      href={`mailto:${supportEmail}`}
                    >
                      {supportEmail}
                    </a>

                    <div className="mt-6">
                      <button
                        className="btn-secondary min-h-11 px-4 text-xs"
                        type="button"
                        data-contact-retry
                      >
                        Send another message
                      </button>
                    </div>
                  </section>
                  <section
                    id="contact-failure"
                    className="pg-result pg-result-failure"
                    tabIndex={-1}
                    aria-labelledby="contact-failure-title"
                    hidden
                  >
                    <span className="pg-result-icon" aria-hidden="true">
                      !
                    </span>
                    <h3
                      id="contact-failure-title"
                      className="mt-4 text-xl font-semibold text-white"
                    >
                      We couldn’t process that just now.
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      Please try again, or email our support team directly.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        className="btn-secondary min-h-11 px-4 text-xs"
                        type="button"
                        data-contact-retry
                      >
                        Try again
                      </button>
                      <a
                        className="btn-primary min-h-11 px-4 text-xs"
                        href={`mailto:${supportEmail}`}
                      >
                        Email support
                      </a>
                    </div>
                  </section>
                </div>
                <aside
                  data-about-reveal
                  className="contact-help-panel flex lg:order-1 lg:self-center"
                  aria-label="Growoxa support illustration"
                >
                  <Image
                    src="/assets/Modern%20Contact%20Support%20Illustration.png?v=20261013-contact"
                    width={1024}
                    height={1536}
                    alt="A support specialist wearing a headset at a laptop, surrounded by email, chat, phone and location icons."
                    loading="lazy"
                    decoding="async"
                    className="contact-help-art mx-auto block h-auto w-full"
                    quality={90}
                  />
                </aside>
              </div>
            </div>
          </section>
          <section
            id="contact-faq"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f] ghost-section"
            aria-labelledby="contact-faq-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="QUESTIONS"
              aria-hidden="true"
            >
              QUESTIONS
            </span>
            <div className="site-container section-space grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              <div data-about-reveal>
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
                  QUICK ANSWERS
                </p>
                <h2 id="contact-faq-title" className="section-title">
                  Need a quick <span className="text-lime">answer?</span>
                </h2>
                <p className="section-copy">
                  A few common order questions, with more answers on the home
                  page.
                </p>
                <Link
                  href="/#faq"
                  className="btn-secondary mt-7 min-h-[48px] px-5 text-xs"
                >
                  View the full FAQ <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div
                id="contact-faq-list"
                className="contact-faq-list space-y-2.5"
              >
                <article
                  data-about-reveal
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="true"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="true"
                      aria-controls="contact-faq-a1"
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
                  <div
                    id="contact-faq-a1"
                    className="faq-answer"
                    aria-hidden="false"
                  >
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
                  data-about-reveal
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="false"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="false"
                      aria-controls="contact-faq-a2"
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
                  <div
                    id="contact-faq-a2"
                    className="faq-answer"
                    aria-hidden="true"
                  >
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
                  data-about-reveal
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="false"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="false"
                      aria-controls="contact-faq-a3"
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
                  <div
                    id="contact-faq-a3"
                    className="faq-answer"
                    aria-hidden="true"
                  >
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
          <section
            id="contact-cta"
            className="section-divider site-container py-16 sm:py-20"
            aria-labelledby="contact-cta-title"
          >
            <div className="cta-surface relative overflow-hidden rounded-[28px] border border-mint/15 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <div className="cta-layout relative z-10 grid gap-8 lg:grid-cols-[1.12fr_.88fr] lg:items-center lg:gap-10">
                <div className="cta-copy">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[0.07] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Make
                    your next move
                  </span>
                  <h2
                    id="contact-cta-title"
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
                  className="contact-cta-art block h-auto w-full"
                  quality={90}
                />
              </div>
            </div>
          </section>
        </main>
        {/* Shared site footer. */}
        <SiteFooter active="contact" />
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
      <style>
        {
          "\n      /* Stacked column (below lg): keep the tall illustration compact */\n      @media (max-width: 1023px) {\n        .contact-help-art { max-width: 13rem; }\n      }\n      @media (min-width: 640px) and (max-width: 1023px) {\n        .contact-help-art { max-width: 15rem; }\n      }\n    "
        }
      </style>
      <PageScripts
        sources={[
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
          "/scripts/page-forms.js?v=20261022-contact",
        ]}
      />
    </>
  );
}
