import PageScripts from "../../components/PageScripts";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "API | PulseGrow: Connect your panel, site or tools",
  description:
    "Use the PulseGrow API to list services, place orders, check status, request refills and manage your balance programmatically.",
  alternates: {
    canonical: "https://luminous-fudge-d9f701.netlify.app/api/",
  },
  openGraph: {
    title: "API | PulseGrow: Connect your panel, site or tools",
    description:
      "Use the PulseGrow API to list services, place orders, check status, request refills and manage your balance programmatically.",
    type: "website",
    url: "https://luminous-fudge-d9f701.netlify.app/api/",
    images: [
      {
        url: "/assets/og-api.png",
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
        {/* Navigation: shared home-page component, with API active. */}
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
              <Link
                className="nav-link transition text-lime"
                href="/api/"
                aria-current="page"
              >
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
                href="/services/"
              >
                Services
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-lime"
                href="/api/"
                aria-current="page"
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
            id="api-hero"
            className="section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="api-hero-title"
          >
            <picture>
              <source
                media="(max-width: 1023.5px)"
                srcSet="/assets/pulsegrow-api-hero-bg-mobile.png"
              />
              <Image
                className="about-hero-mesh"
                src="/assets/pulsegrow-api-hero-bg.png"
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
              className="pointer-events-none absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg,#07110d 6%,rgba(7,17,13,.9) 36%,rgba(7,17,13,.6) 66%,rgba(7,17,13,.85) 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden lg:block"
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
                  <span>API · simple &amp; powerful</span>
                </div>
                <h1
                  id="api-hero-title"
                  data-intro-order={2}
                  className="hero-intro-item max-w-[620px] text-[2.8rem] font-semibold leading-[1.03] tracking-[-.065em] text-white sm:text-6xl lg:text-[4.25rem]"
                >
                  Build on{" "}
                  <span className="bg-gradient-to-r from-lime to-mint bg-clip-text text-transparent">
                    PulseGrow.
                  </span>
                </h1>
                <p
                  data-intro-order={3}
                  className="hero-intro-item mt-6 max-w-[520px] text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8"
                >
                  Connect your own site, panel or tools to PulseGrow. List
                  services, place orders, track progress and manage your balance
                  — one key, one POST, JSON back.
                </p>
                <div
                  data-intro-order={4}
                  className="hero-intro-item mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <Link href="/login/" className="btn-primary min-h-[52px] px-6">
                    Get your API key{" "}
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
                  <a
                    href="#getting-started"
                    className="btn-secondary min-h-[52px] px-6"
                  >
                    Read the docs{" "}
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
                  className="hero-intro-item mt-7 max-w-full overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0b1711]/90 px-4 py-3 shadow-[0_18px_48px_rgba(0,0,0,.34)]"
                >
                  <code className="flex items-center gap-2 whitespace-nowrap font-mono text-xs text-slate-200">
                    <span className="syntax-method">POST</span>
                    <span className="doc-inline-code">/api/v2</span>
                    <span className="text-muted" aria-hidden="true">
                      ·
                    </span>
                    <span className="doc-inline-code">action=add</span>
                    <span className="text-muted" aria-hidden="true">
                      ·
                    </span>
                    <span className="doc-inline-code">key=YOUR_API_KEY</span>
                  </code>
                </div>
                <p
                  data-intro-order={6}
                  className="hero-intro-item mt-5 text-[11px] leading-5 text-muted"
                >
                  Every example on this page uses{" "}
                  <code className="doc-inline-code">YOUR_API_KEY</code> or an
                  environment variable. Sample responses are illustrative only.
                </p>
              </div>
            </div>
          </section>
          <section
            id="api-docs"
            className="section-divider site-container py-16 sm:py-20"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-8">
              {/* 1. API Documentation */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                {/* Banner Header */}
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    Api Documentations
                  </h2>
                </div>
                {/* Content Body */}
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-3 font-semibold text-slate-400 w-1/3">
                            HTTP Method
                          </td>
                          <td className="px-4 py-3">
                            <span className="bg-lime/10 text-lime border border-lime/20 px-2 py-0.5 rounded text-[11px] font-mono font-bold tracking-wide">
                              POST
                            </span>
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-3 font-semibold text-slate-400">
                            API URL
                          </td>
                          <td className="px-4 py-3 font-mono text-mint text-xs md:text-sm select-all">
                            https://my.smmxz.com/api/v2
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-3 font-semibold text-slate-400">
                            Response format
                          </td>
                          <td className="px-4 py-3 text-slate-300 font-mono text-xs">
                            JSON
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              {/* 2. Service List */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    Service list
                  </h2>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            services
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Example response
                    </p>
                    <pre className="bg-[#040906] p-4 rounded-xl border border-white/[0.08] font-mono text-[13px] text-mint overflow-x-auto leading-relaxed">
                      <code>
                        [{"\n"}
                        {"  "}
                        {"{"}
                        {"\n"}
                        {"    "}&quot;service&quot;: 1,{"\n"}
                        {"    "}&quot;name&quot;: &quot;Followers&quot;,{"\n"}
                        {"    "}&quot;type&quot;: &quot;Default&quot;,{"\n"}
                        {"    "}&quot;category&quot;: &quot;First Category&quot;,{"\n"}
                        {"    "}&quot;rate&quot;: &quot;0.90&quot;,{"\n"}
                        {"    "}&quot;min&quot;: &quot;50&quot;,{"\n"}
                        {"    "}&quot;max&quot;: &quot;10000&quot;,{"\n"}
                        {"    "}&quot;refill&quot;: true,{"\n"}
                        {"    "}&quot;cancel&quot;: true{"\n"}
                        {"  "}
                        {"}"},{"\n"}
                        {"  "}
                        {"{"}
                        {"\n"}
                        {"    "}&quot;service&quot;: 2,{"\n"}
                        {"    "}&quot;name&quot;: &quot;Comments&quot;,{"\n"}
                        {"    "}&quot;type&quot;: &quot;Custom Comments&quot;,{"\n"}
                        {"    "}&quot;category&quot;: &quot;Second Category&quot;,{"\n"}
                        {"    "}&quot;rate&quot;: &quot;8&quot;,{"\n"}
                        {"    "}&quot;min&quot;: &quot;10&quot;,{"\n"}
                        {"    "}&quot;max&quot;: &quot;1500&quot;,{"\n"}
                        {"    "}&quot;refill&quot;: false,{"\n"}
                        {"    "}&quot;cancel&quot;: true{"\n"}
                        {"  "}
                        {"}"}
                        {"\n"}]
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
              {/* 3. Add order */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                      &lt;/&gt;
                    </div>
                    <h2 className="text-white font-semibold text-base md:text-lg">
                      Add order
                    </h2>
                  </div>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  {/* Sub-selector banner */}
                  <div className="relative">
                    <select className="pg-control w-full appearance-none cursor-pointer">
                      <option>Default</option>
                      <option>Package</option>
                      <option>Custom Comments</option>
                      <option>Mentions</option>
                      <option>Mentions with Hashtags</option>
                      <option>Mentions Custom List</option>
                      <option>Mentions Hashtag</option>
                      <option>Mentions User Followers</option>
                      <option>Mentions Media Likers</option>
                      <option>Subscriptions</option>
                      <option>Poll</option>
                    </select>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">add</td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            service
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Service ID
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            link
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Link to page
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            quantity
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Needed quantity
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            runs (optional)
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Runs to deliver
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            interval (optional)
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Interval in minutes
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Example response
                    </p>
                    <pre className="bg-[#040906] p-4 rounded-xl border border-white/[0.08] font-mono text-[13px] text-mint overflow-x-auto leading-relaxed">
                      <code>
                        {"{"}
                        {"\n"}
                        {"  "}&quot;order&quot;: 23501{"\n"}
                        {"}"}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
              {/* 4. Order status */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    Order status
                  </h2>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">status</td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            order
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Order ID
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Example response
                    </p>
                    <pre className="bg-[#040906] p-4 rounded-xl border border-white/[0.08] font-mono text-[13px] text-mint overflow-x-auto leading-relaxed">
                      <code>
                        {"{"}
                        {"\n"}
                        {"  "}&quot;charge&quot;: &quot;0.27819&quot;,{"\n"}
                        {"  "}&quot;start_count&quot;: &quot;3572&quot;,{"\n"}
                        {"  "}&quot;status&quot;: &quot;Partial&quot;,{"\n"}
                        {"  "}&quot;remains&quot;: &quot;157&quot;,{"\n"}
                        {"  "}&quot;currency&quot;: &quot;USD&quot;{"\n"}
                        {"}"}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
              {/* 5. Multiple orders status */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    Multiple orders status
                  </h2>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">status</td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            orders
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Order IDs (separated by a comma, up to 100 IDs)
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Example response
                    </p>
                    <pre className="bg-[#040906] p-4 rounded-xl border border-white/[0.08] font-mono text-[13px] text-mint overflow-x-auto leading-relaxed">
                      <code>
                        {"{"}
                        {"\n"}
                        {"  "}&quot;1&quot;: {"{"}
                        {"\n"}
                        {"    "}&quot;charge&quot;: &quot;0.27819&quot;,{"\n"}
                        {"    "}&quot;start_count&quot;: &quot;3572&quot;,{"\n"}
                        {"    "}&quot;status&quot;: &quot;Partial&quot;,{"\n"}
                        {"    "}&quot;remains&quot;: &quot;157&quot;,{"\n"}
                        {"    "}&quot;currency&quot;: &quot;USD&quot;{"\n"}
                        {"  "}
                        {"}"},{"\n"}
                        {"  "}&quot;10&quot;: {"{"} &quot;error&quot;: &quot;Incorrect order ID&quot; {"}"},
                        {"\n"}
                        {"  "}&quot;100&quot;: {"{"}
                        {"\n"}
                        {"    "}&quot;charge&quot;: &quot;1.44219&quot;,{"\n"}
                        {"    "}&quot;start_count&quot;: &quot;234&quot;,{"\n"}
                        {"    "}&quot;status&quot;: &quot;In progress&quot;,{"\n"}
                        {"    "}&quot;remains&quot;: &quot;10&quot;,{"\n"}
                        {"    "}&quot;currency&quot;: &quot;USD&quot;{"\n"}
                        {"  "}
                        {"}"}
                        {"\n"}
                        {"}"}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
              {/* 6. Create refill */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    Create refill
                  </h2>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">refill</td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            order
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Order ID
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Example response
                    </p>
                    <pre className="bg-[#040906] p-4 rounded-xl border border-white/[0.08] font-mono text-[13px] text-mint overflow-x-auto leading-relaxed">
                      <code>
                        {"{"}
                        {"\n"}
                        {"  "}&quot;refill&quot;: &quot;1&quot;{"\n"}
                        {"}"}
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
              {/* 7. Create cancel */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    Create cancel
                  </h2>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">cancel</td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            orders
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Order IDs (separated by a comma, up to 100 IDs)
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                      Example response
                    </p>
                    <pre className="bg-[#040906] p-4 rounded-xl border border-white/[0.08] font-mono text-[13px] text-mint overflow-x-auto leading-relaxed">
                      <code>
                        [{"\n"}
                        {"  "}
                        {"{"} &quot;order&quot;: 9, &quot;cancel&quot;: {"{"} &quot;error&quot;: &quot;Incorrect
                        order ID&quot; {"}"} {"}"},{"\n"}
                        {"  "}
                        {"{"} &quot;order&quot;: 2, &quot;cancel&quot;: 1 {"}"}
                        {"\n"}]
                      </code>
                    </pre>
                  </div>
                </div>
              </div>
              {/* 8. User balance */}
              <div className="bg-[#0b1711]/90 border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,.34)]">
                <div className="bg-[#060e0a]/40 border-b border-white/[0.08] px-6 py-5 flex items-center gap-3.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-lime/[0.08] text-lime border border-lime/20 font-mono text-xs font-bold">
                    &lt;/&gt;
                  </div>
                  <h2 className="text-white font-semibold text-base md:text-lg">
                    User balance
                  </h2>
                </div>
                <div className="p-5 md:p-6 space-y-5">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#070d0a]/50">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead className="bg-[#0b1711] text-slate-300 font-semibold border-b border-white/[0.08]">
                        <tr>
                          <th className="px-4 py-2.5 w-1/3">Parameters</th>
                          <th className="px-4 py-2.5">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            key
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            Your API key
                          </td>
                        </tr>
                        <tr className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 font-mono text-lime font-medium">
                            action
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">
                            balance
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <button className="bg-emerald-700 hover:bg-emerald-600 text-white px-4 py-2 rounded text-xs font-semibold transition-colors">
                      Example of PHP code
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Who is it for */}
          <section
            id="api-audiences"
            className="section-divider border-y border-white/[0.055] bg-[#09140f]"
          >
            <div className="site-container section-space">
              <div className="max-w-2xl">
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
                  Who is it for
                </p>
                <h2 className="section-title">
                  Built for the people{" "}
                  <span className="text-lime">who build.</span>
                </h2>
                <p className="section-copy">
                  Whether you resell services, run client campaigns or write the
                  tools — the same endpoints, the same predictable shapes.
                </p>
              </div>
              <div
                className="mt-9 grid gap-3 sm:gap-4 md:grid-cols-3"
                data-audiences
              />
            </div>
          </section>
          {/* FAQ */}
          <section
            id="api-faq"
            className="section-divider site-container section-space"
          >
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              <div>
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
                <h2 className="section-title">
                  API questions?
                  <br />
                  <span className="text-lime">We&apos;ve got answers.</span>
                </h2>
                <p className="section-copy">
                  Short answers about keys, limits, duplicates and testing.
                  Anything else, the support team is around.
                </p>
                <Link
                  href="/contact/"
                  className="btn-secondary mt-8 min-h-11 px-4 text-xs"
                >
                  Contact support{" "}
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
              <div className="space-y-2.5" data-api-faq />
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
                    Create a free account, copy your API key and send your first
                    request in a couple of minutes.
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
                      Standard API v2 format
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
                      href="/contact/"
                      className="btn-secondary min-h-[52px] px-6"
                    >
                      Contact support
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
        {/* Footer */}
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
                    <Link
                      href="/api/"
                      className="transition text-lime"
                      aria-current="page"
                    >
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
      {/* Floating support shortcut */}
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
          "/scripts/api-data.js",
          "/scripts/api.js?v=20261009-api-reference",
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
