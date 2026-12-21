"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { findPlatform, serviceBadge, serviceCategoryTitle, serviceDisplayName, servicePlatformMismatch } from "../lib/platforms";
import { detectServiceType } from "./dashboard/NewOrderPlatforms";

const PAGE_SIZE = 100;
const ALL = "all";
const TYPE_OPTIONS = [
  "Followers",
  "Likes",
  "Views",
  "Comments",
  "Shares",
  "Saves",
  "Subscribers",
  "Watch Time",
  "Members",
  "Reactions",
  "Other",
];

function formatRate(rate) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rate);
}

function ServiceDetails({ service, variant, hidden = false }) {
  return (
    <div
      className="catalog-expanded-details"
      id={`catalog-details-${service.id}-${variant}`}
      hidden={hidden}
    >
      <div>
        <p className="catalog-details-heading">About this service</p>
        <p className="catalog-details-copy">{service.description}</p>
      </div>
      <dl className="catalog-details-specs">
        <div>
          <dt>Start time</dt>
          <dd>Not specified</dd>
        </div>
        <div>
          <dt>Order limits</dt>
          <dd>{service.min}–{service.max}</dd>
        </div>
        <div>
          <dt>Average time</dt>
          <dd>Not specified</dd>
        </div>
        <div>
          <dt>Rate</dt>
          <dd>{formatRate(service.rate)} / 1,000</dd>
        </div>
      </dl>
    </div>
  );
}

