import PageScripts from "../../components/PageScripts";

export const metadata = {
  title: "About Us | PulseGrow: Social growth, simplified",
  description:
    "Learn who is behind PulseGrow, what we believe in, and why creators, brands and agencies use our SMM panel to grow with clear pricing and real support.",
  openGraph: {
    title: "About Us | PulseGrow: Social growth, simplified",
    description:
      "Learn who is behind PulseGrow, what we believe in, and why creators, brands and agencies use our SMM panel to grow with clear pricing and real support.",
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
            <a
              href="/#home"
              className="flex items-center gap-2.5"
              aria-label="Growoxa home"
            >
              <img
                src="/assets/growoxa-logo-transparent.png"
                alt="Growoxa"
                className="h-9"
                style={{ width: "auto", height: "2.25rem" }}
                width={1271}
                height={291}
              />
            </a>
            <div className="hidden items-center gap-8 text-[13px] font-medium text-slate-300 nav:flex">
              <a className="nav-link transition" href="/#home">
                Home
              </a>
              <a
                className="nav-link transition"
                href="/about/"
                aria-current="location"
              >
                About
              </a>
              <a className="nav-link transition" href="/services/">
                Services
              </a>
              <a className="nav-link transition" href="/api/">
                API
              </a>
              <a className="nav-link transition" href="/blog/">
                Blog
              </a>
              <a className="nav-link transition" href="/contact/">
                Contact
              </a>
            </div>
            <div className="hidden items-center gap-3 nav:flex">
              <a
                href="/login/"
                className="px-3 py-2 text-[13px] font-semibold text-slate-200 transition"
              >
                Log in
              </a>
              <a
                href="/register/"
                className="btn-primary min-h-10 rounded-lg px-4 text-[13px]"
              >
                Sign up <span aria-hidden="true">↗</span>
              </a>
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
              <a
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/#home"
              >
                Home
              </a>
              <a
                className="nav-link rounded-lg bg-mint/[0.08] px-3 py-2.5 text-sm text-lime"
                href="/about/"
                aria-current="location"
              >
                About
              </a>
              <a
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/services/"
              >
                Services
              </a>
              <a
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/api/"
              >
                API
              </a>
              <a
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/blog/"
              >
                Blog
              </a>
              <a
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
                href="/contact/"
              >
                Contact
              </a>
              <div className="mt-1 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <a
                  href="/login/"
                  className="btn-secondary min-h-10 rounded-lg px-3 text-xs"
                >
                  Log in
                </a>
                <a
                  href="/register/"
                  className="btn-primary min-h-10 rounded-lg px-3 text-xs"
                >
                  Sign up <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </header>
        <main id="main">
          {/* Hero */}
          <section
            id="about-hero"
            className="about-hero section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="about-title"
          >
            <img
              className="about-hero-mesh"
              src="/assets/pulsegrow-about-hero-bg.png"
              width={1600}
              height={900}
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
                  <span data-about-copy="hero.eyebrow">About PulseGrow</span>
                </div>
                <h1
                  id="about-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[650px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  Social growth,{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    simplified.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  data-about-copy="hero.copy"
                  className="hero-intro-item mt-6 max-w-[540px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  We built PulseGrow so creators, brands and agencies can grow
                  with reliable services, transparent pricing and a dashboard
                  that is easy to follow.
                </p>
                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <a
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
                  </a>
                  <a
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
                  </a>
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
                </div>
              </div>
            </div>
          </section>
          {/* Our story */}
          <section
            id="our-story"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f]"
            aria-labelledby="story-title"
          >
            <div className="site-container section-space grid items-center gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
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
                  <span data-about-copy="story.eyebrow">OUR STORY</span>
                </p>
                <h2 id="story-title" className="section-title">
                  <span className="block">Started simple.</span>
                  <span className="block text-mint">Built to last.</span>
                </h2>
                <div
                  className="mt-5 max-w-xl space-y-4 text-sm leading-7 text-slate-300 sm:text-base"
                  data-about-story
                >
                  <p>
                    Social growth tools often felt confusing, unclear and
                    unreliable. We thought ordering support for a campaign
                    should feel simpler than that.
                  </p>
                  <p>
                    PulseGrow was made to be clear before you order, easy to
                    track once you begin, and backed by real people when you
                    need a hand.
                  </p>
                  <p>
                    Since [PLACEHOLDER: founding year], our [PLACEHOLDER: team
                    size] team has kept the focus on making every next move feel
                    easier to understand.
                  </p>
                </div>
              </div>
              <div
                data-about-reveal
                className="about-story-media panel-card relative overflow-hidden p-4 sm:p-6"
              >
                <img
                  src="/assets/pulsegrow-about-story.png"
                  width={1000}
                  height={800}
                  alt="Illustrated path of milestones leading to a phone with a growing profile chart."
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 block h-auto w-full"
                />
              </div>
            </div>
          </section>
          {/* Statistics */}
          <section
            id="stats"
            className="section-divider site-container py-12 sm:py-16"
            aria-label="PulseGrow by the numbers"
          >
            <div className="stats-ribbon grid overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
              <article
                className="stat-item min-h-[154px] border-b border-white/[0.07] p-6 sm:p-7 lg:border-b-0 lg:border-r last:border-b-0 last:border-r-0"
                data-about-stat={0}
              >
                <p className="text-4xl font-semibold tracking-[-.04em] text-lime sm:text-5xl">
                  <span
                    className="count-value"
                    data-target="2.4"
                    data-decimals={1}
                  >
                    2.4
                  </span>
                  M+
                </p>
                <p className="mt-5 text-sm text-slate-300">Orders delivered</p>
              </article>
              <article
                className="stat-item min-h-[154px] border-b border-white/[0.07] p-6 sm:p-7 lg:border-b-0 lg:border-r"
                data-about-stat={1}
              >
                <p className="text-4xl font-semibold tracking-[-.04em] text-mint sm:text-5xl">
                  <span className="count-value" data-target={32}>
                    32
                  </span>
                  k+
                </p>
                <p className="mt-5 text-sm text-slate-300">Happy customers</p>
              </article>
              <article
                className="stat-item min-h-[154px] border-b border-white/[0.07] p-6 sm:p-7 sm:border-b-0 lg:border-r"
                data-about-stat={2}
              >
                <p className="text-4xl font-semibold tracking-[-.04em] text-white sm:text-5xl">
                  24/7
                </p>
                <p className="mt-5 text-sm text-slate-300">Support available</p>
              </article>
              <article
                className="stat-item min-h-[154px] p-6 sm:p-7"
                data-about-stat={3}
              >
                <p className="text-4xl font-semibold tracking-[-.04em] text-mint sm:text-5xl">
                  <span className="count-value" data-target={1200}>
                    1200
                  </span>
                  +
                </p>
                <p className="mt-5 text-sm text-slate-300">
                  Services available
                </p>
              </article>
            </div>
          </section>
          {/* Mission and vision */}
          <section
            id="mission"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f]"
            aria-labelledby="mission-title"
          >
            <div className="site-container section-space">
              <div className="max-w-2xl" data-about-reveal>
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
                  WHAT GUIDES US
                </p>
                <h2 id="mission-title" className="section-title">
                  A clear purpose.{" "}
                  <span className="text-lime">A confident future.</span>
                </h2>
                <p className="section-copy">
                  The two ideas that keep our product decisions grounded and our
                  experience easy to use.
                </p>
              </div>
              <div className="about-spotlight mt-9 grid gap-4 md:grid-cols-2">
                <article
                  data-about-reveal
                  className="about-guiding-card feature-card premium-card relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d1b13]"
                >
                  <div
                    className="about-guiding-visual about-guiding-visual-mission"
                    aria-hidden="true"
                  >
                    <span className="about-guiding-visual-label">
                      MISSION / 01
                    </span>
                    <img
                      src="/assets/pulsegrow-mission-card.jpg"
                      width={1983}
                      height={793}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="about-guiding-visual-image"
                    />
                  </div>
                  <div className="about-guiding-copy p-6 sm:p-8">
                    <span className="mini-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                        <circle
                          cx={12}
                          cy={12}
                          r={7}
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                        <circle cx={12} cy={12} r={2} fill="currentColor" />
                        <path
                          d="m14 10 6-6M16 4h4v4"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[.16em] text-mint">
                      Our mission
                    </p>
                    <h3 className="mt-3 max-w-md text-2xl font-semibold tracking-[-.04em] text-white">
                      Make social growth simple, transparent and accessible for
                      everyone.
                    </h3>
                  </div>
                </article>
                <article
                  data-about-reveal
                  className="about-guiding-card feature-card premium-card relative overflow-hidden rounded-2xl border border-white/[0.07] bg-mint/[0.06]"
                >
                  <div
                    className="about-guiding-visual about-guiding-visual-vision"
                    aria-hidden="true"
                  >
                    <span className="about-guiding-visual-label">
                      VISION / 02
                    </span>
                    <img
                      src="/assets/pulsegrow-vision-card.jpg"
                      width={1672}
                      height={941}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="about-guiding-visual-image"
                    />
                  </div>
                  <div className="about-guiding-copy p-6 sm:p-8">
                    <span className="mini-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                        <path
                          d="M3 12s3.5-5 9-5 9 5 9 5-3.5 5-9 5-9-5-9-5Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx={12}
                          cy={12}
                          r="2.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                    </span>
                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[.16em] text-mint">
                      Our vision
                    </p>
                    <h3 className="mt-3 max-w-md text-2xl font-semibold tracking-[-.04em] text-white">
                      A place where every creator, brand and agency can plan,
                      order and track growth with confidence.
                    </h3>
                  </div>
                </article>
              </div>
            </div>
          </section>
          {/* Values */}
          <section
            id="about-values"
            className="section-divider relative isolate overflow-hidden ghost-section section-space site-container"
            aria-labelledby="values-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="VALUES"
              aria-hidden="true"
            >
              VALUES
            </span>
            <div className="grid items-center gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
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
                  OUR VALUES
                </p>
                <h2 id="values-title" className="section-title">
                  What we stand for.
                </h2>
                <p className="section-copy">
                  Helpful tools start with honest information, a thoughtful
                  interface and people who stay close to the work.
                </p>
                <img
                  src="/assets/pulsegrow-about-values.png"
                  width={900}
                  height={700}
                  alt="Illustrated shield with a checkmark, headset support and a dashboard card."
                  loading="lazy"
                  decoding="async"
                  className="about-values-art mt-8 block h-auto w-full max-w-md"
                />
              </div>
              <div
                className="about-spotlight grid gap-3 sm:grid-cols-2 sm:gap-4"
                data-about-values
              >
                <article
                  data-about-reveal
                  className="feature-card premium-card soft-card min-h-[184px] p-5 sm:p-6"
                >
                  <span className="mini-icon">✓</span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    Simple from day one
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    clean dashboard, no learning curve.
                  </p>
                </article>
                <article
                  data-about-reveal
                  className="feature-card premium-card soft-card min-h-[184px] p-5 sm:p-6"
                >
                  <span className="mini-icon">✓</span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    Clear before you order
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    service details and pricing upfront.
                  </p>
                </article>
                <article
                  data-about-reveal
                  className="feature-card premium-card soft-card min-h-[184px] p-5 sm:p-6"
                >
                  <span className="mini-icon">✓</span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    People when you need them
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    real support, around the clock.
                  </p>
                </article>
                <article
                  data-about-reveal
                  className="feature-card premium-card soft-card min-h-[184px] p-5 sm:p-6"
                >
                  <span className="mini-icon">✓</span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    Honest by default
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    no exaggerated promises; delivery notes and refill windows
                    are listed per service.
                  </p>
                </article>
              </div>
            </div>
          </section>
          {/* How it works */}
          <section
            id="how-it-works"
            className="section-divider relative isolate overflow-hidden border-y border-white/[0.055] bg-[#09140f]"
            aria-labelledby="process-title"
          >
            <div className="site-container section-space">
              <div data-about-reveal className="mx-auto max-w-2xl text-center">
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
                  THE PROCESS
                </p>
                <h2 id="process-title" className="section-title mx-auto">
                  Start with one{" "}
                  <span className="text-lime">simple order.</span>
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
                        Start free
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
                        Flexible options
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
                        1,200+ choices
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
                        That's it ✓
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
              <div data-about-reveal className="mt-9 text-center">
                <a
                  href="/services/"
                  className="btn-secondary min-h-11 px-5 text-xs"
                >
                  See all services{" "}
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
                </a>
              </div>
            </div>
          </section>
          {/* Platforms */}
          <section
            id="about-platforms"
            className="section-divider relative isolate overflow-hidden ghost-section section-space site-container"
            aria-labelledby="platforms-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="PLATFORMS"
              aria-hidden="true"
            >
              PLATFORMS
            </span>
            <div data-about-reveal className="mx-auto max-w-2xl text-center">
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
                WHERE YOU GROW
              </p>
              <h2 id="platforms-title" className="section-title mx-auto">
                One panel.{" "}
                <span className="text-mint">Everywhere your audience is.</span>
              </h2>
              <p className="section-copy mx-auto">
                Find clear services for the places where your work, community
                and campaigns already live.
              </p>
            </div>
            <ul
              className="about-platform-grid mt-9"
              aria-label="Platforms PulseGrow supports"
            >
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#FF0000" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" fill="#fff" />
                  </svg>
                </span>
                <span className="platform-chip-name">YouTube</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#1877F2" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="#fff"
                      d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7v1.9h-3v3.2h3V21z"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">Facebook</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand-ig"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <rect
                      x="3.5"
                      y="3.5"
                      width={17}
                      height={17}
                      rx={5}
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx={12}
                      cy={12}
                      r={4}
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.7"
                    />
                    <circle cx="17.4" cy="6.8" r="1.1" fill="#fff" />
                  </svg>
                </span>
                <span className="platform-chip-name">Instagram</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{
                    "--brand-bg": "#000",
                    "--brand-bd": "rgba(255,255,255,.2)",
                  }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M14.5 3v11.1a4 4 0 1 1-3.2-3.9M14.5 3c.4 3.1 2.1 4.8 5 5.3"
                      fill="none"
                      stroke="#FE2C55"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform="translate(-1.1 0)"
                    />
                    <path
                      d="M14.5 3v11.1a4 4 0 1 1-3.2-3.9M14.5 3c.4 3.1 2.1 4.8 5 5.3"
                      fill="none"
                      stroke="#25F4EE"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform="translate(1.1 0)"
                    />
                    <path
                      d="M14.5 3v11.1a4 4 0 1 1-3.2-3.9M14.5 3c.4 3.1 2.1 4.8 5 5.3"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">TikTok</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#229ED9" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="#fff"
                      d="M21 4 3.5 10.8c-.9.4-.8 1 .1 1.3l4.4 1.4 1.7 5.1c.2.6.1.8.7.8.4 0 .7-.2 1-.5l2.1-2 4.1 3c.7.5 1.2.2 1.4-.6L22 5.2c.2-1-.4-1.5-1-1.2ZM9 13l8.8-5.5c.4-.2.6-.1.3.2l-7.2 6.7-.3 3.1z"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">Telegram</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{
                    "--brand-bg": "#000",
                    "--brand-bd": "rgba(255,255,255,.2)",
                  }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="#fff"
                      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">X / Twitter</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#0A66C2" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="#fff"
                      d="M5.5 9.2h3v9.3h-3zM7 5.4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM11 9.2h2.9v1.3c.5-.9 1.4-1.6 2.8-1.6 2.8 0 3.3 1.8 3.3 4.1v5.5h-3v-4.9c0-1.2 0-2.5-1.6-2.5s-1.8 1.2-1.8 2.4v5h-3z"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">LinkedIn</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#5865F2" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M7.2 6.1a17 17 0 0 1 9.6 0l2.6 10.1a13 13 0 0 1-4 2.1l-.9-1.4a9 9 0 0 0 1.6-.7 13 13 0 0 1-8.2 0 9 9 0 0 0 1.6.7l-.9 1.4a13 13 0 0 1-4-2.1z"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <circle cx={9} cy="12.2" r="1.1" fill="#fff" />
                    <circle cx={15} cy="12.2" r="1.1" fill="#fff" />
                  </svg>
                </span>
                <span className="platform-chip-name">Discord</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#1DB954" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M6.5 9.5c3.8-1.1 7.9-.7 11 1M7.3 12.5c3-.8 6.5-.5 9.1.9M8 15.3c2.3-.5 4.6-.2 6.8.9"
                      fill="none"
                      stroke="#000"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">Spotify</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#9146FF" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M5 4h16v11l-4.3 4.1h-3.8L10 22v-2.9H6z"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 8v5m4-5v5"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">Twitch</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span
                  className="service-picker-mark brand"
                  style={{ "--brand-bg": "#FF5500" }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M4 14.5v3m3-5.5v5.5m3-9v9m3-12v12m3-8v8h3a3 3 0 0 0 0-6 3.6 3.6 0 0 0-6.6-1.7"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">SoundCloud</span>
              </li>
              <li className="platform-chip" data-about-reveal>
                <span className="service-picker-mark" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M4 19h16M6 16v-4m4 4V9m4 7V6m4 10V3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <path
                      d="m5 9 5-3 4 1 5-4m-3 0h3v3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="platform-chip-name">Website Traffic</span>
              </li>
            </ul>
          </section>
          {/* Testimonials: shared home-page review data and marquee/carousel treatment. */}
          <section
            id="reviews"
            className="section-divider border-y border-white/[0.055] bg-[#09140f]"
            aria-labelledby="reviews-title"
          >
            <div className="relative isolate overflow-hidden ghost-section site-container section-space">
              <span
                className="ghost-heading"
                data-ghost-text="REAL STORIES"
                aria-hidden="true"
              >
                REAL STORIES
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
                  REAL STORIES
                </p>
                <h2 id="reviews-title" className="section-title">
                  What customers <span className="text-lime">value.</span>
                </h2>
                <p className="section-copy">
                  Real stories from creators, agencies and brands growing with
                  PulseGrow.
                </p>
              </div>
              <div
                className="review-marquee-pair mt-9 hidden gap-3 lg:grid"
                role="group"
                aria-label="Customer review marquee"
              >
                <div
                  className="review-marquee-row review-marquee-top"
                  tabIndex={0}
                  aria-label="Customer reviews, first row"
                >
                  <div className="review-marquee-track">
                    <div className="review-marquee-group">
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[11px] tracking-[.12em] text-lime"
                            aria-label="Five stars"
                          >
                            ★★★★★
                          </span>
                          <span className="review-platform">Instagram</span>
                        </div>
                        <blockquote>
                          “The dashboard is clear, and I can track client orders
                          in one place. It has saved me a few hours every week.”
                        </blockquote>
                        <p>
                          <span className="review-initials">AM</span>Ava M.{" "}
                          <small>Social media manager</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[11px] tracking-[.12em] text-lime"
                            aria-label="Five stars"
                          >
                            ★★★★★
                          </span>
                          <span className="review-platform">YouTube</span>
                        </div>
                        <blockquote>
                          “The support team gets back to me, and the order
                          history makes it easy to check what’s running during a
                          launch.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-blue">
                            JL
                          </span>
                          Jonah L. <small>Agency founder</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[11px] tracking-[.12em] text-lime"
                            aria-label="Five stars"
                          >
                            ★★★★★
                          </span>
                          <span className="review-platform">Agency</span>
                        </div>
                        <blockquote>
                          “I started with a small test, checked the delivery
                          notes, then scaled the services that fit my clients.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-pink">
                            RK
                          </span>
                          Riya K. <small>Content creator</small>
                        </p>
                      </article>
                    </div>
                    <div className="review-marquee-group" aria-hidden="true">
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">Instagram</span>
                        </div>
                        <blockquote>
                          “The dashboard is clear, and I can track client orders
                          in one place. It has saved me a few hours every week.”
                        </blockquote>
                        <p>
                          <span className="review-initials">AM</span>Ava M.{" "}
                          <small>Social media manager</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">YouTube</span>
                        </div>
                        <blockquote>
                          “The support team gets back to me, and the order
                          history makes it easy to check what’s running during a
                          launch.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-blue">
                            JL
                          </span>
                          Jonah L. <small>Agency founder</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">Agency</span>
                        </div>
                        <blockquote>
                          “I started with a small test, checked the delivery
                          notes, then scaled the services that fit my clients.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-pink">
                            RK
                          </span>
                          Riya K. <small>Content creator</small>
                        </p>
                      </article>
                    </div>
                  </div>
                </div>
                <div
                  className="review-marquee-row review-marquee-bottom"
                  aria-hidden="true"
                >
                  <div className="review-marquee-track">
                    <div className="review-marquee-group">
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">Agency</span>
                        </div>
                        <blockquote>
                          “I started with a small test, checked the delivery
                          notes, then scaled the services that fit my clients.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-pink">
                            RK
                          </span>
                          Riya K. <small>Content creator</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">Instagram</span>
                        </div>
                        <blockquote>
                          “The dashboard is clear, and I can track client orders
                          in one place. It has saved me a few hours every week.”
                        </blockquote>
                        <p>
                          <span className="review-initials">AM</span>Ava M.{" "}
                          <small>Social media manager</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">YouTube</span>
                        </div>
                        <blockquote>
                          “The support team gets back to me, and the order
                          history makes it easy to check what’s running during a
                          launch.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-blue">
                            JL
                          </span>
                          Jonah L. <small>Agency founder</small>
                        </p>
                      </article>
                    </div>
                    <div className="review-marquee-group">
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">Agency</span>
                        </div>
                        <blockquote>
                          “I started with a small test, checked the delivery
                          notes, then scaled the services that fit my clients.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-pink">
                            RK
                          </span>
                          Riya K. <small>Content creator</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">Instagram</span>
                        </div>
                        <blockquote>
                          “The dashboard is clear, and I can track client orders
                          in one place. It has saved me a few hours every week.”
                        </blockquote>
                        <p>
                          <span className="review-initials">AM</span>Ava M.{" "}
                          <small>Social media manager</small>
                        </p>
                      </article>
                      <article className="marquee-review-card premium-card">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] tracking-[.12em] text-lime">
                            ★★★★★
                          </span>
                          <span className="review-platform">YouTube</span>
                        </div>
                        <blockquote>
                          “The support team gets back to me, and the order
                          history makes it easy to check what’s running during a
                          launch.”
                        </blockquote>
                        <p>
                          <span className="review-initials review-initials-blue">
                            JL
                          </span>
                          Jonah L. <small>Agency founder</small>
                        </p>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
              <div
                id="review-carousel"
                className="review-carousel mt-9 lg:hidden"
                aria-label="Customer reviews"
                tabIndex={0}
              >
                <article className="review-card premium-card soft-card p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] tracking-[.12em] text-lime"
                      aria-label="Five stars"
                    >
                      ★★★★★
                    </span>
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
                    <span
                      className="text-[11px] tracking-[.12em] text-lime"
                      aria-label="Five stars"
                    >
                      ★★★★★
                    </span>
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
                    <span
                      className="text-[11px] tracking-[.12em] text-lime"
                      aria-label="Five stars"
                    >
                      ★★★★★
                    </span>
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
              <div className="review-controls mt-5 flex items-center justify-between lg:hidden">
                <div className="flex gap-2">
                  <button
                    id="review-prev"
                    type="button"
                    className="carousel-arrow"
                    aria-label="Previous review"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    id="review-next"
                    type="button"
                    className="carousel-arrow"
                    aria-label="Next review"
                  >
                    <span aria-hidden="true">→</span>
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
          {/* Mini FAQ */}
          <section
            id="faq"
            className="section-divider relative isolate overflow-hidden ghost-section section-space site-container"
            aria-labelledby="faq-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="QUESTIONS"
              aria-hidden="true"
            >
              QUESTIONS
            </span>
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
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
                  FAQ
                </p>
                <h2 id="faq-title" className="section-title">
                  A little more <span className="text-lime">about us.</span>
                </h2>
                <p className="section-copy">
                  A few practical answers while we prepare the final, verified
                  company details.
                </p>
                <a
                  href="mailto:support@pulsegrow.com"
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
                </a>
              </div>
              <div id="faq-list" className="space-y-2.5" data-about-faq>
                <article
                  className="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6"
                  data-open="true"
                >
                  <h3>
                    <button
                      className="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
                      aria-expanded="true"
                      aria-controls="about-faq-a1"
                    >
                      <span data-faq-question>Who is behind PulseGrow?</span>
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
                    id="about-faq-a1"
                    className="faq-answer"
                    aria-hidden="false"
                  >
                    <div>
                      <p
                        className="pb-5 pr-10 text-xs leading-6 text-muted"
                        data-faq-answer
                      >
                        [PLACEHOLDER: Add a verified description of the
                        PulseGrow founders and team.]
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
                      aria-controls="about-faq-a2"
                    >
                      <span data-faq-question>How can I contact support?</span>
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
                    id="about-faq-a2"
                    className="faq-answer"
                    aria-hidden="true"
                  >
                    <div>
                      <p
                        className="pb-5 pr-10 text-xs leading-6 text-muted"
                        data-faq-answer
                      >
                        [PLACEHOLDER: Confirm the preferred support channels and
                        expected response times.]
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
                      aria-controls="about-faq-a3"
                    >
                      <span data-faq-question>
                        Do you offer support outside business hours?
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
                    id="about-faq-a3"
                    className="faq-answer"
                    aria-hidden="true"
                  >
                    <div>
                      <p
                        className="pb-5 pr-10 text-xs leading-6 text-muted"
                        data-faq-answer
                      >
                        [PLACEHOLDER: Confirm the exact overnight and weekend
                        support coverage before launch.]
                      </p>
                    </div>
                  </div>
                </article>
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
                      Let's get started.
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
                    <a
                      href="/register/"
                      className="btn-primary min-h-[52px] px-6"
                    >
                      Create your free account <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="/services/"
                      className="btn-secondary min-h-[52px] px-6"
                    >
                      Explore services
                    </a>
                  </div>
                </div>
                <img
                  src="/assets/pulsegrow-cta-growth.png"
                  width={1536}
                  height={1024}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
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
                <a href="/#home" className="inline-flex items-center gap-2.5">
                  <img
                    src="/assets/growoxa-logo-transparent.png"
                    alt="Growoxa"
                    className="h-9"
                    style={{ width: "auto", height: "2.25rem" }}
                    width={1271}
                    height={291}
                  />
                </a>
                <p className="mt-4 max-w-xs text-xs leading-6 text-muted">
                  Thoughtful tools for creators, brands and agencies ready to
                  grow their social presence.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white">Explore</h3>
                <ul className="mt-4 space-y-3 text-xs text-muted">
                  <li>
                    <a
                      href="/about/"
                      className="transition text-lime"
                      aria-current="page"
                    >
                      About
                    </a>
                  </li>
                  <li>
                    <a href="/services/" className="transition">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="/api/" className="transition">
                      API
                    </a>
                  </li>
                  <li>
                    <a href="/blog/" className="transition">
                      Blog
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white">
                  Help &amp; support
                </h3>
                <ul className="mt-4 space-y-3 text-xs text-muted">
                  <li>
                    <a href="/contact/" className="transition">
                      Contact support
                    </a>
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
                    <a href="/terms-of-service/" className="transition">
                      Terms of service
                    </a>
                  </li>
                  <li>
                    <a href="/privacy-policy/" className="transition">
                      Privacy policy
                    </a>
                  </li>
                  <li>
                    <a href="/refund-policy/" className="transition">
                      Refund policy
                    </a>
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
                <a
                  href="/#home"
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
                </a>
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
      <a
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
      </a>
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
          "/scripts/about-data.js",
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/about.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
