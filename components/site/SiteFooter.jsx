"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSite } from "./SiteContext";
import { BrandLogoLink } from "./BrandLogo";
import { platformName } from "../../lib/platforms";

/**
 * The footer every public page and auth page shares.
 *
 * `active` marks the link of the page you are on, the way the navigation
 * does. Everything else — brand name, logo, support address, footer text and
 * credit — comes from the backend settings, so an admin's branding change
 * reaches the marketing pages, the auth pages and the dashboard at once.
 */
export function SiteFooter({ active = null }) {
  const [platforms, setPlatforms] = useState([]);
  const [pages, setPages] = useState([]);
  const {
    brandName,
    footerText,
    footerCredit,
    footerCreditUrl,
    supportEmail,
    supportPhone,
    telegramUrl,
    whatsappUrl,
    companyName,
    companyAddress,
  } = useSite();

  const explore = [
    { href: "/about/", label: "About", key: "about" },
    { href: "/how-it-works/", label: "How it works", key: "how-it-works" },
    { href: "/services/", label: "Services", key: "services" },
    { href: "/services/catalog/", label: "Service catalog", key: "catalog" },
    { href: "/api/", label: "API", key: "api" },
    { href: "/blog/", label: "Blog", key: "blog" },
  ];

  const support = [
    { href: "/terms-of-service/", label: "Terms of service", key: "terms" },
    { href: "/privacy-policy/", label: "Privacy policy", key: "privacy" },
    { href: "/refund-policy/", label: "Refund policy", key: "refund" },
  ];

  /* The pages written in Admin → Pages, so a new one is reachable from
   * every page on the site. */
  useEffect(() => {
    let cancelled = false;

    fetch("/api/pages/", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled) return;
        const rows = Array.isArray(json?.data) ? json.data : [];
        setPages(
          rows
            .map((row) => ({
              slug: row.attributes?.slug ?? "",
              title: row.attributes?.title ?? "",
            }))
            .filter((row) => row.slug)
            .slice(0, 6),
        );
      })
      .catch(() => {
        /* The pages list is a nicety: the footer still works without it. */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /* The services column lists the platforms the catalogue actually carries, so
   * a new one shows up here as soon as the admin adds it. */
  useEffect(() => {
    let cancelled = false;

    fetch("/api/service-platforms?limit=8", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (cancelled) return;
        const rows = Array.isArray(json?.data) ? json.data : [];
        setPlatforms(rows.slice(0, 6));
      })
      .catch(() => {
        /* The catalogue is unreachable: the column simply stays short. */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <footer
      id="footer"
      className="section-divider footer-section relative isolate overflow-hidden border-t border-white/[0.07] bg-[#060e0a]"
    >
      <div className="footer-wordmark" aria-hidden="true">
        {brandName.toUpperCase()}
      </div>
      <div className="site-container relative z-10 py-12 sm:py-14">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_.65fr_.7fr_.75fr_.85fr]">
          <div>
            <BrandLogoLink
              variant="footer"
              className="inline-flex items-center gap-2.5"
            />
            <p className="mt-4 max-w-xs text-xs leading-6 text-muted">
              Trusted by creators, brands and agencies across Bangladesh. Top up
              with bKash, Nagad or crypto, and your order starts the moment the
              payment lands — no waiting, no minimums you did not plan for.
            </p>
          </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Explore</h3>
              <ul className="mt-4 space-y-3 text-xs text-muted">
                {explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition${active === item.key ? " text-lime" : ""}`}
                      aria-current={active === item.key ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

                {/* The pages written in Admin → Pages. */}
                {pages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/${page.slug}/`}
                      className="transition hover:text-white"
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">
                Help &amp; support
              </h3>
              <ul className="mt-4 space-y-3 text-xs text-muted">
                <li>
                  <Link
                    href="/contact/"
                    className={`transition${active === "contact" ? " text-lime" : ""}`}
                    aria-current={active === "contact" ? "page" : undefined}
                  >
                    Contact support
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${supportEmail}`} className="transition">
                    Email support
                  </a>
                </li>
                {support.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition${active === item.key ? " text-lime" : ""}`}
                      aria-current={active === item.key ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* The platforms the catalogue carries, straight from the API, so
              a service added in the panel shows up here on its own. */}
            <div>
              <h3 className="text-xs font-semibold text-white">Our services</h3>
              <ul className="mt-4 space-y-3 text-xs text-muted">
                <li>
                  <Link
                    href="/services/catalog/"
                    className={`transition${active === "catalog" ? " text-lime" : ""}`}
                    aria-current={active === "catalog" ? "page" : undefined}
                  >
                    All services
                  </Link>
                </li>
                {platforms.map((platform) => (
                  <li key={platform.key}>
                    <Link
                      href={`/services/platform/?platform=${encodeURIComponent(platform.key)}`}
                      className="transition hover:text-white"
                    >
                      {platformName(platform.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact details come from Admin → Settings, so the footer
              always matches the channels the business actually answers on. */}
            <div>
              <h3 className="text-xs font-semibold text-white">Contact info</h3>
              <ul className="mt-4 space-y-3 text-xs text-muted">
                {supportPhone && (
                  <li className="flex items-start gap-2">
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint/70"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M5.2 2.2h2l.8 2.2-1.3 1a8 8 0 0 0 3.9 3.9l1-1.3 2.2.8v2a1.3 1.3 0 0 1-1.4 1.3A11.7 11.7 0 0 1 2.2 3.6 1.3 1.3 0 0 1 3.5 2.2Z"
                        fill="currentColor"
                      />
                    </svg>
                    <a
                      className="transition hover:text-white"
                      href={`tel:${supportPhone}`}
                    >
                      {supportPhone}
                    </a>
                  </li>
                )}
                <li className="flex items-start gap-2">
                  <svg
                    viewBox="0 0 16 16"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint/70"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {/* An envelope, not a handset: this row is the email
                        address, and the row above it is the phone number. */}
                    <path d="M2.67 3.33h10.66c.74 0 1.34.6 1.34 1.34v6.66c0 .74-.6 1.34-1.34 1.34H2.67c-.74 0-1.34-.6-1.34-1.34V4.67c0-.74.6-1.34 1.34-1.34Zm-.67 2.1L8 8.67l6-4.24V4.67L8 7.87 2 4.67v.76Z" />
                  </svg>
                  <a
                    className="transition hover:text-white"
                    href={`mailto:${supportEmail}`}
                  >
                    {supportEmail}
                  </a>
                </li>
                {companyAddress && (
                  <li className="flex items-start gap-2">
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint/70"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M8 1.6A4.4 4.4 0 0 0 3.6 6c0 3.2 3.7 7.7 4 8a.6.6 0 0 0 .8 0c.3-.3 4-4.8 4-8A4.4 4.4 0 0 0 8 1.6Zm0 6.1a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="min-w-0">{companyAddress}</span>
                  </li>
                )}
              </ul>
            </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.07] pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="m-0">{footerText}</p>
            <p className="m-0">
              <a
                href={footerCreditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white transition hover:text-mint"
              >
                {footerCredit}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
