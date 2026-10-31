import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { BrandLogoLink } from "../../components/site/BrandLogo";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
import PageScripts from "../../components/PageScripts";
import { apiFetch } from "../../lib/server-api";

/* A page written in Admin → Pages. The slug is the URL, so a page called
   "about-us" is served at /about-us/. Rendered per request rather than at
   build time, so a page saved in the panel is live straight away. */
export const dynamic = "force-dynamic";

/** The routes that already exist in the site. */
const RESERVED = new Set([
  "about",
  "api",
  "blog",
  "contact",
  "dashboard",
  "forgot-password",
  "how-it-works",
  "login",
  "register",
  "services",
  "privacy-policy",
  "terms-of-service",
  "refund-policy",
  "pages",
]);

async function loadPage(slug) {
  try {
    const result = await apiFetch("/pages", { query: { slug, limit: 1 } });
    const rows = Array.isArray(result?.data) ? result.data : [];
    return rows[0]?.attributes ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await loadPage(slug);

  if (!page) {
    return { title: "Page not found | Growoxa" };
  }

  return {
    title: `${page.title} | Growoxa`,
    description:
      String(page.body || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 160) || undefined,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;

  if (RESERVED.has(slug)) {
    notFound();
  }

  const page = await loadPage(slug);

  if (!page) {
    notFound();
  }

  const updated = page.updatedAt
    ? new Date(page.updatedAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-lime focus:px-4 focus:py-3 focus:font-bold focus:text-night"
      >
        Skip to content
      </a>

      <div className="min-h-screen overflow-x-clip">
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
          </nav>
        </header>

        <main id="main">
          <section
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="page-title"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="site-container relative py-16 sm:py-20">
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
                  <li>
                    <Link href="/" className="transition hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-lime" aria-current="page">
                    {page.title}
                  </li>
                </ol>
              </nav>

              <div className="relative z-10 max-w-[720px]">
                {page.category && (
                  <p className="eyebrow-line mb-5">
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
                          x={7.2}
                          y={7.5}
                          width="2.6"
                          height={7}
                          rx=".9"
                          fill="#47dfa0"
                        />
                        <rect
                          className="hero-badge-bar hero-badge-bar-three"
                          x={11.4}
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
                    {page.category}
                  </p>
                )}

                <h1
                  id="page-title"
                  className="text-3xl font-semibold leading-tight tracking-[-.04em] text-white sm:text-4xl lg:text-5xl"
                >
                  {page.title}
                </h1>

                {updated && (
                  <p className="mt-5 text-xs text-muted">
                    Last updated:{" "}
                    <span className="font-semibold text-slate-200">{updated}</span>
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="section-divider site-container py-14 sm:py-16">
            <article className="legal-body min-w-0">
              <div className="legal-card" data-reveal>
                <div
                  className="cms-page-body"
                  dangerouslySetInnerHTML={{ __html: page.body }}
                />
              </div>
            </article>
          </section>
        </main>

        <SiteFooter />
      </div>

      <SupportButton />

      <PageScripts
        sources={["/scripts/form-ui.js?v=20261009-api", "/scripts/app.js?v=20261009-api"]}
      />
    </>
  );
}
