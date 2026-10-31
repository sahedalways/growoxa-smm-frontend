import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";
import AnimatedGrowthMark from "../../components/AnimatedGrowthMark";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";

/** The four order steps, mirroring the home-page timeline copy. */
const STEPS = [
  {
    number: "01",
    side: "step-card--left",
    title: "Create your account",
    copy: "Sign up in seconds — no setup fee, no commitments. Your dashboard opens straight away, with everything on one screen.",
    action: "Start free",
    icon: (
      <>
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
      </>
    ),
  },
  {
    number: "02",
    side: "step-card--right",
    title: "Add funds securely",
    copy: "Top up your balance with bKash, Nagad or crypto. You only add what you plan to spend, and orders start the moment the payment lands.",
    action: "Flexible options",
    icon: (
      <>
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
      </>
    ),
  },
  {
    number: "03",
    side: "step-card--left",
    title: "Choose a service",
    copy: "Browse the catalog for your platform and check the service details — start time, average delivery time, order limits, refill terms and the rate per 1,000 are all listed before you order.",
    action: "1,200+ choices",
    icon: (
      <>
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
      </>
    ),
  },
  {
    number: "04",
    side: "step-card--right",
    title: "Place your order",
    copy: "Add your link, confirm the quantity, and follow the order from your dashboard as the status moves along.",
    action: "That's it ✓",
    icon: (
      <path
        d="M21 3 10.5 13.5M21 3l-7 18-3.5-7.5L3 10z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

/** The happy path an order takes: three stages on the journey rail. */
const ORDER_STAGES = [
  {
    label: "Pending",
    tone: "amber",
    copy: "The order has been accepted and is waiting to start.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 7.5v4.8l3.2 2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    label: "In progress",
    tone: "mint",
    copy: "The order is being delivered right now.",
    icon: (
      <path
        d="M3 12h3.8l2.4-6.5 4.4 13 2.3-6.5H21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Completed",
    tone: "lime",
    copy: "The full quantity has been delivered.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M8 12.2l2.9 2.9 5.1-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

/** The end states and policies that come into play when plans change. */
const ORDER_OUTCOMES = [
  {
    label: "Partial",
    tone: "violet",
    copy: "Only part of the order could be delivered; the remainder is usually refunded.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 3.5a8.5 8.5 0 0 1 0 17z"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
  },
  {
    label: "Canceled",
    tone: "error",
    copy: "The order was cancelled and will not continue. Delivered quantity is never refunded.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9.3 9.3l5.4 5.4M14.7 9.3l-5.4 5.4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    label: "Refills",
    tone: "muted",
    copy: (
      <>
        Services with refill coverage restore natural drops for a stated
        period. Request one from your dashboard or the API — the{" "}
        <Link
          href="/refund-policy/"
          className="font-semibold text-mint underline decoration-mint/40 decoration-2 underline-offset-4 transition hover:text-lime hover:decoration-lime"
        >
          refund policy
        </Link>{" "}
        covers what happens when a refill cannot.
      </>
    ),
    icon: (
      <>
        <path
          d="M4 4v6h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.9 15a8 8 0 1 0 1.6-7.9L4 9.4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

/** Tone-keyed glass circle for journey nodes and outcome chips. */
const TONE_CIRCLE = {
  amber:
    "border-[#ffcd79]/50 text-[#ffcd79] shadow-[0_0_30px_rgba(255,205,121,.15)]",
  mint: "border-mint/50 text-mint shadow-[0_0_30px_rgba(71,223,160,.15)]",
  lime: "border-lime/50 text-lime shadow-[0_0_30px_rgba(189,255,74,.15)]",
  violet:
    "border-[#b68cff]/50 text-[#b68cff] shadow-[0_0_30px_rgba(182,140,255,.15)]",
  error:
    "border-[#ff9b9b]/50 text-[#ff9b9b] shadow-[0_0_30px_rgba(255,155,155,.15)]",
  muted: "border-muted/50 text-muted shadow-[0_0_30px_rgba(145,164,154,.12)]",
};

/** Process questions, answered the way support would answer them. */
const FAQS = [
  {
    question: "How soon does my order start?",
    answer: (
      <>
        Once your balance is topped up, orders move into the queue right away.
        Each service lists its own start time and average delivery time in the
        service details, and larger quantities are delivered in batches rather
        than all at once.
      </>
    ),
  },
  {
    question: "What link should I use?",
    answer: (
      <>
        The public link to the profile, post or video you want to grow — that is
        all we need, never your password or verification codes. Keep the target
        public until the order finishes; if it goes private or the post is
        deleted, delivery pauses or ends early.
      </>
    ),
  },
  {
    question: "Can I cancel an order?",
    answer: (
      <>
        Services marked with a cancel option can be cancelled while they are
        still running, from your dashboard or the API. Cancelling stops whatever
        is left — quantity that has already been delivered is never refunded.
      </>
    ),
  },
  {
    question: "What if the numbers drop after delivery?",
    answer: (
      <>
        Some services include refills: free restoration of drops for a stated
        period, shown in the service details and in the API. If counts drop
        inside the refill window, request a refill from your dashboard or the
        API first. If a refill cannot restore the missing quantity, the missing
        amount is handled as undelivered under the{" "}
        <Link
          href="/refund-policy/"
          className="font-semibold text-mint transition hover:text-lime"
        >
          refund policy
        </Link>
        .
      </>
    ),
  },
  {
    question: "Can I place orders through the API?",
    answer: (
      <>
        Yes. The same services, order statuses, refills and cancellations are
        available through the{" "}
        <Link
          href="/api/"
          className="font-semibold text-mint transition hover:text-lime"
        >
          API
        </Link>
        , so resellers can run the whole process automatically.
      </>
    ),
  },
];

const checkChip = (text) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-300">
    <span
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/10 text-mint"
      aria-hidden="true"
    >
      ✓
    </span>
    {text}
  </span>
);

export const metadata = {
  title: "How it Works | Growoxa",
  description:
    "How Growoxa works: create an account, add funds, choose a service and place an order in four simple steps — plus what each order status means and how refills work.",
  openGraph: {
    title: "How it Works | Growoxa",
    description:
      "Four simple steps from sign-up to delivery, plus a plain-language guide to every order status.",
    type: "website",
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
        {/* Navigation: shared home-page component, with How it works active. */}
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
                className="nav-link transition hidden lg:inline"
                href="/how-it-works/"
                aria-current="location"
              >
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
                className="nav-link rounded-lg bg-mint/[0.08] px-3 py-2.5 text-sm text-lime"
                href="/how-it-works/"
                aria-current="location"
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
              >
                Contact
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/login/"
              >
                Log in
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-lime"
                href="/register/"
              >
                Sign up
              </Link>
            </div>
          </div>
        </header>
        <main id="main">
          {/* Hero */}
          <section
            id="how-it-works-hero"
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="how-it-works-title"
          >
            <picture>
              <source
                media="(max-width: 1023.5px)"
                srcSet="/assets/pulsegrow-how-it-works-hero-bg-mobile.png"
              />
              <Image
                className="about-hero-mesh"
                src="/assets/pulsegrow-how-it-works-hero-bg.png"
                width={1600}
                height={900}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                quality={90}
                loading="eager"
              />
            </picture>
            <div
              className="hero-scrim lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg,#07110d 6%,rgba(7,17,13,.9) 36%,rgba(7,17,13,.6) 66%,rgba(7,17,13,.85) 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="hero-scrim hidden lg:block"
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
                        height={12.5}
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
                  <span>How it works · four simple steps</span>
                </div>
                <h1
                  id="how-it-works-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  From sign-up to delivery in{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    four simple steps.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  Growoxa keeps the process deliberately simple: create an
                  account, add funds, choose a service and add your link. This
                  page shows exactly what happens at each step — and how to
                  follow your order after you place it.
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
                  className="hero-intro-item mt-6 flex flex-wrap items-center gap-x-4 gap-y-3"
                >
                  {checkChip("Free to join — no setup fee")}
                  {checkChip("Just your link — never a password")}
                  {checkChip("bKash, Nagad or crypto top-ups")}
                </div>
              </div>
            </div>
          </section>
          {/* How it works — the four steps */}
          <section
            id="how-it-works"
            className="section-divider relative isolate overflow-hidden ghost-section section-space site-container"
          >
            <span
              className="ghost-heading"
              data-ghost-text="THE STEPS"
              aria-hidden="true"
            >
              THE STEPS
            </span>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow-line mb-4 justify-center">
                <AnimatedGrowthMark />
                <span className="h-px w-8 bg-mint/40" />
                Step by step
              </p>
              <h2 className="section-title">
                Start with one <span className="text-lime">simple order.</span>
              </h2>
              <p className="section-copy mx-auto">
                No onboarding calls and no minimums you did not plan for — just
                these four steps from sign-up to tracking your first order.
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
                {STEPS.map((step) => (
                  <li key={step.number} className={`step-card ${step.side}`}>
                    <span className="step-number" aria-hidden="true">
                      {step.number}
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
                            {step.icon}
                          </svg>
                        </span>
                        <h3 className="text-lg font-semibold tracking-[-.02em]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs leading-6 text-muted">
                        {step.copy}
                      </p>
                      <span className="step-action mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-mint">
                        {step.action}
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
                ))}
              </ol>
            </div>
          </section>
          {/* After you order — the statuses */}
          <section
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f] ghost-section"
            aria-labelledby="delivery-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="DELIVERY"
              aria-hidden="true"
            >
              DELIVERY
            </span>
            <div className="site-container section-space">
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow-line mb-4 justify-center" data-about-reveal>
                  <AnimatedGrowthMark />
                  <span className="h-px w-8 bg-mint/40" />
                  After you order
                </p>
                <h2 id="delivery-title" className="section-title">
                  Every order has a status.{" "}
                  <span className="text-lime">Here is what they mean.</span>
                </h2>
                <p className="section-copy mx-auto">
                  The dashboard and the API tell the same story: where the order
                  is right now, how it ended, and what to do if something drops.
                </p>
              </div>
              {/* The journey: Pending → In progress → Completed */}
              <div
                className="status-journey relative mt-12"
                data-about-reveal
              >
                <span className="status-rail hidden sm:block" aria-hidden="true" />
                <span
                  className="status-rail-glow hidden sm:block"
                  aria-hidden="true"
                />
                <span
                  className="status-rail-tail hidden sm:block"
                  aria-hidden="true"
                />
                <span
                  className="status-rail-comet hidden sm:block"
                  aria-hidden="true"
                />
                <span
                  className="status-speck status-speck--1 top-1 left-[24%] hidden sm:block"
                  aria-hidden="true"
                />
                <span
                  className="status-speck status-speck--2 top-5 left-[62%] hidden sm:block"
                  aria-hidden="true"
                />
                <span
                  className="status-chevron status-chevron--1 absolute top-4 left-1/3 hidden h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0b1711] text-mint sm:flex"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                    <path
                      d="M6 3.5 10.5 8 6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span
                  className="status-chevron status-chevron--2 absolute top-4 left-2/3 hidden h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0b1711] text-lime sm:flex"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                    <path
                      d="M6 3.5 10.5 8 6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <ol className="grid gap-10 sm:grid-cols-3">
                  {ORDER_STAGES.map((stage, index) => (
                    <li
                      key={stage.label}
                      className="flex flex-col items-center text-center"
                    >
                      <span
                        className={`status-node status-node--${index + 1} relative z-[1] flex h-14 w-14 items-center justify-center rounded-full border bg-[#0b1711] ${TONE_CIRCLE[stage.tone]}`}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-6 w-6"
                          fill="none"
                        >
                          {stage.icon}
                        </svg>
                        {index === ORDER_STAGES.length - 1 && (
                          <>
                            <span
                              className="status-spark status-spark--1"
                              aria-hidden="true"
                            />
                            <span
                              className="status-spark status-spark--2"
                              aria-hidden="true"
                            />
                            <span
                              className="status-spark status-spark--3"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </span>
                      <span
                        className={`status-badge status-badge--${stage.tone} status-node-badge--${index + 1} mt-5`}
                      >
                        {stage.label}
                      </span>
                      <p className="mt-3 max-w-[240px] text-xs leading-6 text-muted">
                        {stage.copy}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              {/* End states and policies */}
              <div className="mt-12">
                <p
                  className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[.16em] text-muted"
                  data-about-reveal
                >
                  <span className="h-px w-8 bg-white/10" aria-hidden="true" />
                  When plans change
                  <span className="h-px w-8 bg-white/10" aria-hidden="true" />
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {ORDER_OUTCOMES.map((outcome) => (
                    <article
                      key={outcome.label}
                      data-about-reveal
                      className={`outcome-card outcome-card--${outcome.tone} rounded-2xl p-5 sm:p-6`}
                    >
                      <span className="outcome-ghost" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none">
                          {outcome.icon}
                        </svg>
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="outcome-icon" aria-hidden="true">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5"
                            fill="none"
                          >
                            {outcome.icon}
                          </svg>
                        </span>
                        <span
                          className={`status-badge status-badge--${outcome.tone}`}
                        >
                          {outcome.label}
                        </span>
                      </div>
                      <p className="mt-4 text-[13px] leading-6 text-muted">
                        {outcome.copy}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
              <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-muted">
                Follow every order from the Orders page in{" "}
                <Link
                  href="/dashboard/orders/"
                  className="font-semibold text-mint transition hover:text-lime"
                >
                  your dashboard
                </Link>
                , or ask the{" "}
                <Link
                  href="/api/"
                  className="font-semibold text-mint transition hover:text-lime"
                >
                  API
                </Link>{" "}
                for the same statuses if you automate.
              </p>
            </div>
          </section>
          {/* FAQ */}
          <section
            id="faq"
            className="section-divider relative isolate overflow-hidden ghost-section"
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
                  <AnimatedGrowthMark />
                  <span className="h-px w-8 bg-mint/40" />
                  FAQ
                </p>
                <h2 className="section-title">
                  Got questions about{" "}
                  <span className="text-lime">the process?</span>
                </h2>
                <p className="section-copy">
                  Quick answers to what happens before, during and after an
                  order. Anything else — support is around the clock.
                </p>
                <Link
                  href="/contact/"
                  className="btn-primary mt-8 min-h-[52px] px-6"
                >
                  Contact support{" "}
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
                {FAQS.map((item, index) => (
                  <article
                    key={item.question}
                    className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                    data-open={index === 0 ? "true" : "false"}
                  >
                    <h3>
                      <button
                        className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                        aria-expanded={index === 0 ? "true" : "false"}
                        aria-controls={`faq-a${index + 1}`}
                      >
                        <span>{item.question}</span>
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
                      id={`faq-a${index + 1}`}
                      className="faq-answer"
                      aria-hidden={index === 0 ? "false" : "true"}
                    >
                      <div>
                        <p className="pb-5 pr-10 text-xs leading-6 text-muted">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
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
        {/* Footer: shared home-page component, with How it works active. */}
        <SiteFooter active="how-it-works" />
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
