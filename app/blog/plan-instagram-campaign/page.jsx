import PageScripts from "../../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "A better way to plan your next Instagram campaign | PulseGrow Blog",
  description:
    "Set a clear objective, build a realistic posting rhythm, and use simple checkpoints to learn what resonates with your audience.",
  alternates: {
    canonical:
      "https://luminous-fudge-d9f701.netlify.app/blog/plan-instagram-campaign/",
  },
  openGraph: {
    title: "A better way to plan your next Instagram campaign | PulseGrow Blog",
    description:
      "Set a clear objective, build a realistic posting rhythm, and use simple checkpoints to learn what resonates with your audience.",
    type: "article",
    url: "https://luminous-fudge-d9f701.netlify.app/blog/plan-instagram-campaign/",
    images: [
      {
        url: "https://luminous-fudge-d9f701.netlify.app/assets/blog/pulsegrow-blog-instagram-campaign.png",
        width: 1200,
        height: 675,
      },
    ],
    publishedTime: "2026-09-22",
    authors: ["PulseGrow Team"],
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
      <div className="reading-progress" aria-hidden="true">
        <span data-reading-progress />
      </div>
      <div className="min-h-screen overflow-x-clip">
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
          <article
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="article-title"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="site-container relative pb-14 pt-10 sm:pt-14">
              <nav aria-label="Breadcrumb">
                <ol className="breadcrumb-list">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li aria-hidden="true" className="breadcrumb-sep">
                    /
                  </li>
                  <li>
                    <Link href="/blog/">Blog</Link>
                  </li>
                  <li aria-hidden="true" className="breadcrumb-sep">
                    /
                  </li>
                  <li>
                    <span aria-current="page">
                      A better way to plan your next Instagram campaign
                    </span>
                  </li>
                </ol>
              </nav>
              <header className="mt-8 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="tag-chip">Instagram Growth</span>
                  <span className="text-[11px] text-muted">
                    Guide · 6 min read
                  </span>
                </div>
                <h1
                  id="article-title"
                  className="mt-5 text-3xl font-semibold leading-tight tracking-[-.04em] text-white sm:text-4xl lg:text-5xl"
                >
                  A better way to plan your next Instagram campaign
                </h1>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-2.5">
                    <Image
                      src="/assets/blog/pulsegrow-author.jpg"
                      width={32}
                      height={32}
                      alt="Portrait of the PulseGrow content writer"
                      className="h-8 w-8 rounded-full object-cover"
                      loading="lazy"
                      decoding="async"
                      quality={90}
                    />
                    <span className="font-semibold text-slate-200">
                      PulseGrow Team
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-4 w-px bg-white/10 sm:block"
                  />
                  <time dateTime="2026-09-22">Sep 22, 2026</time>
                  <span aria-hidden="true">·</span>
                  <span>6 min read</span>
                </div>
                <div
                  className="mt-6 flex flex-wrap items-center gap-2"
                  aria-label="Share this article"
                >
                  <span className="mr-1 text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                    Share
                  </span>
                  <button
                    type="button"
                    className="share-link"
                    data-copy-link="https://luminous-fudge-d9f701.netlify.app/blog/plan-instagram-campaign/"
                  >
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M8 12.5 11.5 9M7 11l-2.2 2.2a2.5 2.5 0 0 0 3.5 3.5L10.5 14.5M13 9l2.2-2.2a2.5 2.5 0 0 0-3.5-3.5L9.5 5.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span data-copy-label>Copy link</span>
                  </button>
                  <a
                    className="share-link"
                    href="https://twitter.com/intent/tweet?url=https%3A%2F%2Fluminous-fudge-d9f701.netlify.app%2Fblog%2Fplan-instagram-campaign%2F&text=A%20better%20way%20to%20plan%20your%20next%20Instagram%20campaign"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X (Twitter)"
                  >
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M4 4l12 12M16 4 4 16"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="sr-only">X</span>
                  </a>
                  <a
                    className="share-link"
                    href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fluminous-fudge-d9f701.netlify.app%2Fblog%2Fplan-instagram-campaign%2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                  >
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M5 8.5V16M5 5.2v.2M9.5 16v-4.2c0-1.4 1-2.3 2.3-2.3s2.2.9 2.2 2.3V16"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="sr-only">LinkedIn</span>
                  </a>
                  <a
                    className="share-link"
                    href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fluminous-fudge-d9f701.netlify.app%2Fblog%2Fplan-instagram-campaign%2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook"
                  >
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M11 16v-5h2.5L14 8.5H11V7c0-.8.3-1.2 1.3-1.2H14V3.5C13.6 3.4 13 3.4 12.4 3.4c-2 0-3.4 1.2-3.4 3.5v1.6H6.5V11H9v5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="sr-only">Facebook</span>
                  </a>
                </div>
              </header>
              <figure className="mt-9 max-w-4xl" data-reveal>
                <Image
                  src="/assets/blog/pulsegrow-blog-instagram-campaign.png"
                  width={1200}
                  height={675}
                  alt="Illustration of a phone with a photo grid and planning calendar, floating heart icons and a checklist card."
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full rounded-2xl border border-white/[0.08]"
                  quality={90}
                />
              </figure>
              <details className="toc-details mt-8 lg:hidden" data-toc>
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
              <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
                <div className="article-body min-w-0" data-toc-source>
                  <p>
                    Most Instagram campaigns do not fail because the content is
                    bad. They fail because the plan is fuzzy: no clear
                    objective, a posting schedule nobody can keep, and no
                    checkpoints to learn from. The result is a burst of effort,
                    a quiet fade, and very little insight.
                  </p>
                  <p>
                    This guide offers a calmer approach. You will set one
                    objective, build a rhythm that fits your week, and add
                    simple checkpoints so every campaign teaches you something
                    for the next one. It works for a product launch, a seasonal
                    push, or simply a month of more intentional posting.
                  </p>
                  <h2>Start with one clear objective</h2>
                  <p>
                    Every choice in a campaign — format, caption, call to action
                    — becomes easier once the objective is specific. “Grow on
                    Instagram” is not an objective; it is a wish. A useful
                    objective names the audience, the action, and the timeframe.
                  </p>
                  <p>
                    For example, a small shop might write: “Over the next four
                    weeks, get 300 profile visits from Reels viewers so more
                    local shoppers discover the new collection.” That single
                    sentence decides the format (Reels), the metric (profile
                    visits from Reels), and the review date (four weeks out).
                  </p>
                  <p>
                    Pick one primary objective and, at most, one supporting
                    signal. If everything is the goal, nothing gets your full
                    attention.
                  </p>
                  <h2>Build a posting rhythm you can sustain</h2>
                  <p>
                    Consistency beats intensity. Three thoughtful posts a week,
                    kept up for two months, will teach you more than fourteen
                    posts in a frantic week followed by silence. Look at your
                    real calendar — work, family, client deadlines — and choose
                    a rhythm you can keep on a tired week, not just an inspired
                    one.
                  </p>
                  <p>
                    A practical starting mix is two short videos, one carousel
                    or single image, and a few Stories that take minutes to
                    make. Video earns discovery, carousels earn saves, and
                    Stories keep the conversation warm between bigger posts.
                  </p>
                  <h3>A simple weekly template</h3>
                  <p>
                    For example, a steady week might look like this. Treat it as
                    a starting point and adjust the days to fit your own
                    schedule.
                  </p>
                  <div className="article-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Day</th>
                          <th>Format</th>
                          <th>Purpose</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Monday</td>
                          <td>Short video</td>
                          <td>Reach new viewers with one useful idea</td>
                        </tr>
                        <tr>
                          <td>Wednesday</td>
                          <td>Carousel</td>
                          <td>Earn saves with a step-by-step breakdown</td>
                        </tr>
                        <tr>
                          <td>Friday</td>
                          <td>Short video or photo</td>
                          <td>Show the human side: process, customer, story</td>
                        </tr>
                        <tr>
                          <td>Daily</td>
                          <td>Stories (2–3 slides)</td>
                          <td>
                            Polls, questions and behind-the-scenes moments
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <h2>Use checkpoints to learn what resonates</h2>
                  <p>
                    A checkpoint is a short, scheduled pause where you compare
                    what happened against your objective. Without them, you are
                    guessing; with them, patterns appear quickly. Two
                    checkpoints per month is enough for most campaigns.
                  </p>
                  <p>
                    At each checkpoint, look at a small set of signals rather
                    than every number on the screen. Saves and shares tell you
                    the content was worth keeping. Profile visits and follows
                    tell you curiosity turned into interest. Comments tell you a
                    conversation started. One glance at these four beats an hour
                    lost in dashboards.
                  </p>
                  <blockquote>
                    <p>
                      Plan the rhythm first, then let the numbers argue with it.
                      A plan you can measure is a plan you can improve.
                    </p>
                  </blockquote>
                  <p>
                    If you want a ready-made structure for this, our guide to{" "}
                    <Link href="/blog/meaningful-metrics-audience-growth/">
                      meaningful metrics to watch as your audience grows
                    </Link>{" "}
                    walks through a one-page scorecard you can reuse here.
                  </p>
                  <h2>Keep your creative process light</h2>
                  <p>
                    Heavy processes kill good rhythms. Keep creation simple: one
                    filming session for the week’s videos, a small set of
                    caption templates, and a folder of recurring ideas you can
                    rotate. Done well, a week of content fits into a single
                    focused afternoon.
                  </p>
                  <ul className="checklist">
                    <li>
                      Batch similar work: film all videos in one session, write
                      all captions in another.
                    </li>
                    <li>
                      Reuse winners: turn a strong post into a Story series,
                      then into next month’s carousel.
                    </li>
                    <li>
                      Cap editing time: set a timer so polish never delays
                      publishing.
                    </li>
                    <li>
                      Prepare fallback posts: two evergreen drafts for weeks
                      when life gets busy.
                    </li>
                  </ul>
                  <p>
                    Remember to follow Instagram’s rules and community
                    guidelines as you plan — authentic content posted steadily
                    always outperforms shortcuts that risk your account.
                  </p>
                  <h2>Review, then plan the next round</h2>
                  <p>
                    When the campaign ends, hold a short review before planning
                    anything new. Thirty minutes is enough. Ask three questions:
                    what should we keep, what should we drop, and what deserves
                    one experiment next time? Write the answers down; future you
                    will be grateful.
                  </p>
                  <p>
                    Then set the next objective using what you learned. Maybe
                    Reels drove visits but carousels drove saves — the next
                    round can lean into both with clearer roles. Each cycle
                    compounds, and after a few rounds you will have a playbook
                    that is genuinely yours.
                  </p>
                  <hr />
                  <p>
                    A better campaign is rarely a bigger campaign. It is a
                    clearer one: one objective, one sustainable rhythm, and
                    honest checkpoints along the way. Start small, keep notes,
                    and let each round sharpen the next.
                  </p>
                  <p>
                    When you are ready to support your plan,{" "}
                    <Link href="/services/">explore the PulseGrow services</Link> for
                    steady, trackable options — or{" "}
                    <Link href="/register/">create a free account</Link> and keep
                    every order organised from one dashboard.
                  </p>
                </div>
                <aside className="min-w-0" aria-label="Article sidebar">
                  <div className="toc-sticky grid max-w-sm gap-4 lg:max-w-none">
                    <nav
                      className="toc-card hidden lg:block"
                      data-toc
                      aria-label="Table of contents"
                    >
                      <p className="toc-title">On this page</p>
                      <ol className="toc-list" data-toc-list />
                    </nav>
                    <div className="rounded-2xl border border-lime/20 bg-lime/[0.05] p-6">
                      <p className="text-base font-semibold text-white">
                        Ready to grow?
                      </p>
                      <p className="mt-2 text-xs leading-6 text-muted">
                        Clear services, honest details and tracking from one
                        dashboard.
                      </p>
                      <Link
                        href="/register/"
                        className="btn-primary mt-4 min-h-11 w-full px-4 text-xs"
                      >
                        Create free account
                      </Link>
                      <Link
                        href="/services/"
                        className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-mint"
                      >
                        Explore services <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </aside>
              </div>
              <section className="mt-12 max-w-3xl" aria-label="Article tags">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                    Tags
                  </span>
                  <span className="tag-chip">instagram</span>
                  <span className="tag-chip">campaign-planning</span>
                  <span className="tag-chip">content-calendar</span>
                  <span className="tag-chip">engagement</span>
                </div>
              </section>
              <section
                className="mt-8 max-w-3xl rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-6 sm:p-8"
                aria-labelledby="author-title"
              >
                <div className="flex items-start gap-4">
                  <Image
                    src="/assets/blog/pulsegrow-author.jpg"
                    width={56}
                    height={56}
                    alt="Portrait of the PulseGrow content writer"
                    className="h-14 w-14 shrink-0 rounded-2xl object-cover"
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                      Written by
                    </p>
                    <h2
                      id="author-title"
                      className="mt-1 text-lg font-semibold text-white"
                    >
                      PulseGrow Team
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      [PLACEHOLDER: Replace with the author&apos;s name and short
                      bio.]
                    </p>
                  </div>
                </div>
              </section>
              <nav
                className="mt-8 grid max-w-4xl gap-4 sm:grid-cols-2"
                aria-label="More articles"
              >
                <Link
                  href="/blog/simple-profitable-reseller-workflow/"
                  rel="prev"
                  className="soft-card group block p-5 sm:p-6"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                    ← Previous article
                  </span>
                  <span className="mt-2 block text-sm font-semibold leading-6 text-white">
                    How to build a simple, profitable reseller workflow
                  </span>
                </Link>
                <Link
                  href="/blog/repeatable-short-form-content-rhythm/"
                  rel="next"
                  className="soft-card group block p-5 text-right sm:p-6"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[.14em] text-muted">
                    Next article →
                  </span>
                  <span className="mt-2 block text-sm font-semibold leading-6 text-white">
                    Building a repeatable short-form content rhythm
                  </span>
                </Link>
              </nav>
            </div>
          </article>
          {/* Related articles */}
          <section
            id="related"
            className="section-divider site-container section-space"
            aria-labelledby="related-title"
          >
            <div data-reveal className="max-w-2xl">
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
                KEEP READING
              </p>
              <h2 id="related-title" className="section-title">
                Related <span className="text-lime">articles.</span>
              </h2>
            </div>
            <div
              id="related-grid"
              className="mt-8 grid items-stretch gap-4 md:grid-cols-3"
            >
              <Link
                href="/blog/planning-video-launch-week-checklist/"
                aria-label="Read article: Planning a video launch week: a simple checklist"
                className="blog-card soft-card group flex flex-col overflow-hidden"
              >
                <div className="blog-card-art blog-art-one relative h-56 overflow-hidden">
                  <Image
                    className="blog-card-image"
                    src="/assets/blog/pulsegrow-blog-youtube-launch.png"
                    width={1200}
                    height={675}
                    alt="Illustration of a video player with a play button, a launch-week calendar and a rising views chart."
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                  <span className="blog-card-tag">Social strategy</span>
                </div>
                <div className="blog-card-body p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span>Guide</span>
                    <span aria-hidden="true">·</span>
                    <span>5 min read</span>
                  </div>
                  <h3 className="blog-card-title mt-3 text-[15px] font-semibold leading-6">
                    Planning a video launch week: a simple checklist
                  </h3>
                  <p className="blog-card-excerpt mt-2 text-xs leading-6">
                    A calm, day-by-day plan for release week: what to prepare,
                    when to post, and how to keep momentum after launch day.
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
                href="/blog/repeatable-short-form-content-rhythm/"
                aria-label="Read article: Building a repeatable short-form content rhythm"
                className="blog-card soft-card group flex flex-col overflow-hidden"
              >
                <div className="blog-card-art blog-art-two relative h-56 overflow-hidden">
                  <Image
                    className="blog-card-image"
                    src="/assets/blog/pulsegrow-blog-tiktok-rhythm.png"
                    width={1200}
                    height={675}
                    alt="Illustration of a vertical phone screen with a short-video timeline and a repeating schedule loop."
                    loading="lazy"
                    decoding="async"
                    quality={90}
                  />
                  <span className="blog-card-tag">Social strategy</span>
                </div>
                <div className="blog-card-body p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[11px] text-muted">
                    <span>Guide</span>
                    <span aria-hidden="true">·</span>
                    <span>5 min read</span>
                  </div>
                  <h3 className="blog-card-title mt-3 text-[15px] font-semibold leading-6">
                    Building a repeatable short-form content rhythm
                  </h3>
                  <p className="blog-card-excerpt mt-2 text-xs leading-6">
                    Batch ideas, film in focused sessions, and publish on a
                    steady rhythm you can actually keep up with.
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
                    <Link
                      href="/blog/"
                      className="transition text-lime"
                      aria-current="page"
                    >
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
                <a
                  href="#main"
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html:
            '{\n      "@context": "https://schema.org",\n      "@type": "Article",\n      "headline": "A better way to plan your next Instagram campaign",\n      "description": "Set a clear objective, build a realistic posting rhythm, and use simple checkpoints to learn what resonates with your audience.",\n      "datePublished": "2026-09-22",\n      "dateModified": "2026-09-22",\n      "author": { "@type": "Organization", "name": "PulseGrow Team" },\n      "publisher": { "@type": "Organization", "name": "PulseGrow" },\n      "image": "https://luminous-fudge-d9f701.netlify.app/assets/blog/pulsegrow-blog-instagram-campaign.png",\n      "mainEntityOfPage": "https://luminous-fudge-d9f701.netlify.app/blog/plan-instagram-campaign/"\n    }',
        }}
      />
      <PageScripts
        sources={[
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/blog/posts.js?v=20261009-blog",
          "/scripts/reading.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
