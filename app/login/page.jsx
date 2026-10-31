import PageScripts from "../../components/PageScripts";
import LoginForm from "../../components/auth/LoginForm";
import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SiteHeader } from "../../components/site/SiteHeader";
import { SiteFooter } from "../../components/site/SiteFooter";
import { SupportButton } from "../../components/site/SupportButton";
import { AUTH_COOKIE } from "../../lib/bff";

export const metadata = {
  title: "Log in | Growoxa",
  description: "Log in to your Growoxa dashboard to place and track orders.",
};

export default async function Page({ searchParams }) {
  /* A sign-in that came back from Google without succeeding lands here
   * with a reason in the query string. It is read on the server so the form
   * can show it without a flash of the wrong content. */
  const params = (await searchParams) || {};
  const googleError = typeof params.error === "string" ? params.error : null;

  /* A deep link survives the sign-in: /login/?next=/dashboard/orders/ sends
   * the customer to the page they asked for once they are through. Only a
   * path on this site is honoured. */
  const next =
    typeof params.next === "string" &&
    params.next.startsWith("/") &&
    !params.next.startsWith("//")
      ? params.next
      : null;

  const store = await cookies();
  if (store.get(AUTH_COOKIE)) {
    redirect("/dashboard/");
  }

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
            className="auth-page section-divider relative isolate overflow-hidden bg-hero-radial"
            aria-labelledby="login-title"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" />
            <div className="hero-orb pointer-events-none absolute -right-36 top-24 h-64 w-64 rounded-full sm:h-[420px] sm:w-[420px]" />
            <div className="site-container relative section-space">
              <div className="auth-layout grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
                <section
                  data-about-reveal
                  className="auth-form-card premium-card relative z-10 rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-5 sm:p-8 lg:p-9"
                  aria-labelledby="login-title"
                >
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
                    WELCOME BACK
                  </p>
                  <h1
                    id="login-title"
                    className="max-w-xl text-3xl font-semibold leading-[1.12] tracking-[-.05em] text-white sm:text-4xl lg:text-[3.3rem]"
                  >
                    Log in to your <span className="text-lime">dashboard</span>
                  </h1>

                  <LoginForm googleError={googleError} next={next} />
                  <p className="mt-6 text-center text-sm text-muted">
                    New to Growoxa?{" "}
                    <Link
                      className="font-semibold text-lime underline decoration-lime/30 underline-offset-4"
                      href="/register/"
                    >
                      Create a free account
                    </Link>
                  </p>
                </section>
                <aside
                  data-about-reveal
                  className="auth-visual relative hidden min-h-[650px] overflow-hidden lg:block"
                  aria-label="A creator in a headset reviewing social-media growth analytics"
                >
                  <Image
                    className="auth-visual-image"
                    src="/assets/pulsegrow-auth-common.png?v=20261015-contact-style"
                    width={928}
                    height={1152}
                    alt="Illustration of a friendly social-media creator wearing a headset, working at a tablet among glowing analytics and engagement icons."
                    fetchPriority="high"
                    decoding="async"
                    quality={90}
                    loading="eager"
                  />
                  <span
                    className="auth-visual-glow auth-visual-glow-top"
                    aria-hidden="true"
                  />
                  <div className="auth-visual-shade" aria-hidden="true" />
                </aside>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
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
          "/scripts/page-forms.js?v=20261022-contact",
        ]}
      />
    </>
  );
}