function ServiceActions({ service, expanded, onToggle, variant }) {
  return (
    <div className="catalog-service-actions">
      <button
        className="catalog-details-toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls={`catalog-details-${service.id}-${variant}`}
        onClick={onToggle}
      >
        {expanded ? "Hide details" : "Details"}
      </button>
      <Link
        className="catalog-platform-link"
        href={`/services/platform/?platform=${encodeURIComponent(service.platformKey)}`}
          aria-label={`Explore ${service.platform} services`}
        >
        Explore <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

export default function ServiceCatalogExplorer({
  initialPlatform = ALL,
  compact = false,
}) {
  const [services, setServices] = useState([]);
  const [platformOptions, setPlatformOptions] = useState([]);
  const [totalServices, setTotalServices] = useState(0);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activePlatform, setActivePlatform] = useState(initialPlatform);
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [activeType, setActiveType] = useState(ALL);
  const [sortOrder, setSortOrder] = useState("featured");
  const [expandedId, setExpandedId] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/service-platforms?limit=50", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        setPlatformOptions((Array.isArray(payload?.data) ? payload.data : []).map((platform) => ({
          key: platform.key,
          name: platform.name,
          icon: findPlatform(platform.key)?.icon,
          count: Number(platform.services_count) || 0,
          categories: platform.categories || [],
        })));
        setTotalServices((payload?.data || []).reduce((sum, platform) => sum + (Number(platform.services_count) || 0), 0));
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const compactCategory = compact ? activeCategory : ALL;

  useEffect(() => {
    let cancelled = false;
    const query = new URLSearchParams({ page: String(page), per_page: String(compact ? 15 : PAGE_SIZE) });
    if (activePlatform !== ALL) query.set("platform", activePlatform);
    const term = search.trim();
    if (term) query.set(/^\d+$/.test(term) ? "id" : "search", term);
    if (compactCategory !== ALL) query.set("category", compactCategory);
    /* eslint-disable react-hooks/set-state-in-effect -- starting a fetch is an intentional state transition */
    setLoading(true);
    setError("");
    /* eslint-enable react-hooks/set-state-in-effect */
    fetch(`/api/services?${query.toString()}`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const platformByCategory = new Map();
        platformOptions.forEach((platform) => platform.categories.forEach((category) => {
          platformByCategory.set(category.slug, platform);
        }));
        const rows = (Array.isArray(payload?.data) ? payload.data : []).map((row) => {
          const platform = platformByCategory.get(row.category_slug) ||
            platformOptions.find((item) => row.category_slug?.startsWith(`${item.key}-`)) ||
            (activePlatform !== ALL ? platformOptions.find((item) => item.key === activePlatform) : null);
          const name = serviceDisplayName(row);
          const platformKey = platform?.key || "other";
          // Rows the provider filed under the wrong platform (e.g. an
          // "Instagram Likes" service inside a YouTube category) are
          // mislabeled data, not real services for this platform — skip them.
          if (platformKey !== "other" && servicePlatformMismatch(name, platformKey)) {
            return null;
          }
          return {
            id: row.id,
            name,
            platformKey,
            platform: platform?.name || "Other",
            icon: platform?.icon || findPlatform(platform?.key)?.icon || "instagram-3d.png",
            categorySlug: row.category_slug,
            categoryTitle: serviceCategoryTitle(row.category),
            category: serviceBadge({ name, category: row.category }),
            type: detectServiceType(`${row.category || ""} ${name}`),
            rate: Number(row.rate) || 0,
            min: Number(row.min) || 0,
            max: Number(row.max) || 0,
            description: name,
          };
        }).filter(Boolean);
        setServices((current) => page === 1 ? rows : [...current, ...rows]);
        const total = Number(payload?.meta?.total);
        if (Number.isFinite(total)) setTotalServices(total);
        setLastPage(Number(payload?.meta?.last_page) || 1);
      })
      .catch((fetchError) => {
        if (!cancelled) setError(fetchError.message || "Could not load services.");
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [page, activePlatform, search, platformOptions, reloadToken, compact, compactCategory]);

  const categoryOptions = useMemo(() => {
    return [...new Set(services.map((service) => service.category))].sort();
  }, [services]);

  const filteredServices = useMemo(() => {
    const results = services.filter((service) => {
      if (!compact && activeCategory !== ALL && service.category !== activeCategory) {
        return false;
      }
      if (compact && activeCategory !== ALL && service.categorySlug !== activeCategory) {
        return false;
      }
      if (activeType !== ALL && service.type !== activeType) return false;
      return true;
    });

    if (sortOrder === "rate-asc") {
      results.sort((a, b) => a.rate - b.rate);
    } else if (sortOrder === "rate-desc") {
      results.sort((a, b) => b.rate - a.rate);
    } else if (sortOrder === "name") {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }

    return results;
  }, [services, activeCategory, activeType, sortOrder, compact]);

  const groups = useMemo(() => {
    if (!compact) return [{ services: filteredServices }];
    const byCategory = new Map();
    for (const service of filteredServices) {
      const key = service.categorySlug || service.categoryTitle;
      if (!byCategory.has(key)) {
        byCategory.set(key, { key, title: service.categoryTitle, services: [] });
      }
      byCategory.get(key).services.push(service);
    }
    return [...byCategory.values()];
  }, [compact, filteredServices]);

  const categoryPlatforms = platformOptions.filter(
    (platform) => activePlatform === ALL || platform.key === activePlatform,
  );
  const selectedCategory = compact
    ? categoryPlatforms.flatMap((platform) => platform.categories)
        .find((category) => category.slug === activeCategory)
    : null;

  const activePlatformName =
    platformOptions.find((platform) => platform.key === activePlatform)?.name ??
    "All platforms";
  const activeTypeName = activeType === ALL ? "" : activeType;

  function updatePlatform(value) {
    if (value === activePlatform) return;
    setActivePlatform(value);
    if (compact) {
      setActiveCategory(ALL);
      setActiveType(ALL);
    }
    setPage(1);
    setServices([]);
    setExpandedId(null);
  }

  function updateCategory(value) {
    setActiveCategory(value);
    if (compact) setServices([]);
    setPage(1);
    setExpandedId(null);
  }

  function updateType(value) {
    setActiveType(value);
    setExpandedId(null);
  }

  function updateSearch(value) {
    if (value === search) return;
    setSearch(value);
    setPage(1);
    setServices([]);
    setExpandedId(null);
  }

  function resetFilters() {
    setSearch("");
    setActivePlatform(ALL);
    setActiveCategory(ALL);
    setActiveType(ALL);
    setSortOrder("featured");
    setPage(1);
    setServices([]);
    setExpandedId(null);
  }

  const hasActiveFilters =
    Boolean(search) ||
    activePlatform !== ALL ||
    activeCategory !== ALL ||
    activeType !== ALL;

  const platformFilter = null;

  return (
    <div className={compact ? "catalog-explorer catalog-explorer-compact" : "catalog-explorer"}>
      {!compact && <div className="catalog-mobile-filters" aria-label="Service filters">
        <label className="catalog-select-label" htmlFor="catalog-category-filter">
          Service type
          <select
            id="catalog-category-filter"
            value={activeCategory}
            onChange={(event) => updateCategory(event.target.value)}
          >
            <option value={ALL}>All service types</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>}

      <div className="catalog-browser-grid">
        {!compact && <aside className="catalog-filter-sidebar" aria-label="Filter catalog">
          <section className="catalog-filter-card">
            <div className="catalog-filter-heading">
              <h2>Platforms</h2>
              <span>{totalServices.toLocaleString("en-US")}</span>
            </div>
            <div className="catalog-filter-list">
              <button
                className={`catalog-filter-option${activePlatform === ALL ? " is-active" : ""}`}
                type="button"
                aria-pressed={activePlatform === ALL}
                onClick={() => updatePlatform(ALL)}
              >
                <span>All platforms</span>
                <span className="catalog-filter-count">
                  {totalServices.toLocaleString("en-US")}
                </span>
              </button>
              {platformOptions.map((platform) => (
                <button
                  className={`catalog-filter-option${activePlatform === platform.key ? " is-active" : ""}`}
                  type="button"
                  key={platform.key}
                  aria-pressed={activePlatform === platform.key}
                  onClick={() => updatePlatform(platform.key)}
                >
                  <span>{platform.name}</span>
                  <span className="catalog-filter-count">
                    {platform.count.toLocaleString("en-US")}
                  </span>
                </button>
              ))}
            </div>
          </section>
          <section className="catalog-filter-card">
            <div className="catalog-filter-heading">
              <h2>Service type</h2>
            </div>
            <div className="catalog-filter-list">
              <button
                className={`catalog-filter-option${activeCategory === ALL ? " is-active" : ""}`}
                type="button"
                aria-pressed={activeCategory === ALL}
                onClick={() => updateCategory(ALL)}
              >
                <span>All service types</span>
              </button>
              {categoryOptions.map((category) => (
                <button
                  className={`catalog-filter-option${activeCategory === category ? " is-active" : ""}`}
                  type="button"
                  key={category}
                  aria-pressed={activeCategory === category}
                  onClick={() => updateCategory(category)}
                >
                  <span>{category}</span>
                </button>
              ))}
            </div>
          </section>
        </aside>}

        <section className="catalog-results" aria-label="Service results">
          {compact ? (
            <div className="catalog-platform-boxes" aria-label="Browse by platform">
              <button
                type="button"
                className={`catalog-platform-box${activePlatform === ALL ? " is-active" : ""}`}
                aria-pressed={activePlatform === ALL}
                onClick={() => updatePlatform(ALL)}
              >
                <span className="catalog-platform-box-mark" aria-hidden="true">
                  <span className="catalog-platform-box-all">All</span>
                </span>
                <span className="catalog-platform-box-name">All platforms</span>
                <span className="catalog-platform-box-count">
                  {totalServices.toLocaleString("en-US")}
                </span>
              </button>
              {platformOptions.map((platform) => (
                <button
                  type="button"
                  key={platform.key}
                  className={`catalog-platform-box${activePlatform === platform.key ? " is-active" : ""}`}
                  aria-pressed={activePlatform === platform.key}
                  onClick={() => updatePlatform(platform.key)}
                >
                  <span className="catalog-platform-box-mark" aria-hidden="true">
                    {platform.icon ? (
                      <Image
                        src={`/assets/platform-icons/${platform.icon}`}
                        width={36}
                        height={36}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <span className="catalog-platform-box-fallback">
                        {platform.name.charAt(0)}
                      </span>
                    )}
                  </span>
                  <span className="catalog-platform-box-name">{platform.name}</span>
                  <span className="catalog-platform-box-count">
                    {platform.count.toLocaleString("en-US")}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
          <div className="catalog-controls">
            <label className="catalog-search-label" htmlFor="catalog-search">
              Search services
              <span className="catalog-search-field">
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
                  id="catalog-search"
                  type="search"
                  value={search}
                  onChange={(event) => updateSearch(event.target.value)}
                  placeholder="Try ‘Instagram followers’ or an ID"
                  autoComplete="off"
                  aria-controls="catalog-service-list"
                />
              </span>
            </label>
            {compact && (
              <label className="catalog-select-label" htmlFor="catalog-category">
                Category
                <select
                  id="catalog-category"
                  value={activeType}
                  onChange={(event) => updateType(event.target.value)}
                >
                  <option value={ALL}>All categories</option>
                  {TYPE_OPTIONS.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {!compact && <label className="catalog-sort-label" htmlFor="catalog-sort">
              Sort by
              <select
                id="catalog-sort"
                value={sortOrder}
                onChange={(event) => {
                  setSortOrder(event.target.value);
                  setPage(1);
                }}
              >
                <option value="featured">Default order</option>
                <option value="rate-asc">Rate: low to high</option>
                <option value="rate-desc">Rate: high to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>}
          </div>

          <div className="catalog-results-summary">
            <div>
              <p id="catalog-result-count" role="status" aria-live="polite">
                Showing {filteredServices.length} of {totalServices} services
              </p>
              <span>
                {activePlatformName}
                {activeTypeName ? ` · ${activeTypeName}` : ""}
                {selectedCategory ? ` · ${serviceCategoryTitle(selectedCategory.name)}` : ""}
                {!compact && activeCategory !== ALL ? ` · ${activeCategory}` : ""}
              </span>
            </div>
            {hasActiveFilters ? (
              <button
                className="catalog-reset-button"
                type="button"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            ) : null}
          </div>

          {error && services.length === 0 ? (
            <div className="catalog-empty-state" role="alert">
              <span className="catalog-empty-icon" aria-hidden="true">
                !
              </span>
              <h3>Could not load the catalog</h3>
              <p>{error}. Check your connection and try again.</p>
              <button
                className="btn-secondary mt-5 min-h-11 px-5 text-xs"
                type="button"
                onClick={() => setReloadToken((token) => token + 1)}
              >
                Try again
              </button>
            </div>
          ) : loading && services.length === 0 ? (
            <div role="status" aria-busy="true">
              <p className="sr-only">Loading services…</p>
              <CatalogSkeleton />
            </div>
          ) : filteredServices.length ? (
            <div id="catalog-service-list">
              {groups.map((group) => (
                <div key={group.key || ALL}>
                  {group.title && (
                    <h2 className="catalog-category-heading">{group.title}</h2>
                  )}
                  <CatalogRows
                    services={group.services}
                    expandedId={expandedId}
                    setExpandedId={setExpandedId}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="catalog-empty-state" role="status">
              <span className="catalog-empty-icon" aria-hidden="true">
                ⌕
              </span>
              <h3>No matching services</h3>
              <p>Try another keyword or clear your filters to browse services.</p>
              {hasActiveFilters ? (
                <button
                  className="btn-secondary mt-5 min-h-11 px-5 text-xs"
                  type="button"
                  onClick={resetFilters}
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          )}

          {error && services.length > 0 ? (
            <p className="catalog-load-more-error" role="alert">
              Could not load more services ({error}).
            </p>
          ) : null}

          {page < lastPage ? (
            <div className="catalog-load-more-wrap">
              <button
                className="catalog-load-more"
                type="button"
                disabled={loading}
                onClick={() => setPage((current) => current + 1)}
              >
                {loading ? (
                  <>
                    <span className="form-spinner" aria-hidden="true" />
                    Loading…
                  </>
                ) : (
                  <>
                    Show more services
                    <span aria-hidden="true">↓</span>
                  </>
                )}
              </button>
              <p>
                Showing {services.length} of {totalServices}
              </p>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function CatalogRows({ services, expandedId, setExpandedId }) {
  return (
    <>
    <div className="catalog-table-shell">
      <table className="catalog-service-table">
        <caption className="sr-only">
          Social media service catalog with rates and service details
        </caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Service</th>
            <th scope="col">Rate</th>
            <th scope="col">Min / max</th>
            <th scope="col">Avg. time</th>
            <th scope="col"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => {
            const expanded = expandedId === service.id;
            return (
              <FragmentRow
                key={`table-${service.id}`}
                service={service}
                expanded={expanded}
                onToggle={() =>
                  setExpandedId(expanded ? null : service.id)
                }
              />
            );
          })}
        </tbody>
      </table>
    </div>

    <div className="catalog-mobile-cards">
      {services.map((service) => {
        const expanded = expandedId === service.id;
        return (
          <article
            className="catalog-mobile-card"
            key={`mobile-${service.id}`}
            data-catalog-service={service.id}
          >
            <div className="catalog-mobile-card-top">
              <span className="catalog-service-id">{service.id}</span>
              <span className="catalog-category-tag">
                {service.category}
              </span>
            </div>
            <div className="catalog-service-identity">
              <Image
                src={`/assets/platform-icons/${service.icon}`}
                width={38}
                height={38}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
              <div>
                <span className="catalog-platform-name">
                  {service.platform}
                </span>
                <h3>{service.name}</h3>
              </div>
            </div>
            <div className="catalog-mobile-facts">
              <div>
                <span>Rate / 1,000</span>
                <strong>{formatRate(service.rate)}</strong>
              </div>
              <div>
                <span>Min / max</span>
                <strong>{service.min.toLocaleString()}–{service.max.toLocaleString()}</strong>
              </div>
            </div>
            <ServiceActions
              service={service}
              expanded={expanded}
              onToggle={() =>
                setExpandedId(expanded ? null : service.id)
              }
              variant="mobile"
            />
            <ServiceDetails
              service={service}
              variant="mobile"
              hidden={!expanded}
            />
          </article>
        );
      })}
    </div>
    </>
  );
}

function CatalogSkeletonRow() {
  return (
    <tr aria-hidden="true">
      <td>
        <span className="catalog-skel catalog-skel-id" />
      </td>
      <td>
        <div className="catalog-service-identity">
          <span className="catalog-skel catalog-skel-icon" />
          <div className="catalog-skel-stack">
            <span className="catalog-skel" style={{ width: "38%" }} />
            <span className="catalog-skel catalog-skel-strong" style={{ width: "88%" }} />
            <span className="catalog-skel" style={{ width: "52%" }} />
          </div>
        </div>
      </td>
      <td>
        <span className="catalog-skel catalog-skel-strong" style={{ width: "62px" }} />
      </td>
      <td>
        <span className="catalog-skel" style={{ width: "86px" }} />
      </td>
      <td>
        <span className="catalog-skel" style={{ width: "50px" }} />
      </td>
      <td>
        <div className="catalog-service-actions">
          <span className="catalog-skel catalog-skel-chip" />
          <span className="catalog-skel catalog-skel-chip" />
        </div>
      </td>
    </tr>
  );
}

function CatalogSkeletonCard() {
  return (
    <article className="catalog-mobile-card" aria-hidden="true">
      <div className="catalog-mobile-card-top">
        <span className="catalog-skel catalog-skel-id" />
        <span className="catalog-skel" style={{ width: "84px", height: "14px" }} />
      </div>
      <div className="catalog-service-identity">
        <span className="catalog-skel catalog-skel-icon" />
        <div className="catalog-skel-stack">
          <span className="catalog-skel" style={{ width: "42%" }} />
          <span className="catalog-skel catalog-skel-strong" style={{ width: "90%" }} />
        </div>
      </div>
      <div className="catalog-mobile-facts">
        <div>
          <span className="catalog-skel" style={{ width: "68%" }} />
          <span className="catalog-skel catalog-skel-strong" style={{ width: "46%" }} />
        </div>
        <div>
          <span className="catalog-skel" style={{ width: "58%" }} />
          <span className="catalog-skel catalog-skel-strong" style={{ width: "64%" }} />
        </div>
      </div>
      <span className="catalog-skel catalog-skel-btn" />
    </article>
  );
}

function CatalogSkeleton() {
  return (
    <div>
      <div className="catalog-table-shell">
        <table className="catalog-service-table">
          <caption className="sr-only">Loading services</caption>
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Service</th>
              <th scope="col">Rate</th>
              <th scope="col">Min / max</th>
              <th scope="col">Avg. time</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 8 }, (_, index) => (
              <CatalogSkeletonRow key={index} />
            ))}
          </tbody>
        </table>
      </div>
      <div className="catalog-mobile-cards">
        {Array.from({ length: 4 }, (_, index) => (
          <CatalogSkeletonCard key={index} />
        ))}
      </div>
    </div>
  );
}

function FragmentRow({ service, expanded, onToggle }) {
  return (
    <>
      <tr className="catalog-service-row" data-catalog-service={service.id}>
        <td>
          <span className="catalog-service-id">{service.id}</span>
        </td>
        <td>
          <div className="catalog-service-identity">
            <Image
              src={`/assets/platform-icons/${service.icon}`}
              width={38}
              height={38}
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <div>
              <span className="catalog-platform-name">{service.platform}</span>
              <strong>{service.name}</strong>
              <span className="catalog-category-tag">{service.category}</span>
            </div>
          </div>
        </td>
        <td>
          <strong className="catalog-table-rate">{formatRate(service.rate)}</strong>
          <span className="catalog-table-muted">per 1,000</span>
        </td>
        <td>
          <span className="catalog-table-muted">{service.min.toLocaleString()}–{service.max.toLocaleString()}</span>
        </td>
        <td>
          <span className="catalog-table-muted">Not set</span>
        </td>
        <td>
          <ServiceActions
            service={service}
            expanded={expanded}
            onToggle={onToggle}
            variant="desktop"
          />
        </td>
      </tr>
      <tr className="catalog-details-row" hidden={!expanded}>
        <td colSpan={6}>
          <ServiceDetails
            service={service}
            variant="desktop"
            hidden={!expanded}
          />
        </td>
      </tr>
    </>
  );
}
