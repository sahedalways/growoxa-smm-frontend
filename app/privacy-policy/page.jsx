import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
import { getLegalSettings } from "../../lib/siteSettings";
export const metadata = {
  title: "Privacy Policy | Growoxa",
  description:
    "A plain-language explanation of what information Growoxa collects, how we use it, and the choices you have.",
  alternates: {
    canonical: "https://luminous-fudge-d9f701.netlify.app/privacy-policy/",
  },
  openGraph: {
    title: "Privacy Policy | Growoxa",
    description:
      "A plain-language explanation of what information Growoxa collects, how we use it, and the choices you have.",
    type: "website",
    url: "https://luminous-fudge-d9f701.netlify.app/privacy-policy/",
    images: [
      {
        url: "https://luminous-fudge-d9f701.netlify.app/assets/blog/og-privacy.png",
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
    analyticsTools,
    cookieBanner,
    dataSharingProviders,
    dataProcessing,
    retentionPeriods,
    privacyLaws,
    privacyCountries,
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
              src="/assets/blog/pulsegrow-privacy-hero-bg.png"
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
                  Privacy <span className="text-lime">Policy</span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  A plain-language explanation of what information we collect,
                  how we use it, and the choices you have.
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
            aria-label="Privacy policy content"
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
                  <section id="who-we-are" aria-labelledby="who-we-are-title">
                    <h2 id="who-we-are-title">Who we are and scope</h2>
                    <p>
                      Growoxa (“we”, “us”) is a social media services panel
                      for creators, brands and agencies.{" "}
                      <span className="font-semibold text-slate-200">
                        {companyName}
                        {companyAddress ? `, ${companyAddress}` : ""}
                      </span>
                    </p>
                    <p>
                      This policy explains what information we collect when you
                      visit our website, create an account, place orders, or
                      contact support — and how we use, share and protect that
                      information. It covers the Growoxa website and panel
                      only; third-party platforms you link to have their own
                      terms and privacy policies.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="information-we-collect"
                    aria-labelledby="information-we-collect-title"
                  >
                    <h2 id="information-we-collect-title">
                      Information we collect
                    </h2>
                    <p>
                      We collect only the information we need to run the
                      service, process your orders and support you. The main
                      categories are:
                    </p>
                    <h3>Account information</h3>
                    <p>
                      When you register, we collect your name or username, your
                      email address, and your password — which is stored only in
                      hashed form, never as plain text.
                    </p>
                    <h3>Order information</h3>
                    <p>
                      When you place orders, we keep the service chosen, the
                      links you submit, quantities, order status and your order
                      history, so you can track everything from your dashboard.
                    </p>
                    <h3>Payment information</h3>
                    <p>
                      Payments are handled by third-party payment providers{" "}
                      <span className="font-semibold text-slate-200">
                        {paymentProviders}
                      </span>
                      . We receive confirmation of your payment and transaction
                      references, but we do not store full card details on our
                      servers.
                    </p>
                    <h3>Support messages</h3>
                    <p>
                      When you contact us through the contact form or by email,
                      we keep what you send — including order IDs and the
                      details needed to help — so we can respond and improve our
                      support.
                    </p>
                    <h3>Technical information</h3>
                    <p>
                      We automatically collect basic technical details such as
                      your IP address, device and browser type, pages visited
                      and cookie identifiers. This helps us keep the service
                      secure, fix problems and understand how the site is used.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="how-we-use" aria-labelledby="how-we-use-title">
                    <h2 id="how-we-use-title">How we use your information</h2>
                    <p>We use your information to:</p>
                    <ul>
                      <li>
                        Provide the service and track your orders from placement
                        to delivery.
                      </li>
                      <li>Process payments and prevent billing errors.</li>
                      <li>
                        Respond to support requests and resolve order issues.
                      </li>
                      <li>
                        Keep the service secure, detect misuse and prevent
                        fraud.
                      </li>
                      <li>
                        Improve the service, including fixing bugs and
                        understanding usage.
                      </li>
                      <li>
                        Send service emails such as order confirmations and
                        important notices.
                      </li>
                      <li>
                        Send marketing emails only where you have given consent
                        — you can opt out at any time.
                      </li>
                    </ul>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="cookies" aria-labelledby="cookies-title">
                    <h2 id="cookies-title">Cookies and similar technologies</h2>
                    <p>
                      We use a small number of cookies and similar storage to
                      make the site work:
                    </p>
                    <ul>
                      <li>
                        <strong>Essential cookies</strong> keep you logged in
                        and remember security settings. The site cannot work
                        without them.
                      </li>
                      <li>
                        <strong>Preference cookies</strong> remember choices
                        such as interface settings.
                      </li>
                      <li>
                        <strong>Analytics cookies</strong> help us understand
                        visits in aggregate{" "}
                        {analyticsTools}
                        .
                      </li>
                    </ul>
                    <p>
                      You can control cookies through your browser settings,
                      including blocking or deleting them. Note that blocking
                      essential cookies will prevent you from logging in or
                      placing orders.{" "}
                      {cookieBanner}
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="how-we-share"
                    aria-labelledby="how-we-share-title"
                  >
                    <h2 id="how-we-share-title">How we share information</h2>
                    <p>
                      We do not sell your personal information{" "}
                      {dataProcessing}
                      . We share limited information only where needed:
                    </p>
                    <ul>
                      <li>
                        <strong>Service providers</strong> that help us run the
                        service, such as payment processing, hosting, email
                        delivery and analytics{" "}
                        {dataSharingProviders}
                        .
                      </li>
                      <li>
                        <strong>Legal requirements</strong>, where we must
                        comply with a law, court order or lawful request.
                      </li>
                      <li>
                        <strong>Business transfers</strong>, if Growoxa is
                        involved in a merger, acquisition or sale of assets — in
                        which case we will take reasonable steps to notify you.
                      </li>
                    </ul>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="social-media-links"
                    aria-labelledby="social-media-links-title"
                  >
                    <h2 id="social-media-links-title">
                      Social media links and platforms
                    </h2>
                    <p>
                      To fulfil an order we only need the public link or
                      username you submit — for example, the link to a post,
                      video or profile. We never ask for your social media
                      account passwords{" "}
                      {dataProcessing}
                      . Please never send passwords through our forms or support
                      channels.
                    </p>
                    <p>
                      Each social platform has its own terms and privacy policy,
                      which apply to your use of that platform. We encourage you
                      to follow the terms and policies of each platform you use.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="data-retention"
                    aria-labelledby="data-retention-title"
                  >
                    <h2 id="data-retention-title">Data retention</h2>
                    <p>
                      We keep your information only for as long as needed to
                      provide the service and meet legal or accounting duties.{" "}
                      {retentionPeriods}
                    </p>
                    <p>
                      When information is no longer needed, we delete it or
                      anonymise it so it can no longer identify you.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="security" aria-labelledby="security-title">
                    <h2 id="security-title">Security</h2>
                    <p>
                      We use reasonable technical and organisational measures to
                      protect your information — including encrypted
                      connections, hashed passwords and limited internal access.
                      However, no system is 100% secure, and we cannot promise
                      absolute security. If you believe your account has been
                      compromised, contact us right away at{" "}
                      <a href={`mailto:${supportEmail}`}>
                        {supportEmail}
                      </a>
                      .
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="your-rights" aria-labelledby="your-rights-title">
                    <h2 id="your-rights-title">Your rights and choices</h2>
                    <p>
                      You have choices over your information. Depending on where
                      you live, you may have the right to access, correct or
                      delete your personal information, to object to certain
                      uses, to withdraw consent, and to unsubscribe from
                      marketing emails.{" "}
                      {privacyLaws}
                    </p>
                    <p>
                      To exercise any of these rights, email{" "}
                      <a href={`mailto:${supportEmail}`}>
                        {supportEmail}
                      </a>{" "}
                      from the address linked to your account. We will respond
                      within a reasonable time and may ask you to verify your
                      identity first. Marketing emails always include an
                      unsubscribe option.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="international-transfers"
                    aria-labelledby="international-transfers-title"
                  >
                    <h2 id="international-transfers-title">
                      International transfers
                    </h2>
                    <p>
                      Your information may be processed in countries other than
                      the one where you live, including where our hosting or
                      service providers operate{" "}
                      {privacyCountries}
                      . Where required by law, we use appropriate safeguards for
                      such transfers.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section
                    id="childrens-privacy"
                    aria-labelledby="childrens-privacy-title"
                  >
                    <h2 id="childrens-privacy-title">Children&apos;s privacy</h2>
                    <p>
                      The service is not intended for people under 13 (or 16
                      where a higher age applies){" "}
                      <span className="font-semibold text-slate-200">
                        {minimumAge} years old
                      </span>
                      . We do not knowingly collect information from children.
                      If you believe a child has provided us with information,
                      contact us and we will take steps to delete it.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="changes" aria-labelledby="changes-title">
                    <h2 id="changes-title">Changes to this policy</h2>
                    <p>
                      We may update this policy from time to time. When we do,
                      we will post the updated version on this page and revise
                      the “Last updated” date above. If a change materially
                      affects how we handle your information, we will take
                      reasonable steps to notify you — for example, by email or
                      a notice in your account — before it takes effect.
                    </p>
                  </section>
                </div>
                <div className="legal-card mt-6" data-reveal>
                  <section id="contact-us" aria-labelledby="contact-us-title">
                    <h2 id="contact-us-title">Contact us</h2>
                    <p>
                      Questions about this policy or your information? Reach us
                      at{" "}
                      <a href={`mailto:${supportEmail}`}>
                        {supportEmail}
                      </a>
                      , or send a message through our{" "}
                      <Link href="/contact/">contact page</Link>. We aim to reply to
                      privacy requests promptly.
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
                    This policy is a template and must be reviewed by a
                    qualified legal professional before use.
                  </em>
                </p>
              </div>
              <aside className="min-w-0" aria-label="Policy sidebar">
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
                      Questions about your data?
                    </p>
                    <p className="mt-2 text-xs leading-6 text-muted">
                      Our support team can help with access, correction or
                      deletion requests.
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
        <SiteFooter active="privacy" />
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
