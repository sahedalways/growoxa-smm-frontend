import PageScripts from "../components/PageScripts";
import Link from "next/link";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";

export const metadata = {
  title: "Page not found | Growoxa",
  description:
    "This Growoxa page could not be found. Head back home or browse the blog for growth guides.",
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
        <SiteHeader />
        <main id="main">
          <section
            className="section-divider relative isolate overflow-hidden bg-hero-radial ghost-section"
            aria-labelledby="not-found-title"
          >
            <span
              className="ghost-heading"
              data-ghost-text="LOST"
              aria-hidden="true"
            >
              LOST
            </span>
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="site-container relative py-24 text-center sm:py-32">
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
                404
              </p>
              <h1
                id="not-found-title"
                className="mx-auto max-w-2xl text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl"
              >
                This page went <span className="text-lime">off the grid.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
                The link may be old, or the article may have moved. Let's get
                you back to something useful.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/" className="btn-primary min-h-[52px] px-6">
                  Back to home
                </Link>
                <Link href="/blog/" className="btn-secondary min-h-[52px] px-6">
                  Visit the blog
                </Link>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
      <PageScripts
        sources={[
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}