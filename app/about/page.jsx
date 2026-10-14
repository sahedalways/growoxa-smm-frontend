import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";
import { aboutContent } from "../../lib/about-content";
import styles from "./about.module.css";
import AboutStoryVisual from "../../components/AboutStoryVisual";
import AnimatedGrowthMark from "../../components/AnimatedGrowthMark";

const valueIconPaths = [
  [
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z",
    "M14 2v6h6M8 13h8M8 17h5",
  ],
  [
    "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8Z",
    "M8 11h8M8 15h4",
  ],
  ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z", "m9 12 2 2 4-4"],
  [
    "M20 7v5h-5M4 17v-5h5",
    "M6.1 7a7 7 0 0 1 11.5-1L20 9M4 15l2.4 3A7 7 0 0 0 17.9 17",
  ],
];

const valueChipIconPaths = [
  ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 16v-4M12 8h.01"],
  [
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    "m8.6 13.5 6.8 4M15.4 6.5l-6.8 4",
  ],
  [
    "M20.9 12.6a9 9 0 1 1-4.5-8.1",
    "m8.5 11.5 3 3L21 5",
  ],
  [
    "M22 7 13.5 15.5l-5-5L2 17",
    "M16 7h6v6",
  ],
];

export const metadata = {
  title: "About Us | Growoxa",
  description: aboutContent.description,
  openGraph: {
    title: "About Us | Growoxa",
    description: aboutContent.description,
    type: "website",
    images: [
      {
        url: "/assets/og-about.png",
        width: 1200,
        height: 630,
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
        {/* Navigation: shared home-page component, with About active. */}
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
              <Link
                className="nav-link transition"
                href="/about/"
                aria-current="location"
              >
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
                className="nav-link rounded-lg bg-mint/[0.08] px-3 py-2.5 text-sm text-lime"
                href="/about/"
                aria-current="location"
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
        <main id="main" className={styles.page}>
          <section
            id="about-hero"
            className="about-hero section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="about-title"
          >
            <Image
              className="about-hero-mesh"
              src="/assets/pulsegrow-about-hero-bg.png"
              fill
              sizes="100vw"
              loading="eager"
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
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
                  <span>About Growoxa</span>
                </div>
                <h1
                  id="about-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  Get to know{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    Growoxa.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  {aboutContent.introduction}
                </p>
                <nav aria-label="About page sections">
                  <div
                    data-intro-order={4}
                    className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                  >
                    <Link
                      href="#our-story"
                      prefetch={false}
                      className="btn-primary min-h-[52px] px-6"
                    >
                      Read our story{" "}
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
                      href="#mission"
                      prefetch={false}
                      className="btn-secondary min-h-[52px] px-6"
                    >
                      Our mission{" "}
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
                </nav>
              </div>
            </div>
          </section>

          <section
            id="our-story"
            className={`site-container ${styles.story}`}
            aria-labelledby="story-title"
          >
            <div className={styles.storyContent} data-about-reveal>
              <p className={`${styles.eyebrow} ${styles.animatedEyebrow}`}>
                <AnimatedGrowthMark />
                <span className={styles.eyebrowRule} aria-hidden="true" />
                <span>01 / Our story</span>
              </p>
              <h2 id="story-title" className={styles.heading}>
                A simple idea.
                <br />
                <span>A more considered experience.</span>
              </h2>
              <div className={styles.storyCopy}>
                {aboutContent.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={styles.storyStatement}>
                <span className={styles.storyStatementIcon} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 18H4v-6c0-4 2-6 5-7m11 13h-5v-6c0-4 2-6 5-7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p>Less guesswork. More understanding.</p>
                  <span>The belief behind what we build.</span>
                </div>
              </div>
            </div>
            <div data-about-reveal>
              <AboutStoryVisual />
            </div>
          </section>

          <section
            id="our-direction"
            className={`site-container ${styles.direction}`}
            aria-labelledby="direction-title"
          >
            <div className={styles.directionHeader} data-about-reveal>
              <div>
                <p className={`${styles.eyebrow} ${styles.animatedEyebrow}`}>
                  <AnimatedGrowthMark />
                  <span className={styles.eyebrowRule} aria-hidden="true" />
                  <span>02 / What guides us</span>
                </p>
                <h2 id="direction-title" className={styles.heading}>
                  Two ideas. <span>One direction.</span>
                </h2>
                <p className={styles.directionCopy}>
                  Our mission shapes what we do today. Our vision gives us a
                  reason to keep improving tomorrow.
                </p>
              </div>
            </div>
            <div className={styles.purposeList}>
              {aboutContent.purpose.map((purpose) => (
                <article
                  id={purpose.id}
                  key={purpose.id}
                  aria-labelledby={`${purpose.id}-title`}
                  data-about-reveal
                  className={`${styles.purposeCard} ${purpose.id === "vision" ? styles.vision : ""}`}
                >
                  <div className={styles.purposeCopy} data-purpose-content>
                    <p className={styles.purposeLabel}>
                      <span className={styles.purposeNumber} aria-hidden="true">
                        {purpose.number}
                      </span>
                      {purpose.label}
                    </p>
                    <h3
                      id={`${purpose.id}-title`}
                      className={styles.purposeTitle}
                    >
                      {purpose.title}
                    </h3>
                    <p className={styles.purposeDescription}>
                      {purpose.description}
                    </p>
                    <ul className={styles.principles}>
                      {purpose.principles.map((principle) => (
                        <li key={principle}>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="m4 10 4 4 8-8"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{principle}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <figure className={styles.purposeMedia} data-purpose-media>
                    <Image
                      src={purpose.image}
                      alt={purpose.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 600px"
                      className={styles.purposeImage}
                    />
                    <figcaption className={styles.mediaLabel}>
                      {purpose.id === "mission"
                        ? "Clarity in every step"
                        : "A shared direction forward"}
                    </figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </section>

          <section
            id="about-values"
            className={styles.values}
            aria-labelledby="values-title"
          >
            <Image
              src="/assets/about-values-bg.webp"
              alt=""
              aria-hidden="true"
              unoptimized
              fill
              sizes="100vw"
              className={styles.valuesBackground}
            />
            <div className={`site-container ${styles.valuesInner}`}>
              <div className={styles.valuesHeader} data-about-reveal>
                <p className={`${styles.eyebrow} ${styles.animatedEyebrow}`}>
                  <AnimatedGrowthMark />
                  <span className={styles.eyebrowRule} aria-hidden="true" />
                  <span>03 / Our principles</span>
                </p>
                <h2 id="values-title" className={styles.heading}>
                  What we choose <span>to stand for.</span>
                </h2>
                <p>
                  Not just words on a page. These are the principles we want
                  reflected in the experience we build.
                </p>
              </div>
              <div className={styles.valueGrid}>
                {aboutContent.values.map((value, index) => (
                  <article
                    key={value.title}
                    className={styles.value}
                    data-about-reveal
                  >
                    <div className={styles.valueTop}>
                      <span className={styles.valueIcon} aria-hidden="true">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          data-value-icon
                        >
                          {valueIconPaths[index].map((path) => (
                            <path key={path} d={path} />
                          ))}
                        </svg>
                      </span>
                      <span className={styles.valueNumber} aria-hidden="true">
                        0{index + 1}
                      </span>
                    </div>
                    <h3>{value.title}</h3>
                    <span className={styles.valueRule} aria-hidden="true" />
                    <p>{value.description}</p>
                    <span className={styles.valueChip}>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {valueChipIconPaths[index].map((path) => (
                          <path key={path} d={path} />
                        ))}
                      </svg>
                      {value.tag}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className={`site-container ${styles.contact}`}
            aria-labelledby="about-contact-title"
          >
            <div className={styles.contactPanel} data-about-reveal>
              <div className={styles.contactCopy} data-contact-copy>
                <h2 id="about-contact-title">
                  Good conversations make better tools.
                </h2>
                <p>
                  Questions about Growoxa, or an idea you would like to share?
                  We would like to hear from you.
                </p>
                <Link
                  href="/contact/"
                  className="btn-primary min-h-12 px-5 text-sm"
                  prefetch={false}
                >
                  Talk to our team <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <figure className={styles.contactMedia} data-contact-media>
                <Image
                  src="/assets/pulsegrow-contact-hero.png"
                  width={1099}
                  height={850}
                  sizes="(max-width: 1023px) 100vw, 460px"
                  alt="Illustration of a support representative with a laptop, surrounded by chat and email symbols."
                  className={styles.contactImage}
                />
              </figure>
            </div>
          </section>
        </main>
        {/* Footer: shared home-page component. */}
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
                    <Link
                      href="/about/"
                      className="transition text-lime"
                      aria-current="page"
                    >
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
        ]}
      />
    </>
  );
}
