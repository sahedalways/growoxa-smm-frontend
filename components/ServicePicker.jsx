"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  isNamedService,
  platformDescription,
  platformName,
  serviceLabel,
} from "../lib/platforms";

/* ── Platform marks ────────────────────────────────────────────────────────
 *
 * The tab buttons keep their own brand marks: the badge shape and colour are
 * part of the page's look, the list of platforms behind them is not. */

const MARKS = {
  youtube: {
    mark: "YT",
    bg: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M8 5.5v13l11-6.5z" fill="#fff" />
      </svg>
    ),
  },
  facebook: {
    mark: "f",
    bg: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          fill="#fff"
          d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7v1.9h-3v3.2h3V21z"
        />
      </svg>
    ),
  },
  instagram: {
    mark: "IG",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect
          x="3.5"
          y="3.5"
          width={17}
          height={17}
          rx={5}
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
        />
        <circle
          cx={12}
          cy={12}
          r={4}
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
        />
        <circle cx={17.4} cy={6.8} r={1.1} fill="#fff" />
      </svg>
    ),
  },
  tiktok: {
    mark: "TT",
    bg: "#000",
    border: "rgba(255,255,255,.2)",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          d="M14.5 3v11.1a4 4 0 1 1-3.2-3.9M14.5 3c.4 3.1 2.1 4.8 5 5.3"
          fill="none"
          stroke="#FE2C55"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-1.1 0)"
        />
        <path
          d="M14.5 3v11.1a4 4 0 1 1-3.2-3.9M14.5 3c.4 3.1 2.1 4.8 5 5.3"
          fill="none"
          stroke="#25F4EE"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(1.1 0)"
        />
        <path
          d="M14.5 3v11.1a4 4 0 1 1-3.2-3.9M14.5 3c.4 3.1 2.1 4.8 5 5.3"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  telegram: {
    mark: "TG",
    bg: "#229ED9",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          fill="#fff"
          d="M21 4 3.5 10.8c-.9.4-.8 1 .1 1.3l4.4 1.4 1.7 5.1c.2.6.1.8.7.8.4 0 .7-.2 1-.5l2.1-2 4.1 3c.7.5 1.2.2 1.4-.6L22 5.2c.2-1-.4-1.5-1-1.2ZM9 13l8.8-5.5c.4-.2.6-.1.3.2l-7.2 6.7-.3 3.1z"
        />
      </svg>
    ),
  },
  x: {
    mark: "X",
    bg: "#000",
    border: "rgba(255,255,255,.2)",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          fill="#fff"
          d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
        />
      </svg>
    ),
  },
  linkedin: {
    mark: "in",
    bg: "#0A66C2",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          fill="#fff"
          d="M5.5 9.2h3v9.3h-3zM7 5.4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM11 9.2h2.9v1.3c.5-.9 1.4-1.6 2.8-1.6 2.8 0 3.3 1.8 3.3 4.1v5.5h-3v-4.9c0-1.2 0-2.5-1.6-2.5s-1.8 1.2-1.8 2.4v5h-3z"
        />
      </svg>
    ),
  },
  discord: {
    mark: "DS",
    bg: "#5865F2",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          d="M7.2 6.1a17 17 0 0 1 9.6 0l2.6 10.1a13 13 0 0 1-4 2.1l-.9-1.4a9 9 0 0 0 1.6-.7 13 13 0 0 1-8.2 0 9 9 0 0 0 1.6.7l-.9 1.4a13 13 0 0 1-4-2.1z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx={9} cy={12.2} r={1.1} fill="#fff" />
        <circle cx={15} cy={12.2} r={1.1} fill="#fff" />
      </svg>
    ),
  },
  spotify: {
    mark: "♪",
    bg: "#1DB954",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          d="M6.5 9.5c3.8-1.1 7.9-.7 11 1M7.3 12.5c3-.8 6.5-.5 9.1.9M8 15.3c2.3-.5 4.6-.2 6.8.9"
          fill="none"
          stroke="#000"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  twitch: {
    mark: "TW",
    bg: "#9146FF",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          d="M5 4h16v11l-4.3 4.1h-3.8L10 22v-2.9H6z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M11 8v5m4-5v5"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  soundcloud: {
    mark: "SC",
    bg: "#FF5500",
    icon: (
      <svg viewBox="0 0 24 24">
        <path
          d="M4 14.5v3m3-5.5v5.5m3-9v9m3-12v12m3-8v8h3a3 3 0 0 0 0-6 3.6 3.6 0 0 0-6.6-1.7"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
};

/** Showcase artwork per platform. */
const SHOWCASE = {
  youtube: "/assets/youtube-platform-showcase.png",
  facebook: "/assets/facebook-platform-showcase.png",
  instagram:
    "/assets/Gemini_Generated_Image_dogsjndogsjndogs-removebg-preview.png",
  tiktok: "/assets/Gemini_Generated_Image_lsz714lsz714lsz7-Photoroom.png",
  telegram:
    "/assets/Gemini_Generated_Image_by4syqby4syqby4s-Photoroom.png",
  x: "/assets/x-platform-showcase.png",
  linkedin: "/assets/linkedin-platform-showcase.png",
  discord: "/assets/discord-platform-showcase.png",
  spotify: "/assets/spotify-platform-showcase.png",
  twitch: "/assets/twitch-platform-showcase.png",
  soundcloud: "/assets/soundcloud-platform-showcase.png",
};

const DEFAULT_SHOWCASE = "/assets/pulsegrow-platform-showcase.png";

/** How many platforms the picker offers. */
const PLATFORM_LIMIT = 10;

/** Services listed in the panel. */
const SPOTLIGHT_SERVICES = 3;

/** How many services to pull before picking the ones on show. */
const SPOTLIGHT_POOL = 24;

function formatRate(rate) {
  const value = Number(rate);
  if (!Number.isFinite(value)) return "—";
  return `$${value.toFixed(2)}`;
}

export default function ServicePicker() {
  const [platforms, setPlatforms] = useState([]);
  const [active, setActive] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [platformsError, setPlatformsError] = useState(null);
  const [panelLoading, setPanelLoading] = useState(false);
  const [servicesError, setServicesError] = useState(null);

  const loadPlatforms = useCallback(() => {
    setLoading(true);
    setPlatformsError(null);
    let cancelled = false;

    fetch(`/api/service-platforms?limit=${PLATFORM_LIMIT}`, {
      cache: "no-store",
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        const rows = Array.isArray(json?.data) ? json.data : [];
        setPlatforms(rows);
        setActive(rows[0]?.key ?? null);
      })
      .catch((error) => {
        console.error("Failed to fetch platforms:", error);
        if (!cancelled) setPlatformsError(error.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [PLATFORM_LIMIT]);

  /* The platform list comes straight from the catalogue. */
  useEffect(() => {
    return loadPlatforms();
  }, [loadPlatforms]);

  /* The panel lists a few real services of the platform on show. */
  useEffect(() => {
    if (!active) {
      setServices([]);
      setServicesError(null);
      setPanelLoading(false);
      return undefined;
    }

    setPanelLoading(true);
    setServicesError(null);

    let cancelled = false;

    const query = new URLSearchParams({
      platform: active,
      per_page: String(SPOTLIGHT_POOL),
      page: "1",
      // The newest rows describe what the platform offers today; the
      // alphabetical head of the catalogue is mostly filler.
      sort: "newest",
    });

    fetch(`/api/services?${query.toString()}`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;

        const rows = Array.isArray(json?.data) ? json.data : [];

        /* Three services of three different kinds reads better than three
         * near-identical rows, so the first of each kind wins. */
        const picked = [];
        const seen = new Set();

        for (const service of rows) {
          if (!isNamedService(service)) continue;
          const label = serviceLabel(service.name);
          if (seen.has(label)) continue;
          seen.add(label);
          picked.push(service);
          if (picked.length === SPOTLIGHT_SERVICES) break;
        }

        setServices(picked);
      })
      .catch((error) => {
        console.error("Failed to fetch services:", error);
        if (!cancelled) setServicesError(error.message);
        if (!cancelled) setServices([]);
      })
      .finally(() => {
        if (!cancelled) setPanelLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [active]);

  const onKeyDown = useCallback(
    (event, index) => {
      if (!platforms.length) return;

      let next = null;
      if (event.key === "ArrowRight") next = (index + 1) % platforms.length;
      else if (event.key === "ArrowLeft")
        next = (index - 1 + platforms.length) % platforms.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = platforms.length - 1;
      if (next === null) return;

      event.preventDefault();
      const target = platforms[next];
      setActive(target.key);
      document
        .getElementById(`service-tab-${target.key}`)
        ?.focus();
    },
    [platforms],
  );

  const spotlight = useMemo(() => {
    if (!active) return null;

    const key = active;
    const mark = MARKS[key] ?? { mark: (platformName(key) || "?").charAt(0) };

    return {
      key,
      mark: mark.mark,
      icon: mark.icon,
      name: platformName(key),
      copy: platformDescription(key),
      image: SHOWCASE[key] ?? DEFAULT_SHOWCASE,
      count: platforms.find((p) => p.key === key)?.services_count ?? 0,
    };
  }, [active, platforms]);

  return (
    <div
      className="service-picker premium-card mt-9 rounded-2xl border border-white/[0.08] bg-[#0b1711]/90 p-4 sm:p-5"
      data-service-picker
    >
      <div className="mb-3 text-center">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-mint">
            Choose a platform
          </p>
          <p className="mt-1 text-[11px] text-muted">
            Pick a network to see what is live in the catalogue right now.
          </p>
        </div>
      </div>

      {platformsError && (
        <div
          className="mt-3 mb-4 rounded-xl border border-red/50 bg-red/[0.08] p-3 text-sm text-red"
          role="alert"
        >
          Couldn&apos;t load platforms: {platformsError}.{" "}
          <button
            type="button"
            onClick={loadPlatforms}
            className="ml-2 underline underline-offset-4 font-semibold text-lime hover:text-mint"
          >
            Try again
          </button>
        </div>
      )}

      <div
        className="service-picker-tabs"
        role="tablist"
        aria-label="Choose a platform"
        aria-orientation="horizontal"
      >
        {platformsError || loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="service-picker-tab is-loading" />
            ))
          : platforms.length === 0
            ? <span className="service-picker-tab text-xs text-muted">
                No platforms available
              </span>
            : platforms.map((platform) => {
              const key = platform.key;
              const mark = MARKS[key];
              const selected = key === active;

              return (
                <button
                  key={key}
                  id={`service-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="service-picker-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`service-picker-tab${selected ? " is-active" : ""}`}
                  data-service-tab={key}
                  onClick={() => setActive(key)}
                  onKeyDown={(event) =>
                    onKeyDown(
                      event,
                      platforms.findIndex((p) => p.key === key),
                    )
                  }
                >
                  {mark ? (
                    <span
                      className="service-picker-mark brand"
                      style={{
                        "--brand-bg": mark.bg ?? "transparent",
                        "--brand-bd": mark.border ?? "transparent",
                      }}
                      aria-hidden="true"
                    >
                      {mark.icon}
                    </span>
                  ) : (
                    <span className="service-picker-mark" aria-hidden="true">
                      {(platformName(key) || "?").charAt(0)}
                    </span>
                  )}
                  <span className="service-picker-tab-name">
                    {platformName(key)}
                  </span>
                </button>
              );
            })}
      </div>

      <div
        id="service-picker-panel"
        className="service-picker-panel mt-4"
        role="tabpanel"
        aria-labelledby={active ? `service-tab-${active}` : undefined}
        tabIndex={0}
      >
        <div className="service-panel-header">
          <div className="service-panel-copy-block">
            <p className="service-panel-kicker">
              <span className="service-panel-kicker-dot" />
              Platform spotlight{" "}
              <span className="service-panel-kicker-separator">/</span>{" "}
              <span id="service-picker-category">
                {spotlight ? `${spotlight.count} services live` : "—"}
              </span>
            </p>

            <div className="service-panel-title-row">
              <span
                id="service-picker-icon"
                className="service-panel-icon"
                aria-hidden="true"
              >
                {spotlight?.mark ?? "—"}
              </span>
              <div className="min-w-0">
                <h3
                  id="service-picker-title"
                  className="text-2xl font-semibold tracking-tight text-white"
                >
                  {platformsError
                    ? "Platforms unavailable"
                    : spotlight
                      ? `${spotlight.name} services`
                      : loading
                        ? "Loading services"
                        : "No platforms available"}
                </h3>
                <p
                  id="service-picker-copy"
                  className="mt-2 max-w-md text-[13.5px] leading-6 text-muted"
                >
                  {spotlight?.copy ?? ""}
                </p>
              </div>
            </div>

            <ul className="service-panel-prices" id="service-picker-prices">
              {servicesError ? (
                <li className="service-panel-price">
                  <p className="text-sm text-muted">
                    Couldn&apos;t load services: {servicesError}
                  </p>
                </li>
              ) : panelLoading
                ? Array.from({ length: SPOTLIGHT_SERVICES }).map((_, i) => (
                    <li key={i} className="service-panel-price is-loading" />
                  ))
                : services.length === 0
                  ? <li className="service-panel-price">
                      <p className="text-sm text-muted">No services available</p>
                    </li>
                  : services.map((service) => (
                      <li key={service.id} className="service-panel-price">
                        <span className="service-panel-price-label">
                          {serviceLabel(service.name)}
                        </span>
                        <span className="service-panel-price-value">
                          {formatRate(service.rate)}
                          <span className="service-panel-price-unit">/1k</span>
                        </span>
                      </li>
                    ))}
            </ul>

            <Link
              id="service-picker-link"
              href={
                active
                  ? `/services/platform/?platform=${encodeURIComponent(active)}`
                  : "/services/"
              }
              className="btn-primary mt-4 min-h-10 rounded-lg px-4 text-xs inline-flex items-center gap-2"
            >
              <span id="service-picker-link-label">
                {spotlight ? `View ${spotlight.name} services` : "View services"}
              </span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="service-panel-graphic" aria-hidden="true">
            <Image
              id="service-picker-image"
              src={spotlight?.image ?? DEFAULT_SHOWCASE}
              width={577}
              height={433}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ filter: "drop-shadow(0 0 0 transparent)" }}
              quality={90}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
