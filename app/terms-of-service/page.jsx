import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
import { getLegalSettings } from "../../lib/siteSettings";
export const metadata = {
  title: "Terms of Service | Growoxa",
  description:
    "A plain-language summary of the rules for using Growoxa — accounts, orders, delivery, acceptable use and your responsibilities.",
  alternates: {
    canonical: "https://luminous-fudge-d9f701.netlify.app/terms-of-service/",
  },
  openGraph: {
    title: "Terms of Service | Growoxa",
    description:
      "A plain-language summary of the rules for using Growoxa — accounts, orders, delivery, acceptable use and your responsibilities.",
    type: "website",
    url: "https://luminous-fudge-d9f701.netlify.app/terms-of-service/",
    images: [
      {
        url: "https://luminous-fudge-d9f701.netlify.app/assets/blog/og-terms.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default async function Page() {
  const {
    supportEmail,
    companyName,
    companyAddress,
    effectiveDate,
    lastUpdated,
    minimumAge,
    paymentProviders,
    governingLaw,
    governingCity,
    consumerInformation,
  } = await getLegalSettings();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-lime focus:px-4 focus:py-3 focus:font-bold focus:text-night"
      >
        Skip to content
      </a>
      <div className="min-h-screen overflow-x-clip">
        {/* Navigation: shared home-page component. */}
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
            id="legal-hero"
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="legal-title"
          >
            <Image
              className="about-hero-mesh"
              src="/assets/blog/pulsegrow-terms-hero-bg.png"
              width={1600}
              height={900}
              alt=""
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
                <p
                  data-intro-order={1}
                  className="hero-intro-item eyebrow-line mb-5"
                >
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
                        rx=".9"
                        fill="#bdff4a"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-two"
                        x="7.2"
                        y="7.5"
                        width="2.6"
                        height={7}
                        rx=".9"
                        fill="#47dfa0"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-three"
                        x="11.4"
                        y={5}
                        width="2.6"
                        height="9.5"
                        rx=".9"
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
                  <span>LEGAL</span>
                </p>
                <h1
                  id="legal-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  Terms of <span className="text-lime">Service</span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  The plain-language rules for using Growoxa — accounts,
                  orders, delivery, acceptable use and your responsibilities.
                </p>
                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted"
                >
                  <p>
                    Effective date:{" "}
                    <span className="font-semibold">{effectiveDate}</span>
                  </p>
                  <p>
                    Last updated:{" "}
                    <span className="font-semibold">{lastUpdated}</span>
                  </p>
                </div>
              </div>
            </div>
          </section>
          {/* Policy content */}
          <section
            id="policy"
            className="section-divider site-container section-space"
            aria-label="Terms of service content"
          >
            <details className="toc-details mb-8 lg:hidden" data-toc>
              <summary>
                On this page{" "}
                <svg
                  className="toc-caret h-4 w-4"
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
              </summary>
              <ol className="toc-list" data-toc-list />
            </details>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
              <div className="legal-body min-w-0" data-toc-source>
                <div className="legal-card" data-reveal>
                  <section id="agreement" aria-labelledby="agreement-title">
                    <h2 id="agreement-title">Agreement to these terms</h2>
                    <p>
                      Growoxa (“we”, “us”) operates this website and panel, a
                      social media services platform for creators, brands and
                      agencies.{" "}
                      <span className="font-semibold text-slate-200">
                        {companyName}
                        {companyAddress ? `, ${companyAddress}` : ""}
                      </span>
                    </p>
                    <p>
                      These terms are a contract between you and Growoxa. By
                      creating an account, placing an order, or otherwise using
                      the website and panel, you agree to these terms and to our{" "}
                      <Link href="/privacy-policy/">Privacy Policy</Link> and{" "}
                      <Link href="/refund-policy/">Refund Policy</Link>, which are
                      part of this agreement. If you do not agree, please do not
                      use the service.
                    </p>
                    <p>
                      The terms also apply when you use the service on behalf of
                      a client, brand or employer — in that case you confirm you
                      have the authority to bind them to these terms.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="accounts" aria-labelledby="accounts-title">
                    <h2 id="accounts-title">Accounts and registration</h2>
                    <p>
                      To place orders you need a free account. When you register
                      and while you use the service, you agree to:
                    </p>
                    <ul>
                      <li>
                        Provide accurate, current information — at minimum a
                        valid email address and a username.
                      </li>
                      <li>
                        Keep your password secret; passwords are stored only in
                        hashed form, never as plain text.
                      </li>
                      <li>
                        Take responsibility for all activity that happens under
                        your account.
                      </li>
                      <li>
                        Tell us right away at{" "}
                        <a href={`mailto:${supportEmail}`}>
                          {supportEmail}
                        </a>{" "}
                        if you suspect unauthorised use of your account.
                      </li>
                      <li>
                        Be at least{" "}
                        <span className="font-semibold text-slate-200">
                          {minimumAge} years old
                        </span>
                        , and register at most one account unless we agree
                        otherwise in writing.
                      </li>
                    </ul>
                    <p>
                      We may refuse, suspend or close accounts that provide
                      false information, abuse the service, or breach these
                      terms — see{" "}
                      <a href="#suspension-termination">
                        Suspension and termination
                      </a>
                      .
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="orders-payments"
                    aria-labelledby="orders-payments-title"
                  >
                    <h2 id="orders-payments-title">
                      Orders, pricing and payments
                    </h2>
                    <p>
                      Orders are placed from the{" "}
                      <Link href="/services/">services list</Link> or through the{" "}
                      <Link href="/api/">API</Link>, and are charged to your account
                      balance. Balance top-ups are processed by third-party
                      payment providers{" "}
                      <span className="font-semibold text-slate-200">
                        {paymentProviders}
                      </span>
                      ; we do not store full card details on our servers.
                    </p>
                    <ul>
                      <li>
                        Prices and rates are shown before you confirm an order
                        and may change over time; changes never affect orders
                        already placed.
                      </li>
                      <li>
                        Start times, speeds and quantities shown for a service
                        are estimates, not guarantees.
                      </li>
                      <li>
                        Social counts can fluctuate after delivery; where a
                        service includes refills, this is stated in the service
                        details (and in the API as the <strong>refill</strong>{" "}
                        flag).
                      </li>
                      <li>
                        Keep your order IDs — they are needed for support,
                        refills and refund requests.
                      </li>
                    </ul>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="delivery" aria-labelledby="delivery-title">
                    <h2 id="delivery-title">Delivery, drops and refills</h2>
                    <p>
                      We work to start orders as soon as possible and deliver
                      them steadily. Delivery depends in part on third-party
                      platforms, so occasional delays or partial delivery can
                      happen. Order statuses follow the meanings documented on
                      the <Link href="/api/">API page</Link> — for example,{" "}
                      <strong>Partial</strong> means only part of the order
                      could be delivered, and the remainder is usually refunded
                      under our <Link href="/refund-policy/">Refund Policy</Link>.
                    </p>
                    <p>
                      Natural drops (platforms removing or deactivating counts)
                      can occur after delivery. If your service includes
                      refills, request one from your dashboard or the API within
                      the refill window stated in the service details; if a
                      refill cannot restore the missing quantity, the{" "}
                      <Link href="/refund-policy/">Refund Policy</Link> explains what
                      happens next.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="acceptable-use"
                    aria-labelledby="acceptable-use-title"
                  >
                    <h2 id="acceptable-use-title">Acceptable use</h2>
                    <p>
                      You agree to use the service only for lawful marketing and
                      growth purposes. In particular, you must not:
                    </p>
                    <ul>
                      <li>
                        Submit links to illegal, harmful, hateful, infringing or
                        adult content.
                      </li>
                      <li>
                        Submit links or usernames you do not have the right to
                        promote.
                      </li>
                      <li>
                        Use the service to spam, harass, mislead or defraud
                        anyone.
                      </li>
                      <li>
                        Probe, disrupt, overload or attack the panel, its APIs
                        or its infrastructure, or scrape it at abusive rates.
                      </li>
                      <li>
                        Try to reverse-engineer our provider network or misuse
                        credentials shared with you.
                      </li>
                    </ul>
                    <p>
                      If you resell our services to your own customers, you
                      remain fully responsible for their orders and for making
                      sure your use complies with these terms.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="third-party-platforms"
                    aria-labelledby="third-party-platforms-title"
                  >
                    <h2 id="third-party-platforms-title">
                      Third-party platforms
                    </h2>
                    <p>
                      Our services relate to third-party social platforms, each
                      with its own terms of service and policies. You are
                      responsible for making sure the content and accounts you
                      submit comply with the rules of each platform you use. We
                      never ask for your social media account passwords — please
                      never send passwords through our forms or support
                      channels.
                    </p>
                    <p>
                      Platform actions such as removing content, limiting
                      accounts or changing features are outside our control and
                      do not, by themselves, create a right to a refund beyond
                      what the <Link href="/refund-policy/">Refund Policy</Link>{" "}
                      provides.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="suspension-termination"
                    aria-labelledby="suspension-termination-title"
                  >
                    <h2 id="suspension-termination-title">
                      Suspension and termination
                    </h2>
                    <p>
                      We may suspend or terminate your access, with or without
                      notice, if we reasonably believe you have breached these
                      terms, abused the service, or exposed us or other users to
                      legal or security risk. Where a suspension leads to
                      cancelled undelivered orders, the undelivered value is
                      handled under the{" "}
                      <Link href="/refund-policy/">Refund Policy</Link>.
                    </p>
                    <p>
                      You may stop using the service at any time and ask us to
                      close your account through the{" "}
                      <Link href="/contact/">contact page</Link>. Closing your account
                      does not affect rights and obligations that arose before
                      closure.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="intellectual-property"
                    aria-labelledby="intellectual-property-title"
                  >
                    <h2 id="intellectual-property-title">
                      Intellectual property
                    </h2>
                    <p>
                      The website, panel, branding, graphics and text are owned
                      by Growoxa or its licensors and are protected by
                      applicable intellectual-property laws. We grant you a
                      limited, personal, non-transferable right to use the
                      service for its intended purpose while these terms are in
                      effect.
                    </p>
                    <p>
                      You keep all rights to the content and links you submit.
                      You grant us only the limited licence needed to process
                      those links to provide the service — for example, checking
                      an order’s progress on a public profile or post.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="disclaimers-liability"
                    aria-labelledby="disclaimers-liability-title"
                  >
                    <h2 id="disclaimers-liability-title">
                      Disclaimers and limitation of liability
                    </h2>
                    <p>
                      The service is provided “as is” and “as available”. To the
                      maximum extent permitted by law, we disclaim implied
                      warranties of merchantability, fitness for a particular
                      purpose and non-infringement, and we do not guarantee
                      uninterrupted or error-free delivery.
                    </p>
                    <p>
                      To the maximum extent permitted by law, Growoxa is not
                      liable for indirect, incidental or consequential damages —
                      including lost profits or lost data — arising from your
                      use of the service. Our total liability for any claim
                      connected to an order is limited to the amount you paid
                      for that order.{" "}
                      {consumerInformation}
                      Nothing in these terms limits rights that cannot be
                      limited under applicable law.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="changes-to-terms"
                    aria-labelledby="changes-to-terms-title"
                  >
                    <h2 id="changes-to-terms-title">Changes to these terms</h2>
                    <p>
                      We may update these terms from time to time, for example
                      when we add features or when legal requirements change.
                      When we do, we will post the updated version on this page
                      and revise the “Last updated” date above. If a change
                      materially reduces your rights, we will take reasonable
                      steps to notify you — for example by email or a notice in
                      your account — before it takes effect. Continuing to use
                      the service after the effective date means you accept the
                      updated terms.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="governing-law"
                    aria-labelledby="governing-law-title"
                  >
                    <h2 id="governing-law-title">Governing law and disputes</h2>
                    <p>
                      These terms are governed by the laws of{" "}
                      <span className="font-semibold text-slate-200">
                        {governingLaw}
                      </span>
                      {governingCity ? `, with the courts of ${governingCity}` : ""}
                      . If something goes wrong, contact our support team first
                      — most issues can be resolved quickly without formal
                      steps. Where a dispute cannot be resolved amicably, the
                      courts of the jurisdiction above have exclusive authority,
                      except where applicable law provides otherwise.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="contact-us" aria-labelledby="contact-us-title">
                    <h2 id="contact-us-title">Contact us</h2>
                    <p>
                      Questions about these terms? Reach us at{" "}
                      <a href={`mailto:${supportEmail}`}>
                        {supportEmail}
                      </a>
                      , or send a message through our{" "}
                      <Link href="/contact/">contact page</Link>. We aim to reply
                      promptly.
                    </p>
                  </section>
                </div>
                <p className="mt-8">
                  <a
                    href="#legal-hero"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-mint"
                  >
                    Back to top{" "}
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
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
                  </a>
                </p>
                <p className="mt-6 border-t border-white/[0.07] pt-5 text-[11px] leading-5 text-slate-400">
                  <em>
                    These terms are a template and must be reviewed by a
                    qualified legal professional before use.
                  </em>
                </p>
              </div>
              <aside className="min-w-0" aria-label="Terms sidebar">
                <div className="toc-sticky grid max-w-sm gap-4 lg:max-w-none">
                  <nav
                    className="toc-card hidden lg:block"
                    data-toc
                    aria-label="Table of contents"
                  >
                    <p className="toc-title">On this page</p>
                    <ol className="toc-list" data-toc-list />
                  </nav>
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-6">
                    <p className="text-base font-semibold text-white">
                      Questions about these terms?
                    </p>
                    <p className="mt-2 text-xs leading-6 text-muted">
                      Our support team can clarify any clause before you place
                      your first order.
                    </p>
                    <Link
                      href="/contact/"
                      className="btn-secondary mt-4 min-h-11 w-full px-4 text-xs"
                    >
                      Contact support
                    </Link>
                    {" "}
                    <a
                      href={`mailto:${supportEmail}`}
                      className="mt-3 inline-block break-all text-xs font-semibold text-mint"
                    >
                      {supportEmail}
                    </a>
                  </div>
                </div>
              </aside>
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
        {/* Footer: shared home-page component. */}
        <SiteFooter active="terms" />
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
          "/scripts/reading.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
