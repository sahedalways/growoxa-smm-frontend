"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PAGE_SIZE = 12;
const ALL = "all";

function normalize(value) {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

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
        <p className="catalog-details-heading">About this example</p>
        <p className="catalog-details-copy">{service.description}</p>
      </div>
      <dl className="catalog-details-specs">
        <div>
          <dt>Start time</dt>
          <dd>Not specified</dd>
        </div>
        <div>
          <dt>Order limits</dt>
          <dd>Not specified</dd>
        </div>
        <div>
          <dt>Average time</dt>
          <dd>Not specified</dd>
        </div>
        <div>
          <dt>Rate</dt>
          <dd>{formatRate(service.rate)} / 1,000 (example)</dd>
        </div>
      </dl>
      <p className="catalog-details-note">
        This is illustrative catalog data, not a live provider listing. No order
        can be placed from this page.
      </p>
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
        aria-label={`Explore example ${service.platform} services`}
      >
        Explore <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

export default function ServiceCatalogExplorer({
  services,
  initialPlatform = ALL,
}) {
  const knownPlatforms = useMemo(
    () => new Set(services.map((service) => service.platformKey)),
    [services],
  );
  const [search, setSearch] = useState("");
  const [activePlatform, setActivePlatform] = useState(
    knownPlatforms.has(initialPlatform) ? initialPlatform : ALL,
  );
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [sortOrder, setSortOrder] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expandedId, setExpandedId] = useState(null);

  const platformOptions = useMemo(() => {
    const options = new Map();
    services.forEach((service) => {
      const current = options.get(service.platformKey);
      if (current) current.count += 1;
      else {
        options.set(service.platformKey, {
          key: service.platformKey,
          name: service.platform,
          icon: service.icon,
          count: 1,
        });
      }
    });
    return [...options.values()];
  }, [services]);

  const categoryOptions = useMemo(() => {
    const categoryOrder = ["Audience", "Engagement", "Views & plays"];
    return categoryOrder.filter((category) =>
      services.some((service) => service.category === category),
    );
  }, [services]);

  const filteredServices = useMemo(() => {
    const query = normalize(search);
    const results = services.filter((service) => {
      const matchesPlatform =
        activePlatform === ALL || service.platformKey === activePlatform;
      const matchesCategory =
        activeCategory === ALL || service.category === activeCategory;
      const searchable = normalize(
        `${service.id} ${service.platform} ${service.name} ${service.category} ${service.description}`,
      );
      return (
        matchesPlatform &&
        matchesCategory &&
        (!query || searchable.includes(query))
      );
    });

    if (sortOrder === "rate-asc") {
      results.sort((a, b) => a.rate - b.rate);
    } else if (sortOrder === "rate-desc") {
      results.sort((a, b) => b.rate - a.rate);
    } else if (sortOrder === "name") {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }

    return results;
  }, [services, search, activePlatform, activeCategory, sortOrder]);

  const visibleServices = filteredServices.slice(0, visibleCount);
  const activePlatformName =
    platformOptions.find((platform) => platform.key === activePlatform)?.name ??
    "All platforms";

  function updatePlatform(value) {
    setActivePlatform(value);
    setVisibleCount(PAGE_SIZE);
    setExpandedId(null);
  }

  function updateCategory(value) {
    setActiveCategory(value);
    setVisibleCount(PAGE_SIZE);
    setExpandedId(null);
  }

  function updateSearch(value) {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
    setExpandedId(null);
  }

  function resetFilters() {
    setSearch("");
    setActivePlatform(ALL);
    setActiveCategory(ALL);
    setSortOrder("featured");
    setVisibleCount(PAGE_SIZE);
    setExpandedId(null);
  }

  const hasActiveFilters =
    Boolean(search) || activePlatform !== ALL || activeCategory !== ALL;

  return (
    <div className="catalog-explorer">
      <div className="catalog-mobile-filters" aria-label="Service filters">
        <label className="catalog-select-label" htmlFor="catalog-platform-filter">
          Platform
          <select
            id="catalog-platform-filter"
            value={activePlatform}
            onChange={(event) => updatePlatform(event.target.value)}
          >
            <option value={ALL}>All platforms</option>
            {platformOptions.map((platform) => (
              <option key={platform.key} value={platform.key}>
                {platform.name}
              </option>
            ))}
          </select>
        </label>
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
      </div>

      <div className="catalog-browser-grid">
        <aside className="catalog-filter-sidebar" aria-label="Filter catalog">
          <section className="catalog-filter-card">
            <div className="catalog-filter-heading">
              <h2>Platforms</h2>
              <span>{services.length}</span>
            </div>
            <div className="catalog-filter-list">
              <button
                className={`catalog-filter-option${activePlatform === ALL ? " is-active" : ""}`}
                type="button"
                aria-pressed={activePlatform === ALL}
                onClick={() => updatePlatform(ALL)}
              >
                <span>All platforms</span>
                <span className="catalog-filter-count">{services.length}</span>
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
                  <span className="catalog-filter-count">{platform.count}</span>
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
              {categoryOptions.map((category) => {
                const count = services.filter(
                  (service) => service.category === category,
                ).length;
                return (
                  <button
                    className={`catalog-filter-option${activeCategory === category ? " is-active" : ""}`}
                    type="button"
                    key={category}
                    aria-pressed={activeCategory === category}
                    onClick={() => updateCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="catalog-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </section>
          <div className="catalog-sidebar-note">
            <span className="catalog-note-mark" aria-hidden="true">
              i
            </span>
            <p>Example listings only. Rates and service limits are not live.</p>
          </div>
        </aside>

        <section className="catalog-results" aria-label="Service results">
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
            <label className="catalog-sort-label" htmlFor="catalog-sort">
              Sort by
              <select
                id="catalog-sort"
                value={sortOrder}
                onChange={(event) => {
                  setSortOrder(event.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="featured">Default order</option>
                <option value="rate-asc">Rate: low to high</option>
                <option value="rate-desc">Rate: high to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>

          <div className="catalog-results-summary">
            <div>
              <p id="catalog-result-count" role="status" aria-live="polite">
                Showing {visibleServices.length} of {filteredServices.length}{" "}
                {filteredServices.length === 1
                  ? "example service"
                  : "example services"}
              </p>
              <span>
                {activePlatformName}
                {activeCategory !== ALL ? ` · ${activeCategory}` : ""}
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

          {filteredServices.length ? (
            <div id="catalog-service-list">
              <div className="catalog-table-shell">
                <table className="catalog-service-table">
                  <caption className="sr-only">
                    Example service catalog with sample rates and service details
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">ID</th>
                      <th scope="col">Service</th>
                      <th scope="col">Example rate</th>
                      <th scope="col">Min / max</th>
                      <th scope="col">Avg. time</th>
                      <th scope="col"><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleServices.map((service) => {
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
                {visibleServices.map((service) => {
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
                          <span>Example rate / 1,000</span>
                          <strong>{formatRate(service.rate)}</strong>
                        </div>
                        <div>
                          <span>Min / max</span>
                          <strong>Not set</strong>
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
            </div>
          ) : (
            <div className="catalog-empty-state" role="status">
              <span className="catalog-empty-icon" aria-hidden="true">
                ⌕
              </span>
              <h3>No matching services</h3>
              <p>Try another keyword or clear your filters to browse examples.</p>
              <button
                className="btn-secondary mt-5 min-h-11 px-5 text-xs"
                type="button"
                onClick={resetFilters}
              >
                Clear filters
              </button>
            </div>
          )}

          {filteredServices.length > visibleServices.length ? (
            <div className="catalog-load-more-wrap">
              <button
                className="catalog-load-more"
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Show more services
                <span aria-hidden="true">↓</span>
              </button>
              <p>
                Showing {visibleServices.length} of {filteredServices.length}
              </p>
            </div>
          ) : null}
        </section>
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
          <span className="catalog-table-muted">per 1,000 · example</span>
        </td>
        <td>
          <span className="catalog-table-muted">Not set</span>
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
