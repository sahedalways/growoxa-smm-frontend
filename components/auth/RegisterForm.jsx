"use client";

/* Real registration form. Creates the account through the same-origin BFF
 * (/api/auth/register) — Laravel issues a bearer token that the BFF stores in
 * an httpOnly cookie, so the browser never sees it. Distinct form id keeps the
 * marketing demo script (page-forms.js) from binding to it. */

import { useState } from "react";
import Link from "next/link";
import { dashboardFetch, fieldError } from "../../lib/client-api";
import GoogleButton from "./GoogleButton";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STRENGTH_LABELS = ["not entered", "weak", "fair", "good", "strong"];

function strengthScore(value) {
  const groups = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((pattern) =>
    pattern.test(value),
  ).length;
  let score = 0;
  if (value.length >= 8) score = 1;
  if (value.length >= 12) score = 2;
  if (value.length >= 8 && groups >= 2) score = 3;
  if (value.length >= 12 && groups >= 3) score = 4;
  return score;
}

/* The panel sends the customer back here with a reason when a Google sign-in
 * could not be finished. The wording is ours, so the customer is never shown
 * a raw error code. */
const GOOGLE_ERRORS = {
  "google-not-configured":
    "Sign in with Google is not set up on this site yet. Please use the form below.",
  "google-state": "That sign-in attempt expired. Please try again.",
  "google-failed": "Google could not sign you in. Please try again.",
  "google-email":
    "Your Google account did not share an email address, so we could not create an account.",
  "google-disabled": "That account is disabled. Please contact support.",
  "google-missing-code": "That sign-in attempt expired. Please try again.",
};

function safeNext() {
  if (typeof window === "undefined") return "/dashboard/";
  const next = new URLSearchParams(window.location.search).get("next");
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return "/dashboard/";
}

