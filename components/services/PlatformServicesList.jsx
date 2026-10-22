"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  findPlatform,
  platformIcon,
  platformName,
  platformDescription,
  serviceBadge,
} from "../../lib/platforms";

/** Services are read through the same-origin BFF route, never the API host. */
const SERVICES_ENDPOINT = "/api/services";

/** Services shown per page. */
const PER_PAGE = 24;

/** Icon for a service type, falling back to the audience mark. */
function typeIcon(type, name) {
  const haystack = `${type || ""} ${name || ""}`.toLowerCase();

  if (
    haystack.includes("view") ||
    haystack.includes("play") ||
    haystack.includes("watch")
  ) {
    return "views-plays-3d.png";
  }
  if (
    haystack.includes("like") ||
    haystack.includes("reaction") ||
    haystack.includes("comment")
  ) {
    return "engagement-3d.png";
  }
  return "audience-3d.png";
}

export default function PlatformServicesList({ platformSlug }) {
  const [services, setServices] = useState([]);
  const [meta, setMeta] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [status, setStatus] = useState("loading");
  const [pending, setPending] = useState(false);
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");

  /* The directory links to a platform ("instagram"), but an old link may
   * still point at a category slug — the backend resolves both. */
  const isKnownPlatform = Boolean(findPlatform(platformSlug));

  /* Debounce the search box so a keystroke does not hit the API. */
  useEffect(() => {
    const timer = setTimeout(() => setTerm(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(
    (nextPage) => {
      const query = new URLSearchParams({
        page: String(nextPage),
        per_page: String(PER_PAGE),
      });

      if (isKnownPlatform) {
        query.set("platform", platformSlug);
      } else {
        query.set("category", platformSlug);
      }

      if (term) query.set("search", term);

      /* Paging keeps the current rows on screen until the next page lands,
       * so the list never blinks out from under the reader. */
      Promise.resolve().then(() => setPending(true));

      fetch(`${SERVICES_ENDPOINT}?${query.toString()}`, { cache: "no-store" })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          const rows = Array.isArray(data?.data) ? data.data : [];
          setServices(rows);
          setMeta(data?.meta ?? null);
          if (rows.length > 0) setCategoryName(rows[0].category);
          setStatus("ready");
        })
        .catch((error) => {
          console.error("Failed to fetch services:", error);
          setServices([]);
          setMeta(null);
          setStatus("error");
        })
        .finally(() => setPending(false));
    },
    [platformSlug, isKnownPlatform, term],
  );

  useEffect(() => {
    /* Without a platform there is nothing to ask for; the page renders its
     * own "pick a platform" panel instead. */
    if (!platformSlug) return;
    load(1);
  }, [load, platformSlug]);

  const platform = useMemo(() => {
    if (isKnownPlatform) {
      return {
        key: platformSlug,
        name: platformName(platformSlug),
        icon: platformIcon(platformSlug),
        desc: platformDescription(platformSlug),
      };
    }

    /* An unknown slug is a raw category: show its own name, and reuse the
     * platform icon when the category clearly belongs to one. */
    const name = (categoryName || platformSlug || "").trim();
    const key = Object.keys({
      youtube: 1,
      facebook: 1,
      instagram: 1,
      tiktok: 1,
      telegram: 1,
      twitter: 1,
      x: 1,
      linkedin: 1,
      discord: 1,
      spotify: 1,
      twitch: 1,
      soundcloud: 1,
    }).find((candidate) =>
      `${platformSlug} ${name}`.toLowerCase().includes(candidate),
    );

    return {
      key: key || platformSlug,
      name: name || platformSlug,
      icon: key ? platformIcon(key) : null,
      desc: key ? platformDescription(key) : "",
    };
  }, [platformSlug, categoryName, isKnownPlatform]);

  const total = meta?.total ?? 0;
  const lastPage = meta?.last_page ?? 1;
  const currentPage = meta?.current_page ?? 1;

  if (!platformSlug) {
    return (
      <section className="site-container section-space">
        <div className="platform-detail-unavailable">
          <h1 className="section-title">Choose a platform to explore.</h1>
          <p className="section-copy">
            Pick a platform from the directory to see its services.
          </p>
          <Link
            href="/services/"
            className="btn-primary mt-6 min-h-11 px-5 text-xs inline-flex items-center gap-2"
          >
            <span aria-hidden="true">←</span> Back to all platforms
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        className="platform-detail-hero section-divider relative isolate overflow-hidden"
        aria-label="Platform details"
      >
        <div className="site-container relative z-10 py-12 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-[11px] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/services/" className="transition hover:text-white">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-lime" aria-current="page">
                {platform.name}
              </li>
            </ol>
          </nav>
          <div className="platform-detail-intro">
            <div className="platform-detail-identity">
              {platform.icon ? (
                <Image
                  src={platform.icon}
                  className="platform-detail-mark"
                  width={256}
                  height={256}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  quality={90}
                  loading="eager"
                />
              ) : (
                <div
                  className="platform-detail-mark w-24 h-24 rounded-full bg-mint/10 flex items-center justify-center text-mint text-3xl font-bold"
                  aria-hidden="true"
                >
                  {platform.name.charAt(0)}
                </div>
              )}
              <div className="min-w-0">
                <p className="eyebrow-line mb-3">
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
                        x={7.2}
                        y={7.5}
                        width="2.6"
                        height={7}
                        rx="0.9"
                        fill="#47dfa0"
                      />
                      <rect
                        className="hero-badge-bar hero-badge-bar-three"
                        x={11.4}
                        y={5}
                        width="2.6"
                        height={9.5}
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
                  Platform details
                </p>
                <h1 className="platform-detail-title">{platform.name}</h1>
                <p className="platform-detail-description">
                  {platform.desc ||
                    "Browse the services available for this platform."}
                </p>
              </div>
            </div>
            <Link
              href="/services/"
              className="btn-secondary min-h-11 shrink-0 px-4 text-xs inline-flex items-center gap-2"
            >
              <span aria-hidden="true">←</span> All platforms
            </Link>
          </div>
        </div>
      </section>

      <section className="section-divider site-container section-space">
        <div className="platform-services-heading">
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
                    x={7.2}
                    y={7.5}
                    width="2.6"
                    height={7}
                    rx="0.9"
                    fill="#47dfa0"
                  />
                  <rect
                    className="hero-badge-bar hero-badge-bar-three"
                    x={11.4}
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
              Service list
            </p>
            <h2 className="section-title">
              Services for <span className="text-lime">{platform.name}</span>
            </h2>
            <p className="section-copy">
              Browse every service available for this platform.
            </p>
          </div>
          <p
            className="platform-service-count"
            role="status"
            aria-live="polite"
          >
            {total} service{total !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="platform-directory-toolbar mt-8">
          <label className="platform-directory-search">
            <span className="platform-directory-label">Find a service</span>
            <span className="platform-directory-search-field">
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="8.8"
                  cy="8.8"
                  r="5.8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="m13.2 13.2 4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                autoComplete="off"
                placeholder="Search services"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </span>
          </label>
          {search && (
            <button
              className="platform-directory-clear"
              type="button"
              onClick={() => setSearch("")}
            >
              Clear search
            </button>
          )}
        </div>

        {status === "loading" ? (
          <div className="platform-services-grid mt-8" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="platform-service-skeleton" />
            ))}
          </div>
        ) : status === "error" ? (
          <div className="platform-services-empty mt-8">
            <p>
              The service list could not be loaded right now. Please try again
              shortly.
            </p>
          </div>
        ) : services.length === 0 ? (
          <div className="platform-services-empty mt-8">
            <p>
              {term
                ? "No services match your search."
                : "No services are available for this platform yet."}
            </p>
          </div>
        ) : (
          <>
            <div
              className={`platform-services-grid mt-8${pending ? " is-pending" : ""}`}
              role="list"
              aria-busy={pending}
            >
              {services.map((service) => (
                <article
                  key={service.id}
                  className="platform-service-card"
                  role="listitem"
                >
                  <div className="platform-service-card-top">
                    <span className="platform-service-category">
                      {serviceBadge(service)}
                    </span>
                    <Image
                      className="platform-service-type-icon"
                      src={`/assets/subservice-icons/${typeIcon(service.type, service.name)}`}
                      width={56}
                      height={56}
                      alt=""
                      aria-hidden="true"
                      quality={90}
                      loading="lazy"
                    />
                  </div>

                  <h3 className="platform-service-name">{service.name}</h3>

                  <dl className="platform-service-specs">
                    <div>
                      <dt>ID</dt>
                      <dd>{service.id}</dd>
                    </div>
                    <div>
                      <dt>Min</dt>
                      <dd>{service.min}</dd>
                    </div>
                    <div>
                      <dt>Max</dt>
                      <dd>{service.max}</dd>
                    </div>
                  </dl>

                  <div className="platform-service-rate">
                    <div className="platform-service-rate-copy">
                      Rate per 1,000
                      {service.refill ? " · Refill" : ""}
                      {service.cancel ? " · Cancel" : ""}
                    </div>
                    <div className="platform-service-rate-value-wrap">
                      <strong className="platform-service-rate-value">
                        ${Number(service.rate).toFixed(2)}
                      </strong>
                      <span className="platform-service-rate-unit">/1k</span>
                    </div>
                  </div>

                  <a
                    className="platform-service-link"
                    href={`/dashboard/new-order/?service=${service.id}`}
                    aria-label={`Order ${service.name}`}
                  >
                    <span>Order now</span>
                    <span className="platform-service-link-arrow">↗</span>
                  </a>
                </article>
              ))}
            </div>

            {lastPage > 1 && (
              <nav className="platform-pagination" aria-label="Service pages">
                <button
                  type="button"
                  className="platform-pagination-step"
                  onClick={() => load(currentPage - 1)}
                  disabled={currentPage <= 1 || pending}
                >
                  <span aria-hidden="true">←</span> Previous
                </button>

                <span className="platform-pagination-status">
                  Page {currentPage} of {lastPage}
                </span>

                <button
                  type="button"
                  className="platform-pagination-step"
                  onClick={() => load(currentPage + 1)}
                  disabled={currentPage >= lastPage || pending}
                >
                  Next <span aria-hidden="true">→</span>
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </>
  );
}
