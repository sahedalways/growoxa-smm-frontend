"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  platformIcon,
  platformName,
  platformDescription,
} from "../../lib/platforms";

/** How many platform cards the directory shows. */
const PLATFORM_LIMIT = 10;

export default function ServicesCatalog() {
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchPlatforms() {
      try {
        const res = await fetch(
          `/api/service-platforms?limit=${PLATFORM_LIMIT}`,
          { cache: "no-store" },
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const data = Array.isArray(json?.data) ? json.data : [];

        if (!cancelled) {
          setPlatforms(data);
          setFailed(false);
        }
      } catch (error) {
        console.error("Failed to fetch service platforms:", error);
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchPlatforms();

    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return platforms;

    return platforms.filter((platform) => {
      const name = platformName(platform.key).toLowerCase();
      return (
        name.includes(term) || (platform.key || "").toLowerCase().includes(term)
      );
    });
  }, [platforms, search]);

  return (
    <>
      <div className="platform-directory-toolbar mt-8">
        <label className="platform-directory-search">
          <span className="platform-directory-label">Find a platform</span>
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
              id="platform-search"
              type="search"
              autoComplete="off"
              placeholder="Search platforms"
              aria-controls="platform-grid"
              aria-describedby="platform-directory-help"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </span>
        </label>
        <button
          id="clear-platform-search"
          className="platform-directory-clear"
          type="button"
          hidden={!search}
          onClick={() => setSearch("")}
        >
          Clear search
        </button>
      </div>

      <p
        id="platform-directory-help"
        className="mt-3 text-[11px] leading-5 text-muted"
      >
        Search by platform name to narrow the directory.
      </p>
      <p
        id="platform-result-count"
        className="mt-2 text-[11px] leading-5 text-muted"
        role="status"
        aria-live="polite"
      >
        {loading
          ? ""
          : search
            ? `${filtered.length} of ${platforms.length} platforms`
            : `${platforms.length} platforms`}
      </p>

      <div
        id="platform-grid"
        className="platform-directory-grid mt-5"
        role="list"
        aria-label="Available service platforms"
      >
        {loading ? (
          <div className="col-span-full text-center text-slate-400 py-10">
            Loading platforms...
          </div>
        ) : filtered.length === 0 ? null : (
          filtered.map((platform) => {
            const key = platform.key;
            const name = platformName(key);
            const icon = platformIcon(key);
            const count = platform.services_count ?? 0;

            return (
              <article
                key={key}
                className="platform-directory-card"
                data-platform-card
                data-platform-name={key}
                role="listitem"
              >
                <div className="platform-directory-heading">
                  <span className="platform-directory-mark" aria-hidden="true">
                    {icon ? (
                      <Image
                        src={icon}
                        width={256}
                        height={256}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        quality={90}
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-mint/10 flex items-center justify-center text-mint text-xl font-bold">
                        {name.charAt(0)}
                      </div>
                    )}
                  </span>
                  <h3 className="platform-directory-name">{name}</h3>
                  <span className="platform-directory-count">
                    {count} service{count !== 1 ? "s" : ""}
                  </span>
                </div>
                <p className="platform-directory-description">
                  {platformDescription(key)}
                </p>
                <Link
                  href={`/services/platform/?platform=${encodeURIComponent(key)}`}
                  className="platform-directory-button"
                  aria-label={`View ${name} services`}
                >
                  <span>View services</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </article>
            );
          })
        )}
      </div>
      <div
        id="platform-empty-state"
        className="platform-directory-empty mt-5"
        hidden={loading || filtered.length > 0}
      >
        <p>
          {failed
            ? "The service catalogue is unavailable right now. Please try again shortly."
            : "No matching platforms. Try a different search."}
        </p>
      </div>
    </>
  );
}
