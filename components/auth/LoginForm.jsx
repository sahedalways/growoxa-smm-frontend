"use client";

/* Real login form for the Growoxa dashboard. Talks only to the same-origin
 * BFF (/api/auth/login) — the Laravel token lands in an httpOnly cookie and
 * never touches page JS. Uses a distinct form id so the marketing demo script
 * (page-forms.js) doesn't bind to it. */

import { useEffect, useState } from "react";
import Link from "next/link";
import { dashboardFetch, fieldError } from "../../lib/client-api";
import GoogleButton from "./GoogleButton";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeNext() {
  if (typeof window === "undefined") return "/dashboard/";
  const next = new URLSearchParams(window.location.search).get("next");
  // Only honour same-site paths to avoid open redirects.
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return "/dashboard/";
}

/* The panel sends the customer back here with a reason when a Google sign-in
 * could not be finished. The wording is ours, so the customer is never shown
 * a raw error code. */
const GOOGLE_ERRORS = {
  "google-not-configured":
    "Sign in with Google is not set up on this site yet. Please use your email and password.",
  "google-state":
    "That sign-in attempt expired. Please try again.",
  "google-failed": "Google could not sign you in. Please try again.",
  "google-email":
    "Your Google account did not share an email address, so we could not create an account.",
  "google-disabled": "That account is disabled. Please contact support.",
  "google-missing-code": "That sign-in attempt expired. Please try again.",
};

export default function LoginForm({ googleError = null, next = null }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(() =>
    googleError
      ? { tone: "error", text: GOOGLE_ERRORS[googleError] || GOOGLE_ERRORS["google-failed"] }
      : null,
  );
  const [busy, setBusy] = useState(false);

  function setError(field, message) {
    setErrors((prev) => ({ ...prev, [field]: message }));
  }

  /* The reason has been read and shown; it must not survive a page reload,
   * or the customer sees the same error again after a refresh. */
  useEffect(() => {
    if (!googleError) return;

    const clean = window.location.pathname + window.location.hash;
    window.history.replaceState({}, "", clean);
  }, [googleError]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    const nextErrors = {};
    if (!email.trim()) nextErrors.email = "Enter your email address.";
    else if (!EMAIL_RE.test(email.trim()) && !email.trim().includes("@"))
      nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      return;
    }

    setBusy(true);
    setStatus({ tone: "pending", text: "Signing you in…" });
    try {
      await dashboardFetch("/api/auth/login/", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password, remember }),
      });
      setStatus({
        tone: "success",
        text: "Welcome back! Opening your dashboard…",
      });
      window.location.assign(safeNext());
    } catch (error) {
      setBusy(false);
      const emailError = fieldError(error, "email");
      const passwordError = fieldError(error, "password");
      if (emailError) setError("email", emailError);
      if (passwordError) setError("password", passwordError);
      const message =
        error.status === 422 || error.status === 401
          ? error.message || "Email or password is incorrect."
          : error.message ||
            "We couldn't log you in just now. Please try again.";
      setStatus({ tone: "error", text: message });
    }
  }

  return (
    <>
      <GoogleButton from={next || "/login/"} className="mt-7 w-full" />

      <div className="auth-divider">
        <span>or</span>
      </div>

      <form
        id="auth-login-form"
        className="pg-form space-y-5"
        method="post"
        noValidate
        onSubmit={handleSubmit}
      >
      <div className="pg-field">
        <label className="pg-label" htmlFor="login-email">
          Email address
        </label>
        <input
          className="pg-control"
          id="login-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (errors.email) setError("email", null);
          }}
          aria-describedby="login-email-help login-email-error"
          aria-invalid={Boolean(errors.email)}
        />

        <p className="pg-error" id="login-email-error" hidden={!errors.email}>
          {errors.email}
        </p>
      </div>

      <div className="pg-field">
        <label className="pg-label" htmlFor="login-password">
          Password
        </label>
        <div className="pg-password-wrap">
          <input
            className="pg-control pg-password-control"
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setError("password", null);
            }}
            aria-describedby="login-password-error"
            aria-invalid={Boolean(errors.password)}
          />
          <button
            className="pg-password-toggle"
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-controls="login-password"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              hidden={showPassword}
            >
              <path
                d="M2.2 10s2.8-4.6 7.8-4.6 7.8 4.6 7.8 4.6-2.8 4.6-7.8 4.6S2.2 10 2.2 10Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx={10}
                cy={10}
                r="2.1"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              hidden={!showPassword}
            >
              <path
                d="m3 3 14 14M8.6 5.7c.5-.2 1-.3 1.4-.3 5 0 7.8 4.6 7.8 4.6a13 13 0 0 1-2.2 2.7M5.6 5.7C3.4 7 2.2 10 2.2 10s2.8 4.6 7.8 4.6c.8 0 1.6-.2 2.2-.4M8.2 8.2a2.5 2.5 0 0 0 3.6 3.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <p
          className="pg-error"
          id="login-password-error"
          hidden={!errors.password}
        >
          {errors.password}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="pg-checkbox-label" htmlFor="login-remember">
          <input
            className="pg-checkbox"
            id="login-remember"
            name="remember"
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <span>Remember me</span>
        </label>
        <Link
          className="text-xs font-semibold text-mint underline decoration-mint/30 underline-offset-4 transition hover:text-lime"
          href="/forgot-password/"
        >
          Forgot password?
        </Link>
      </div>

      <p
        id="login-status"
        className="pg-status"
        role="status"
        aria-live="polite"
        hidden={!status}
        data-tone={status?.tone}
      >
        {status?.text}
      </p>

      <button
        className="btn-primary pg-submit w-full min-h-[52px]"
        type="submit"
        disabled={busy}
        aria-busy={busy}
      >
        <span data-submit-label hidden={busy}>
          Log in <span aria-hidden="true">↗</span>
        </span>
        <span data-submit-progress hidden={!busy}>
          <span className="form-spinner" aria-hidden="true" /> Signing in…
        </span>
      </button>
      </form>
    </>
  );
}
