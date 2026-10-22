"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/**
 * Where the panel sends the customer back after a Google sign-in.
 *
 * The panel hands over a single-use code; this page redeems it on the site's
 * server, which stores the token in the httpOnly cookie. Nothing sensitive
 * ever passes through the browser's address bar beyond that one code.
 */
export default function GoogleCallbackPage() {
  const [message, setMessage] = useState("Finishing your sign-in…");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const error = params.get("error");

    /* Where the customer was heading before they signed in. Only a path on
     * this site is honoured, so the callback cannot be turned into an open
     * redirect. */
    const to = params.get("to");
    const destination =
      to && to.startsWith("/") && !to.startsWith("//") ? to : "/dashboard/";

    if (error) {
      window.location.replace(`/login/?error=${encodeURIComponent(error)}`);
      return;
    }

    if (!code) {
      window.location.replace("/login/?error=google-missing-code");
      return;
    }

    let cancelled = false;

    fetch("/api/auth/google/exchange/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    })
      .then(async (res) => {
        const payload = await res.json().catch(() => null);

        if (cancelled) return;

        if (!res.ok) {
          const reason = payload?.message || "google-failed";
          window.location.replace(`/login/?error=${encodeURIComponent(reason)}`);
          return;
        }

        window.location.replace(destination);
      })
      .catch(() => {
        if (cancelled) return;
        window.location.replace("/login/?error=google-failed");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="site-container flex min-h-[60vh] items-center justify-center py-16">
      <div className="text-center">
        <p className="pg-status is-visible" data-tone="pending" role="status">
          {message}
        </p>
        <p className="pg-help mt-3">
          If nothing happens,{" "}
          <Link className="doc-link" href="/login/">
            go back to the sign-in page
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
