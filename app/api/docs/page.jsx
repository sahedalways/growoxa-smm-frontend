import Link from "next/link";

import PageScripts from "../../../components/PageScripts";
import { BrandLogoLink } from "../../../components/site/BrandLogo";
import { SiteFooter } from "../../../components/site/SiteFooter";
import { SupportButton } from "../../../components/site/SupportButton";
import { PUBLIC_API_URL } from "../../../lib/server-api";
import {
  API_ACTIONS,
  API_ERRORS,
  API_FAQ,
  AUTH_METHODS,
  BEST_PRACTICES,
  ORDER_STATUSES,
  QUICKSTART,
  codeExamples,
} from "../../../lib/apiDocs";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "API documentation | Growoxa",
  description:
    "The full Growoxa API reference: generate a key, list services, place orders, check status, request refills and manage your balance — with runnable examples in cURL, PHP, Python and Node.js.",
  alternates: {
    canonical: "https://luminous-fudge-d9f701.netlify.app/api/docs/",
  },
  openGraph: {
    title: "API documentation | Growoxa",
    description:
      "The full Growoxa API reference: generate a key, list services, place orders, check status, request refills and manage your balance.",
    type: "website",
    url: "https://luminous-fudge-d9f701.netlify.app/api/docs/",
  },
};

/* The endpoint every call goes to. The backend also answers on `/api` and
 * `/api/v1`; `/api/v2` is the address to write down, so a future breaking
 * change has a version to live under. */
const BASE_URL = `${PUBLIC_API_URL}/api/v2`;

const TOC = [
  { id: "quickstart", label: "Getting started" },
  { id: "authentication", label: "Authentication" },
  ...API_ACTIONS.map((action) => ({ id: action.id, label: action.title })),
  { id: "statuses", label: "Order statuses" },
  { id: "errors", label: "Errors" },
  { id: "code", label: "Code examples" },
  { id: "limits", label: "Best practices" },
  { id: "faq", label: "FAQ" },
];

