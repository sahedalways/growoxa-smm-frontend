"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { dashboardFetch, fieldError, notify } from "../../../lib/client-api";

/* The customer's account area: display name, password and API keys.
 *
 * The profile and password forms post to the /api/auth/* BFF routes that
 * proxy Laravel's auth API; a successful name save fires `dash:user-updated`
 * so the shell re-pulls /me and the sidebar name updates without a page
 * reload. The API keys tab talks to /api/user/api-keys — the key is created
 * in the backend and the plaintext is shown once, here, and nowhere else. */
const ACCOUNT_TABS = [
  { value: "profile", label: "Profile" },
  { value: "password", label: "Change password" },
  { value: "api", label: "API keys" },
];

export default function AccountPage() {
  const [tab, setTab] = useState("profile");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState(null);

  const [pw, setPw] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });
  const [savingPw, setSavingPw] = useState(false);
  const [pwFields, setPwFields] = useState({});

  const [keys, setKeys] = useState({ loading: true, error: null, items: [] });
  const [keyName, setKeyName] = useState("");
  const [creatingKey, setCreatingKey] = useState(false);
  const [keyError, setKeyError] = useState(null);
  const [revealed, setRevealed] = useState(null);
  const [copied, setCopied] = useState(false);
  const [revoking, setRevoking] = useState(null);

  const load = useCallback(() => {
    let cancelled = false;
    dashboardFetch("/api/auth/me/")
      .then((payload) => {
        if (cancelled || !payload?.data) return;
        setUsername(payload.data.username ?? "");
        setEmail(payload.data.email ?? "");
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const loadKeys = useCallback(() => {
    let cancelled = false;
    setKeys((prev) => ({ ...prev, loading: true, error: null }));

    dashboardFetch("/api/user/api-keys/")
      .then((payload) => {
        if (cancelled) return;
        setKeys({
          loading: false,
          error: null,
          items: Array.isArray(payload?.data) ? payload.data : [],
        });
      })
      .catch((error) => {
        if (cancelled || error?.status === 401) return;
        setKeys({ loading: false, error: error.message, items: [] });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(load, [load]);

  /* The key list is fetched when the tab is opened, rather than on every
   * render — an event handler is the right place for it. */
  const selectTab = (value) => {
    setTab(value);

    if (value === "api") loadKeys();
  };

  const submitName = async (event) => {
    event.preventDefault();
    if (savingName) return;
    setNameError(null);

    const next = username.trim();
    if (next.length < 3) {
      setNameError("Name must be at least 3 characters.");
      return;
    }

    setSavingName(true);
    try {
      const payload = await dashboardFetch("/api/auth/profile/", {
        method: "PUT",
        body: JSON.stringify({ username: next }),
      });
      setUsername(payload?.data?.username ?? next);
      setNameError(null);
      notify("success", "Name updated.");
      window.dispatchEvent(new CustomEvent("dash:user-updated"));
    } catch (error) {
      if (error?.status !== 401) {
        const message = fieldError(error, "username") || error.message;
        setNameError(message);
      }
    } finally {
      setSavingName(false);
    }
  };

  const submitPassword = async (event) => {
    event.preventDefault();
    if (savingPw) return;
    setPwFields({});

    const nextPwErr = {};
    if (!pw.current_password.trim()) nextPwErr.current_password = "Current password is required.";
    if (!pw.password.trim()) nextPwErr.password = "New password is required.";
    if (!pw.password_confirmation.trim()) nextPwErr.password_confirmation = "Confirm your new password.";
    if (Object.keys(nextPwErr).length > 0) {
      setPwFields(nextPwErr);
      return;
    }
    if (pw.password !== pw.password_confirmation) {
      setPwFields({ password_confirmation: "Passwords do not match." });
      return;
    }

    setSavingPw(true);
    try {
      await dashboardFetch("/api/auth/password/", {
        method: "PUT",
        body: JSON.stringify({
          current_password: pw.current_password,
          password: pw.password,
          password_confirmation: pw.password_confirmation,
        }),
      });
      setPw({ current_password: "", password: "", password_confirmation: "" });
      setPwFields({});
      notify("success", "Password changed.");
    } catch (error) {
      if (error?.status !== 401) {
        const details = error?.details || error?.errors || {};
        const currentErr =
          (Array.isArray(details.current_password) && details.current_password[0]) ||
          (Array.isArray(details.currentPassword) && details.currentPassword[0]) ||
          fieldError(error, "current_password") ||
          fieldError(error, "currentPassword");
        const passErr =
          (Array.isArray(details.password) && details.password[0]) ||
          fieldError(error, "password");
        const confirmErr =
          (Array.isArray(details.password_confirmation) && details.password_confirmation[0]) ||
          fieldError(error, "password_confirmation") ||
          fieldError(error, "passwordConfirmation");
        setPwFields({
          current_password: currentErr || undefined,
          password: passErr || undefined,
          password_confirmation: confirmErr || undefined,
        });
      }
    } finally {
      setSavingPw(false);
    }
  };

  const createKey = async (event) => {
    event.preventDefault();
    if (creatingKey) return;

    const name = keyName.trim();
    if (name.length < 2) {
      setKeyError("Give the key a name so you can tell your keys apart.");
      return;
    }

    setKeyError(null);
    setCreatingKey(true);

    try {
      const payload = await dashboardFetch("/api/user/api-keys/", {
        method: "POST",
        body: JSON.stringify({ name }),
      });

      // The plaintext comes back exactly once. It is kept in this component's
      // state until the customer copies it or leaves the tab.
      setRevealed(
        payload?.data?.token
          ? { id: payload.data.id, token: payload.data.token }
          : null,
      );
      setCopied(false);
      setKeyName("");
      notify("success", "API key created.");
      loadKeys();
    } catch (error) {
      if (error?.status !== 401) {
        const message = fieldError(error, "name") || error.message;
        setKeyError(message);
        notify("error", message);
      }
    } finally {
      setCreatingKey(false);
    }
  };

  const copyKey = async () => {
    if (!revealed?.token) return;

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(revealed.token);
      } else {
        // Older browsers, and any page not served over https.
        const field = document.createElement("textarea");
        field.value = revealed.token;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
      }
      setCopied(true);
      notify("success", "API key copied to the clipboard.");
    } catch {
      notify("error", "Copy it by hand — the browser blocked the clipboard.");
    }
  };

  const revokeKey = async (key) => {
    if (revoking !== null) return;

    setRevoking(key.id);
    try {
      await dashboardFetch(`/api/user/api-keys/${encodeURIComponent(key.id)}/`, {
        method: "DELETE",
      });
      notify("success", `“${key.name}” was revoked.`);
      if (revealed && revealed.id === key.id) setRevealed(null);
      loadKeys();
    } catch (error) {
      if (error?.status !== 401) {
        notify("error", error.message || "The key could not be revoked.");
      }
    } finally {
      setRevoking(null);
    }
  };

  return (
    <div className="dash-page dash-account-page">
      <header className="no-hero dash-page-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">Your account</h1>
            <p className="no-hero-sub">
              Your name, your password and the API keys that let your own tools
              order from Growoxa.
            </p>
            <div className="no-hero-divider" />
          </div>
        </div>
      </header>

      <div className="dash-tabs" role="tablist" aria-label="Account sections">
        {ACCOUNT_TABS.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            id={`account-tab-${item.value}`}
            aria-selected={tab === item.value}
            aria-controls={`account-panel-${item.value}`}
            className={`dash-pill${tab === item.value ? " is-active" : ""}`}
            onClick={() => selectTab(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "profile" ? (
        <section
          className="dash-card premium-card"
          role="tabpanel"
          id="account-panel-profile"
          aria-labelledby="account-tab-profile"
        >
          <div className="dash-card-head">
            <h2
              id="account-profile-title"
              className="dash-card-title dash-section-title"
            >
              Profile
            </h2>
          </div>

          <form className="pg-form space-y-5" onSubmit={submitName} noValidate>
            <div className="pg-field">
              <label className="pg-label" htmlFor="account-username">
                Name
              </label>
              <input
                className="pg-control"
                id="account-username"
                name="username"
                type="text"
                autoComplete="username"
                minLength={3}
                maxLength={64}
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setNameError(null);
                }}
                disabled={loading}
                required
                aria-invalid={nameError ? true : undefined}
                aria-describedby={nameError ? "account-username-error" : "account-username-help"}
              />
              <p className="pg-help" id="account-username-help">
                Letters, numbers, dashes and underscores.
              </p>
              {nameError ? (
                <p className="pg-help pg-help-error" id="account-username-error" role="alert">
                  {nameError}
                </p>
              ) : null}
            </div>

            <div className="pg-field">
              <label className="pg-label" htmlFor="account-email">
                Email
              </label>
              <input
                className="pg-control"
                id="account-email"
                name="email"
                type="email"
                value={email}
                readOnly
                disabled
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={savingName || loading}
            >
              {savingName ? "Saving…" : "Save name"}
            </button>
          </form>
        </section>
      ) : null}

      {tab === "password" ? (
        <section
          className="dash-card premium-card"
          role="tabpanel"
          id="account-panel-password"
          aria-labelledby="account-tab-password"
        >
          <div className="dash-card-head">
            <h2 id="account-password-title" className="dash-card-title">
              Change password
            </h2>
          </div>

          <form className="pg-form space-y-5" onSubmit={submitPassword} noValidate>
            <div className="pg-field">
              <label className="pg-label" htmlFor="account-current-password">
                Current password
              </label>
              <input
                className="pg-control"
                id="account-current-password"
                name="current_password"
                type="password"
                autoComplete="current-password"
                value={pw.current_password}
                onChange={(event) => {
                  setPw((prev) => ({ ...prev, current_password: event.target.value }));
                  setPwFields((prev) => ({ ...prev, current_password: undefined }));
                }}
                required
                aria-invalid={pwFields.current_password ? true : undefined}
                aria-describedby={pwFields.current_password ? "account-current-password-error" : undefined}
              />
              {pwFields.current_password ? (
                <p className="pg-help pg-help-error" id="account-current-password-error" role="alert">
                  {pwFields.current_password}
                </p>
              ) : null}
            </div>

            <div className="pg-field">
              <label className="pg-label" htmlFor="account-new-password">
                New password
              </label>
              <input
                className="pg-control"
                id="account-new-password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={pw.password}
                onChange={(event) => {
                  setPw((prev) => ({ ...prev, password: event.target.value }));
                  setPwFields((prev) => ({ ...prev, password: undefined }));
                }}
                required
                aria-invalid={pwFields.password ? true : undefined}
                aria-describedby={pwFields.password ? "account-new-password-error" : "account-new-password-help"}
              />
              <p className="pg-help" id="account-new-password-help">At least 8 characters.</p>
              {pwFields.password ? (
                <p className="pg-help pg-help-error" id="account-new-password-error" role="alert">
                  {pwFields.password}
                </p>
              ) : null}
            </div>

            <div className="pg-field">
              <label className="pg-label" htmlFor="account-confirm-password">
                Confirm new password
              </label>
              <input
                className="pg-control"
                id="account-confirm-password"
                name="password_confirmation"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={pw.password_confirmation}
                onChange={(event) => {
                  setPw((prev) => ({ ...prev, password_confirmation: event.target.value }));
                  setPwFields((prev) => ({ ...prev, password_confirmation: undefined }));
                }}
                required
                aria-invalid={pwFields.password_confirmation ? true : undefined}
                aria-describedby={pwFields.password_confirmation ? "account-confirm-password-error" : undefined}
              />
              {pwFields.password_confirmation ? (
                <p className="pg-help pg-help-error" id="account-confirm-password-error" role="alert">
                  {pwFields.password_confirmation}
                </p>
              ) : null}
            </div>

            <button type="submit" className="btn-primary" disabled={savingPw}>
              {savingPw ? "Saving…" : "Change password"}
            </button>
          </form>
        </section>
      ) : null}

      {tab === "api" ? (
        <section
          className="dash-card premium-card"
          role="tabpanel"
          id="account-panel-api"
          aria-labelledby="account-tab-api"
        >
          <div className="dash-card-head">
            <h2 id="account-api-title" className="dash-card-title">
              API keys
            </h2>
            <Link href="/api/docs/" className="pg-help">
              How to use your key →
            </Link>
          </div>

          <p className="dash-subtitle" style={{ marginTop: "-0.35rem" }}>
            An API key lets your own tools order from Growoxa without anyone
            logging in. Keep it in an environment variable on your server and
            revoke it the moment you think it has leaked.
          </p>

          <form className="pg-form space-y-4" onSubmit={createKey} noValidate style={{ marginTop: "1.25rem" }}>
            <div className="pg-field">
              <label className="pg-label" htmlFor="api-key-name">
                Key name
              </label>
              <input
                className="pg-control"
                id="api-key-name"
                name="name"
                type="text"
                maxLength={60}
                placeholder="My reseller script"
                value={keyName}
                onChange={(event) => {
                  setKeyName(event.target.value);
                  setKeyError(null);
                }}
                required
                aria-invalid={keyError ? true : undefined}
                aria-describedby={keyError ? "api-key-name-error" : undefined}
              />
              {keyError ? (
                <p className="pg-help pg-help-error" id="api-key-name-error" role="alert">
                  {keyError}
                </p>
              ) : null}
            </div>

            <button type="submit" className="btn-primary" disabled={creatingKey}>
              {creatingKey ? "Creating…" : "Generate key"}
            </button>
          </form>

          {revealed ? (
            <div className="api-key-reveal" role="status">
              <p className="api-key-reveal-label">
                Your new API key — copy it now. It is never shown again.
              </p>
              <div className="api-key-reveal-row">
                <code className="api-key-reveal-value">{revealed.token}</code>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={copyKey}
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="pg-help">
                Store it as <code>GROWOXA_API_KEY</code> on your server. Never
                paste it into a support ticket.
              </p>
            </div>
          ) : null}

          <div className="dash-card-head" style={{ marginTop: "1.75rem" }}>
            <h3 className="dash-card-title">Your keys</h3>
          </div>

          {keys.loading ? (
            <p className="dash-empty">Loading keys…</p>
          ) : keys.error ? (
            <p className="pg-status is-visible" data-tone="error" role="alert">
              {keys.error}
            </p>
          ) : keys.items.length === 0 ? (
            <p className="dash-empty">
              No API keys yet. Generate one above to start calling the API.
            </p>
          ) : (
            <ul className="api-key-list">
              {keys.items.map((key) => (
                <li key={key.id} className="api-key-row">
                  <div className="api-key-row-main">
                    <span className="pg-table-strong">{key.name}</span>
                    <code className="api-key-hint">{key.token_hint}</code>
                  </div>
                  <div className="api-key-row-meta">
                    <span className="pg-table-muted">
                      Created {formatDay(key.created_at)}
                    </span>
                    <span className="pg-table-muted">
                      {key.last_used_at
                        ? `Last used ${formatDay(key.last_used_at)}`
                        : "Never used"}
                    </span>
                    <button
                      type="button"
                      className="pg-table-btn"
                      onClick={() => revokeKey(key)}
                      disabled={revoking === key.id}
                    >
                      {revoking === key.id ? "Revoking…" : "Revoke"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  );
}

/** A plain day for a timestamp, so the list stays quiet. */
function formatDay(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