export default function RegisterForm({ googleError = null, next = null }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(() =>
    googleError
      ? { tone: "error", text: GOOGLE_ERRORS[googleError] || GOOGLE_ERRORS["google-failed"] }
      : null,
  );
  const [busy, setBusy] = useState(false);

  const score = strengthScore(password);
  const strengthLabel =
    password.length > 0 && password.length < 8
      ? "too short"
      : STRENGTH_LABELS[score];

  function setError(field, message) {
    setErrors((prev) => ({ ...prev, [field]: message }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    const nextErrors = {};
    if (!username.trim()) nextErrors.username = "Choose a username.";
    else if (username.trim().length < 3)
      nextErrors.username = "Username must be at least 3 characters.";
    if (!email.trim()) nextErrors.email = "Enter your email address.";
    else if (!EMAIL_RE.test(email.trim()))
      nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Choose a password.";
    else if (password.length < 8)
      nextErrors.password = "Password must be at least 8 characters.";
    if (confirmation !== password)
      nextErrors.confirm_password = "Passwords do not match.";
    if (!accepted) nextErrors.terms = "Please accept the Terms of Service.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      return;
    }

    setBusy(true);
    setStatus({ tone: "pending", text: "Creating your account…" });
    try {
      await dashboardFetch("/api/auth/register/", {
        method: "POST",
        body: JSON.stringify({
          username: username.trim(),
          email: email.trim(),
          password,
          password_confirmation: confirmation,
        }),
      });
      setStatus({ tone: "success", text: "Account created! Opening your dashboard…" });
      window.location.assign(safeNext());
    } catch (error) {
      setBusy(false);
      const message =
        error.message || "We could not create your account just now. Please try again.";
      const mapped = {};
      for (const field of ["username", "email", "password", "password_confirmation"]) {
        const value = fieldError(error, field);
        if (value) mapped[field === "password_confirmation" ? "confirm_password" : field] = value;
      }
      if (Object.keys(mapped).length > 0 && error.status === 422) {
        setErrors((prev) => ({ ...prev, ...mapped }));
      }
      setStatus({ tone: "error", text: message });
    }
  }

  return (
    <>
      <GoogleButton
        label="Sign up with Google"
        from={next || "/register/"}
        className="mt-7 w-full"
      />

      <div className="auth-divider">
        <span>or</span>
      </div>

      <form
        id="auth-register-form"
      className="pg-form mt-7 space-y-4"
      method="post"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="pg-field">
        <label className="pg-label" htmlFor="register-username">
          Username
        </label>
        <input
          className="pg-control"
          id="register-username"
          name="username"
          type="text"
          autoComplete="username"
          required
          value={username}
          onChange={(event) => {
            setUsername(event.target.value);
            if (errors.username) setError("username", null);
          }}
          aria-describedby="register-username-help register-username-error"
          aria-invalid={Boolean(errors.username)}
        />
        <p className="pg-help" id="register-username-help">
          This is how you'll appear in your dashboard. At least 3 characters.
        </p>
        <p className="pg-error" id="register-username-error" hidden={!errors.username}>
          {errors.username}
        </p>
      </div>

      <div className="pg-field">
        <label className="pg-label" htmlFor="register-email">
          Email address
        </label>
        <input
          className="pg-control"
          id="register-email"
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
          aria-describedby="register-email-error"
          aria-invalid={Boolean(errors.email)}
        />
        <p className="pg-error" id="register-email-error" hidden={!errors.email}>
          {errors.email}
        </p>
      </div>

      <div className="pg-field">
        <label className="pg-label" htmlFor="register-password">
          Password
        </label>
        <div className="pg-password-wrap">
          <input
            className="pg-control pg-password-control"
            id="register-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setError("password", null);
            }}
            aria-describedby="register-password-help register-password-error"
            aria-invalid={Boolean(errors.password)}
          />
          <button
            className="pg-password-toggle"
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-controls="register-password"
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
              <circle cx={10} cy={10} r="2.1" stroke="currentColor" strokeWidth="1.5" />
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
        <p className="pg-help" id="register-password-help">
          Use 8+ characters. A mix of letters, numbers, or symbols makes it
          stronger.
        </p>
        <div
          className="pg-strength-meter mt-2"
          id="register-strength"
          role="meter"
          aria-label="Password strength"
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={score}
          data-strength={score}
        >
          <span />
          <span />
          <span />
          <span />
        </div>
        <p id="register-strength-text" className="pg-strength-text">
          Password strength: {strengthLabel}
        </p>
        <p className="pg-error" id="register-password-error" hidden={!errors.password}>
          {errors.password}
        </p>
      </div>

      <div className="pg-field">
        <label className="pg-label" htmlFor="register-confirm-password">
          Confirm password
        </label>
        <div className="pg-password-wrap">
          <input
            className="pg-control pg-password-control"
            id="register-confirm-password"
            name="confirm_password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={confirmation}
            onChange={(event) => {
              setConfirmation(event.target.value);
              if (errors.confirm_password) setError("confirm_password", null);
            }}
            aria-describedby="register-confirm-password-error"
            aria-invalid={Boolean(errors.confirm_password)}
          />
          <button
            className="pg-password-toggle"
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-controls="register-confirm-password"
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
              <circle cx={10} cy={10} r="2.1" stroke="currentColor" strokeWidth="1.5" />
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
          id="register-confirm-password-error"
          hidden={!errors.confirm_password}
        >
          {errors.confirm_password}
        </p>
      </div>

      <div className="pg-field">
        <label className="pg-checkbox-label pg-terms-label" htmlFor="register-terms">
          <input
            className="pg-checkbox"
            id="register-terms"
            name="accepted_terms"
            type="checkbox"
            checked={accepted}
            onChange={(event) => {
              setAccepted(event.target.checked);
              if (errors.terms) setError("terms", null);
            }}
            aria-describedby="register-terms-error"
            aria-invalid={Boolean(errors.terms)}
          />
          <span>
            I agree to the <Link href="/terms-of-service/">Terms of Service</Link>{" "}
            and <Link href="/privacy-policy/">Privacy Policy</Link>.
          </span>
        </label>
        <p className="pg-error" id="register-terms-error" hidden={!errors.terms}>
          {errors.terms}
        </p>
      </div>

      <p
        id="register-status"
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
          Create free account <span aria-hidden="true">↗</span>
        </span>
        <span data-submit-progress hidden={!busy}>
          <span className="form-spinner" aria-hidden="true" /> Creating…
        </span>
      </button>
      </form>
    </>
  );
}