export default function ApiDocsPage() {
  const examples = codeExamples(BASE_URL);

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
                href="/dashboard/account/"
                className="btn-primary min-h-10 rounded-lg px-4 text-[13px]"
              >
                Get an API key <span aria-hidden="true">↗</span>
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
                viewBox="0 0 20 20"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 5h14M3 10h14M3 15h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                id="menu-close-icon"
                viewBox="0 0 20 20"
                className="hidden h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m5 5 10 10M15 5 5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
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
              <Link className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200" href="/">
                Home
              </Link>
              <Link className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200" href="/about/">
                About
              </Link>
              <Link className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200" href="/services/">
                Services
              </Link>
              <Link
                className="nav-link rounded-lg px-3 py-2.5 text-sm text-lime"
                href="/api/"
                aria-current="page"
              >
                API
              </Link>
              <Link className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200" href="/blog/">
                Blog
              </Link>
              <Link className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200" href="/contact/">
                Contact
              </Link>
              <div className="mt-1 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <Link href="/login/" className="btn-secondary min-h-10 rounded-lg px-3 text-xs">
                  Log in
                </Link>
                <Link href="/dashboard/account/" className="btn-primary min-h-10 rounded-lg px-3 text-xs">
                  API key <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main id="main">
          {/* Hero */}
          <section className="site-container pt-14 pb-10 sm:pt-20">
            <div className="max-w-3xl">
              <p className="doc-section-eyebrow">API documentation</p>
              <h1 className="text-4xl font-semibold leading-[1.1] tracking-[-.05em] text-white sm:text-5xl">
                Everything you need to make a call.
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-300">
                One URL, one request body, one <code className="doc-inline-code">action</code>{" "}
                field. Generate a key from your account, send it with every
                request, and you can list services, place orders, follow their
                progress and manage your balance from your own tools.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/dashboard/account/" className="btn-primary min-h-[48px] px-6">
                  Get an API key <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/api/" className="btn-secondary min-h-[48px] px-6">
                  API overview
                </Link>
              </div>

              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0b1711] p-5">
                <p className="doc-subhead doc-subhead--tight">Base URL</p>
                <code className="block select-all break-all rounded-xl border border-white/[0.08] bg-[#040906] px-4 py-3 font-mono text-[13px] text-mint">
                  {BASE_URL}
                </code>
                <p className="pg-help mt-3">
                  Every request is a <strong>POST</strong> with{" "}
                  <code className="doc-inline-code">
                    application/x-www-form-urlencoded
                  </code>{" "}
                  and a body carrying <code className="doc-inline-code">key</code>{" "}
                  and <code className="doc-inline-code">action</code>.
                </p>
              </div>
            </div>
          </section>

          {/* The reference */}
          <section className="site-container pb-20">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-14">
              <aside className="doc-sidebar">
                <div className="doc-sidebar-inner">
                  <p className="doc-nav-title">On this page</p>
                  <ul className="doc-nav-list">
                    {TOC.map((item, index) => (
                      <li key={item.id}>
                        <a className="doc-nav-link" href={`#${item.id}`}>
                          <span className="doc-nav-index" aria-hidden="true">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              <div className="doc-main">
                {/* Getting started */}
                <section id="quickstart" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">Getting started</p>
                    <h2 className="doc-section-title">Three steps to your first order.</h2>
                  </header>

                  <div className="doc-prose">
                    <p>
                      The API spends the same wallet the panel does, so anything
                      you can order here you can order through the API — and
                      both show up in the same order list.
                    </p>
                  </div>

                  <ol className="doc-steps">
                    {QUICKSTART.map((item) => (
                      <li key={item.step} className="doc-step">
                        <span className="doc-step-index" aria-hidden="true">
                          {item.step}
                        </span>
                        <div>
                          <p className="doc-step-title">{item.title}</p>
                          <p>{item.body}</p>
                          <p style={{ marginTop: ".6rem" }}>
                            <a className="doc-link" href={item.cta.href}>
                              {item.cta.label} →
                            </a>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="doc-callout doc-callout--info">
                    <span className="doc-callout-mark" aria-hidden="true">
                      i
                    </span>
                    <div className="doc-callout-body">
                      <p className="doc-callout-title">Keep the key secret</p>
                      <p>
                        An API key is a password. Store it in an environment
                        variable, never in your source code, and revoke it the
                        moment you think it may have leaked. Revoking a key
                        takes effect immediately.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Authentication */}
                <section id="authentication" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">Authentication</p>
                    <h2 className="doc-section-title">Three ways to send your key.</h2>
                  </header>

                  <div className="doc-prose">
                    <p>
                      Every request carries the key you generated in your
                      account. Pick whichever of the three suits your client —
                      they are equivalent, and the API accepts any of them on
                      every action.
                    </p>
                  </div>

                  <div className="grid gap-3 mt-4">
                    {AUTH_METHODS.map((method) => (
                      <div key={method.title} className="doc-code-block">
                        <div className="doc-code-head">
                          <span className="doc-code-lang">{method.title}</span>
                        </div>
                        <div className="doc-code-body">
                          <pre className="api-code">
                            <code>{method.sample}</code>
                          </pre>
                        </div>
                        <p className="px-4 py-3 text-[12.5px] leading-7 text-slate-400">
                          {method.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* The endpoints */}
                {API_ACTIONS.map((action) => (
                  <section id={action.id} key={action.id} className="doc-section">
                    <header className="doc-section-head">
                      <p className="doc-section-eyebrow">Endpoint</p>
                      <h2 className="doc-section-title">{action.title}</h2>
                    </header>

                    <article className="doc-endpoint panel-card">
                      <div className="doc-endpoint-head">
                        <span className="doc-endpoint-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" fill="none">
                            <path
                              d="M7 4.5 3.5 10 7 15.5M13 4.5l3.5 5-3.5 6M11.5 3.5 8.5 16.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="doc-method">POST</span>
                        <div>
                          <h3 className="doc-endpoint-title">{action.title}</h3>
                          <p className="doc-endpoint-desc">{action.summary}</p>
                        </div>
                      </div>

                      <p className="doc-endpoint-action">
                        <span className="doc-endpoint-action-label">Action</span>
                        <code className="doc-inline-code">
                          action={action.action}
                        </code>
                      </p>

                      <h4 className="doc-subhead">Parameters</h4>
                      <div className="doc-table-wrap">
                        <table className="doc-table doc-table--params">
                          <caption className="sr-only">
                            Parameters for {action.title}
                          </caption>
                          <thead>
                            <tr>
                              <th scope="col">Parameter</th>
                              <th scope="col">Type</th>
                              <th scope="col">Required</th>
                              <th scope="col">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            {action.params.map((param) => (
                              <tr key={param.name}>
                                <th scope="row">
                                  <code className="doc-inline-code">
                                    {param.name}
                                  </code>
                                </th>
                                <td>{param.type}</td>
                                <td>
                                  <span
                                    className={`doc-req doc-req--${
                                      param.required ? "yes" : "no"
                                    }`}
                                  >
                                    {param.required ? "required" : "optional"}
                                  </span>
                                </td>
                                <td>{param.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <h4 className="doc-subhead">Example request</h4>
                      <div className="doc-code-block">
                        <div className="doc-code-head">
                          <span className="doc-code-lang">Request body</span>
                        </div>
                        <div className="doc-code-body">
                          <pre className="api-code">
                            <code>{action.request}</code>
                          </pre>
                        </div>
                      </div>

                      <h4 className="doc-subhead">Example response</h4>
                      <div className="doc-code-block">
                        <div className="doc-code-head">
                          <span className="doc-code-lang">JSON</span>
                        </div>
                        <div className="doc-code-body">
                          <pre className="api-code">
                            <code>{action.response}</code>
                          </pre>
                        </div>
                      </div>

                      {action.extra ? (
                        <>
                          <h4 className="doc-subhead">{action.extra.title}</h4>
                          <div className="doc-code-block">
                            <div className="doc-code-head">
                              <span className="doc-code-lang">Request body</span>
                            </div>
                            <div className="doc-code-body">
                              <pre className="api-code">
                                <code>{action.extra.request}</code>
                              </pre>
                            </div>
                          </div>
                          <p className="doc-subhead">Example response</p>
                          <div className="doc-code-block">
                            <div className="doc-code-head">
                              <span className="doc-code-lang">JSON</span>
                            </div>
                            <div className="doc-code-body">
                              <pre className="api-code">
                                <code>{action.extra.response}</code>
                              </pre>
                            </div>
                          </div>
                        </>
                      ) : null}

                      {action.fields ? (
                        <>
                          <h4 className="doc-subhead">Response fields</h4>
                          <div className="doc-table-wrap">
                            <table className="doc-table">
                              <caption className="sr-only">
                                Response fields for {action.title}
                              </caption>
                              <thead>
                                <tr>
                                  <th scope="col">Field</th>
                                  <th scope="col">Description</th>
                                </tr>
                              </thead>
                              <tbody>
                                {action.fields.map((field) => (
                                  <tr key={field.name}>
                                    <th scope="row">
                                      <code className="doc-inline-code">
                                        {field.name}
                                      </code>
                                    </th>
                                    <td>{field.description}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </>
                      ) : null}

                      {action.notes?.length ? (
                        <ul className="doc-notes">
                          {action.notes.map((note) => (
                            <li key={note}>{note}</li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </section>
                ))}

                {/* Order statuses */}
                <section id="statuses" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">Reference</p>
                    <h2 className="doc-section-title">Order statuses</h2>
                  </header>

                  <div className="doc-prose">
                    <p>
                      The <code className="doc-inline-code">status</code> field
                      uses the values below. Treat it as a display string first
                      and a machine value second — match on the wording you
                      expect, and keep a fallback for anything new.
                    </p>
                  </div>

                  <div className="table-scroll doc-table-wrap mt-4">
                    <table className="doc-table doc-table--status">
                      <caption className="sr-only">Order status values</caption>
                      <thead>
                        <tr>
                          <th scope="col">Status</th>
                          <th scope="col">Meaning</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ORDER_STATUSES.map((row) => (
                          <tr key={row.label}>
                            <th scope="row">
                              <span
                                className={`status-badge status-badge--${row.tone}`}
                              >
                                {row.label}
                              </span>
                            </th>
                            <td>{row.meaning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Errors */}
                <section id="errors" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">Reference</p>
                    <h2 className="doc-section-title">Errors</h2>
                  </header>

                  <div className="doc-prose">
                    <p>
                      A failed call answers with a non-2xx status and a JSON
                      object carrying an <code className="doc-inline-code">error</code>{" "}
                      key instead of the data you asked for. Handle it on every
                      call.
                    </p>
                  </div>

                  <div className="doc-table-wrap mt-4">
                    <table className="doc-table">
                      <caption className="sr-only">
                        Common error responses
                      </caption>
                      <thead>
                        <tr>
                          <th scope="col">Example response</th>
                          <th scope="col">Meaning</th>
                          <th scope="col">What to do</th>
                        </tr>
                      </thead>
                      <tbody>
                        {API_ERRORS.map((row) => (
                          <tr key={row.response}>
                            <th scope="row">
                              <code className="doc-inline-code">
                                {row.response}
                              </code>
                            </th>
                            <td>{row.meaning}</td>
                            <td>{row.action}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="doc-callout doc-callout--warn">
                    <span className="doc-callout-mark" aria-hidden="true">
                      !
                    </span>
                    <div className="doc-callout-body">
                      <p className="doc-callout-title">
                        A batch can fail one row at a time
                      </p>
                      <p>
                        The multiple-status and bulk refill endpoints answer
                        with one row per order, and each row carries its own
                        error. One bad order ID must never break the rest of
                        your run.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Code examples */}
                <section id="code" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">Examples</p>
                    <h2 className="doc-section-title">
                      Your first call, in four languages.
                    </h2>
                  </header>

                  <div className="doc-prose">
                    <p>
                      The same request in cURL, PHP, Python and Node.js. Every
                      one of them reads the key from an environment variable
                      called <code className="doc-inline-code">GROWOXA_API_KEY</code>{" "}
                      so the secret never ends up in your source code.
                    </p>
                  </div>

                  <div className="grid gap-3 mt-4">
                    {examples.map((example) => (
                      <div key={example.id} className="doc-code-block">
                        <div className="doc-code-head">
                          <span className="doc-code-lang">{example.label}</span>
                        </div>
                        <div className="doc-code-body">
                          <pre className="api-code">
                            <code>{example.code}</code>
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Best practices */}
                <section id="limits" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">Reference</p>
                    <h2 className="doc-section-title">
                      Best practices &amp; limits
                    </h2>
                  </header>

                  <ul className="doc-checklist mt-4">
                    {BEST_PRACTICES.map((item) => (
                      <li key={item}>
                        <span className="doc-check" aria-hidden="true">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="doc-callout doc-callout--info">
                    <span className="doc-callout-mark" aria-hidden="true">
                      i
                    </span>
                    <div className="doc-callout-body">
                      <p className="doc-callout-title">Rate limits</p>
                      <p>
                        Quote requests are limited to 60 per minute and
                        creating a deposit to 10 per minute. Space out your
                        polling, batch your status calls and back off if you
                        are throttled.
                      </p>
                    </div>
                  </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="doc-section">
                  <header className="doc-section-head">
                    <p className="doc-section-eyebrow">FAQ</p>
                    <h2 className="doc-section-title">
                      Questions before your first order.
                    </h2>
                  </header>

                  <div className="grid gap-3 mt-4">
                    {API_FAQ.map((item) => (
                      <div
                        key={item.question}
                        className="rounded-2xl border border-white/[0.08] bg-[#0b1711] p-5"
                      >
                        <p className="text-white font-semibold text-[15px]">
                          {item.question}
                        </p>
                        <p className="mt-2 text-[13px] leading-7 text-slate-400">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="doc-callout doc-callout--info mt-6">
                    <span className="doc-callout-mark" aria-hidden="true">
                      i
                    </span>
                    <div className="doc-callout-body">
                      <p className="doc-callout-title">Still stuck?</p>
                      <p>
                        Tell us the endpoint, the action and the order ID and we
                        will trace it with you. Never paste your API key into a
                        support ticket —{" "}
                        <Link className="doc-link" href="/contact/">
                          contact support
                        </Link>{" "}
                        instead.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter active="api" />
      </div>

      <SupportButton />

      <PageScripts
        sources={[
          "/scripts/form-ui.js?v=20261009-api",
          "/scripts/app.js?v=20261009-api",
        ]}
      />
    </>
  );
}
