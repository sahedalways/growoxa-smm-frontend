"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { dashboardFetch, fieldError, formatMoney, notify } from "../../../lib/client-api";
import { serviceCategoryTitle, serviceDisplayName } from "../../../lib/platforms";
import { SearchIcon } from "../../../components/dashboard/icons";
import Modal from "../../../components/dashboard/Modal";

const PAGE_SIZE = 50;

function formatNumberSpaced(value) {
  if (value === null || value === undefined || value === "") return "—";
  const num = Number(value);
  if (!Number.isFinite(num)) return "—";
  return num.toLocaleString("en-US");
}

function formatRate(rate) {
  if (rate === null || rate === undefined || rate === "") return "—";
  const value = Number(rate);
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "$0.00";
  return `$${value.toFixed(2)}`;
}

function getPaginationItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", totalPages];
  }
  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
}

export default function DashboardServicesPage() {
  /* ── Platform filter state ──────────────────────────────────────────── */
  const [activePlatform, setActivePlatform] = useState("all");
  const [activeCategory, setActiveCategory] = useState("");
  const [categoryPlatforms, setCategoryPlatforms] = useState([]);
  const [categoriesError, setCategoriesError] = useState(false);

  /* ── Search & pagination state ──────────────────────────────────────── */
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [services, setServices] = useState([]);
  const [totalServices, setTotalServices] = useState(0);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState(null);

  /* ── Order action state ─────────────────────────────────────────────── */
  const [orderServiceId, setOrderServiceId] = useState(null);
  const [selectedOrderService, setSelectedOrderService] = useState(null);
  const [orderLink, setOrderLink] = useState("");
  const [orderQty, setOrderQty] = useState("");
  const [orderFormErrors, setOrderFormErrors] = useState({});
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [viewService, setViewService] = useState(null);

  const fetchSeqRef = useRef(0);
  useEffect(() => {
    let cancelled = false;
    dashboardFetch("/api/service-platforms/?limit=50")
      .then(({ data }) => {
        if (!cancelled) setCategoryPlatforms(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setCategoriesError(true);
      });
    return () => { cancelled = true; };
  }, []);

  /* ── Load services ──────────────────────────────────────────────────── */

  const loadServices = useCallback(() => {
    let cancelled = false;
    const seq = ++fetchSeqRef.current;
    setServicesLoading(true);
    setServicesError(null);

    const params = new URLSearchParams({
      limit: String(PAGE_SIZE),
      per_page: String(PAGE_SIZE),
      page: String(page),
    });
    if (activePlatform && activePlatform !== "all") {
      params.set("platform", activePlatform);
    }
    if (activeCategory) params.set("category", activeCategory);
    const term = search.trim();
    if (term) params.set(/^\d+$/.test(term) ? "id" : "search", term);

    dashboardFetch(`/api/services/?${params.toString()}`)
      .then((payload) => {
        if (cancelled || seq !== fetchSeqRef.current) return;
        const rows = (Array.isArray(payload?.data) ? payload.data : []).map((row) => ({
          ...row,
          name: serviceDisplayName(row),
        }));
        setServices(rows);
        const metaTotal = payload?.meta?.total;
        if (Number.isFinite(Number(metaTotal))) {
          setTotalServices(Number(metaTotal));
        } else {
          setTotalServices(rows.length);
        }
      })
      .catch((error) => {
        if (cancelled || seq !== fetchSeqRef.current) return;
        if (error?.status !== 401) {
          setServicesError(error.message);
        }
      })
      .finally(() => {
        if (!cancelled && seq === fetchSeqRef.current) {
          setServicesLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activePlatform, activeCategory, search, page]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    return loadServices();
  }, [loadServices]);

  /* ── Handlers ───────────────────────────────────────────────────────── */

  const handleSelectPlatform = (platformKey) => {
    const nextKey =
      activePlatform === platformKey && platformKey !== "all" ? "all" : platformKey;
    setActivePlatform(nextKey);
    setActiveCategory("");
    setPage(1);
    setSearch("");
  };

  const handleSelectService = (service) => {
    setOrderServiceId(service.id);
    setSelectedOrderService(service);
    setOrderLink("");
    setOrderQty("");
    setOrderFormErrors({});
    setOrderResult(null);
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    if (orderSubmitting) return;

    const errors = {};
    const linkTrimmed = orderLink.trim();
    const qtyInt = Number.parseInt(orderQty, 10);

    if (!orderServiceId) {
      errors.service = "Please select a service first.";
    }
    if (!linkTrimmed) {
      errors.link = "Please enter a public target link.";
    } else if (!/^https?:\/\/\S+$/i.test(linkTrimmed)) {
      errors.link = "Enter a valid link starting with https:// or http://.";
    }
    if (!Number.isInteger(qtyInt) || qtyInt < 1) {
      errors.quantity = "Enter a valid quantity.";
    }

    if (Object.keys(errors).length > 0) {
      setOrderFormErrors(errors);
      return;
    }

    setOrderSubmitting(true);
    setOrderFormErrors({});

    try {
      const payload = await dashboardFetch("/api/orders/", {
        method: "POST",
        body: JSON.stringify({
          service_id: orderServiceId,
          link: linkTrimmed,
          quantity: qtyInt,
        }),
      });
      setOrderResult(payload?.data ?? null);
      loadServices();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("dash:user-updated"));
      }
    } catch (error) {
      if (error?.status !== 401) {
        const linkErr = fieldError(error, "link");
        const qtyErr = fieldError(error, "quantity");
        const msg = linkErr || qtyErr || error.message;
        setOrderFormErrors({
          ...(linkErr ? { link: linkErr } : {}),
          ...(qtyErr ? { quantity: qtyErr } : {}),
          ...(!linkErr && !qtyErr ? { submit: msg } : {}),
        });
        notify("error", msg);
      }
    } finally {
      setOrderSubmitting(false);
    }
  };

  const resetOrder = () => {
    setOrderResult(null);
    setOrderServiceId(null);
    setSelectedOrderService(null);
    setOrderLink("");
    setOrderQty("");
    setOrderFormErrors({});
  };

  /* ── Pagination ─────────────────────────────────────────────────────── */

  const totalPages = Math.max(1, Math.ceil(totalServices / PAGE_SIZE));
  const clampedPage = Math.min(Math.max(page, 1), totalPages);
  const firstServiceOnPage = (clampedPage - 1) * PAGE_SIZE + 1;
  const lastServiceOnPage = Math.min(clampedPage * PAGE_SIZE, totalServices);
  const paginationItems = getPaginationItems(clampedPage, totalPages);

  const groups = new Map();
  for (const service of services) {
    const title = serviceCategoryTitle(service.category);
    const key = service.category_slug || title;
    if (!groups.has(key)) groups.set(key, { title, services: [] });
    groups.get(key).services.push(service);
  }

  /* ── Render ─────────────────────────────────────────────────────────── */

  return (
    <div className="dash-page no-page">
      <h1 className="sr-only">Services</h1>

      {/* ── Hero header ────────────────────────────────────────────────── */}
      <header className="no-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">Services</h1>
            <p className="no-hero-sub">
              Browse every platform and place your next order.
            </p>
            <div className="no-hero-divider" />
          </div>
        </div>
      </header>

      {/* ── Filter & search toolbar ────────────────────────────────────── */}
      <section className="no-panel premium-card" aria-label="Service filters">
        <header className="no-panel-head">
          <div className="no-panel-head-left">
            <span className="no-panel-head-icon" aria-hidden="true">
              <SearchIcon className="h-[18px] w-[18px]" />
            </span>
            <h2 className="no-panel-title">Filter services</h2>
          </div>
          <span className="no-panel-kicker">
            {totalServices.toLocaleString("en-US")} services available
          </span>
        </header>

        <div className="no-form-body">
          {/* Platform filter bar */}
          <div className="no-platforms-card" style={{ padding: "0.75rem 1.25rem" }}>
            <div className="no-platforms-grid" role="group" aria-label="Platforms">
              {[
                { key: "all", name: "All platforms", icon: null },
                { key: "youtube", name: "YouTube", icon: "/assets/platform-icons/youtube-3d.png" },
                { key: "facebook", name: "Facebook", icon: "/assets/platform-icons/facebook-3d.png" },
                { key: "instagram", name: "Instagram", icon: "/assets/platform-icons/instagram-3d.png" },
                { key: "tiktok", name: "TikTok", icon: "/assets/platform-icons/tiktok-3d.png" },
                { key: "telegram", name: "Telegram", icon: "/assets/platform-icons/telegram-3d.png" },
                { key: "x", name: "X (Twitter)", icon: "/assets/platform-icons/x-3d.png" },
                { key: "linkedin", name: "LinkedIn", icon: "/assets/platform-icons/linkedin-3d.png" },
                { key: "discord", name: "Discord", icon: "/assets/platform-icons/discord-3d.png" },
                { key: "spotify", name: "Spotify", icon: "/assets/platform-icons/spotify-3d.png" },
                { key: "twitch", name: "Twitch", icon: "/assets/platform-icons/twitch-3d.png" },
                { key: "soundcloud", name: "SoundCloud", icon: "/assets/platform-icons/soundcloud-3d.png" },
              ].map((platform) => {
                const isSelected = activePlatform === platform.key;
                return (
                  <button
                    key={platform.key}
                    type="button"
                    className={`no-platform-btn${isSelected ? " is-active" : ""}`}
                    aria-pressed={isSelected}
                    data-platform-filter={platform.key}
                    onClick={() => handleSelectPlatform(platform.key)}
                  >
                    {platform.icon ? (
                      <Image
                        src={platform.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="h-5 w-5 shrink-0"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="h-5 w-5 flex items-center justify-center rounded bg-mint/10 text-mint text-xs font-bold">
                        {platform.name.charAt(0)}
                      </span>
                    )}
                    <span className="no-platform-name">{platform.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pg-field mt-4">
            <label className="pg-label" htmlFor="dashboard-service-category">Category</label>
            <select
              id="dashboard-service-category"
              className="pg-control"
              value={activeCategory}
              disabled={categoryPlatforms.length === 0}
              onChange={(event) => {
                setActiveCategory(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All categories</option>
              {categoryPlatforms
                .filter((platform) => activePlatform === "all" || platform.key === activePlatform)
                .map((platform) => (
                  <optgroup key={platform.key} label={platform.name}>
                    {platform.categories?.map((category) => (
                      <option key={category.slug} value={category.slug}>
                        {serviceCategoryTitle(category.name)}
                      </option>
                    ))}
                  </optgroup>
                ))}
            </select>
            {categoriesError && <p className="pg-help">Could not load category filters.</p>}
          </div>

          {/* Search */}
          <div className="no-search-wrap" style={{ marginTop: "1rem" }}>
            <div className="no-search-box">
              <SearchIcon className="no-search-icon h-4 w-4" />
              <input
                id="service-search"
                type="search"
                className="pg-control no-search-input"
                placeholder="Search services by name or ID…"
                autoComplete="off"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                aria-label="Search services by name or ID"
              />
              {search ? (
                <button
                  type="button"
                  className="no-search-clear"
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 6 8 8M18 6 6 18" />
                  </svg>
                </button>
              ) : null}
            </div>
          </div>

          {servicesError ? (
            <p className="pg-status is-visible" data-tone="error" role="alert">
              {servicesError}
            </p>
          ) : null}
        </div>
      </section>

      {/* ── Services table ─────────────────────────────────────────────── */}
      <section className="no-panel premium-card" aria-label="Service catalogue">
        <header className="no-panel-head">
          <div className="no-panel-head-left">
            <span className="no-panel-head-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 10h18M8 15h3" />
              </svg>
            </span>
            <h2 className="no-panel-title">Available services</h2>
          </div>
          <span className="no-panel-kicker">
            Page {clampedPage} of {totalPages}
          </span>
        </header>

        <div className="no-form-body">
          {servicesLoading ? (
            <div className="no-table-wrap">
              <div className="no-skeleton-table">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="no-skeleton-row">
                    <span className="no-skel" style={{ width: "10%" }} />
                    <span className="no-skel" style={{ width: "30%" }} />
                    <span className="no-skel" style={{ width: "12%" }} />
                    <span className="no-skel" style={{ width: "12%" }} />
                    <span className="no-skel" style={{ width: "12%" }} />
                    <span className="no-skel" style={{ width: "14%" }} />
                    <span className="no-skel" style={{ width: "10%" }} />
                  </div>
                ))}
              </div>
            </div>
          ) : services.length === 0 ? (
            <div className="no-empty-state" role="status">
              <p className="no-empty-title">
                {search ? `No services match “${search}”.` : "No services available."}
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearch("");
                  setActivePlatform("all");
                  setActiveCategory("");
                  setPage(1);
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="no-table-wrap no-catalog-table-wrap">
              <table className="no-table no-catalog-table">
                <thead>
                  <tr>
                    <th scope="col" className="no-table-id">ID</th>
                    <th scope="col" className="no-table-service">Service</th>
                    <th scope="col" className="no-table-rate">Rate / 1K</th>
                    <th scope="col" className="no-table-min">Min</th>
                    <th scope="col" className="no-table-max">Max</th>
                    <th scope="col" className="no-table-platform">Platform</th>
                    <th scope="col" className="no-table-action">Action</th>
                  </tr>
                </thead>
                {[...groups].map(([key, group]) => (
                  <tbody key={key}>
                    <tr className="no-catalog-category-row">
                      <th scope="rowgroup" colSpan={7} className="catalog-category-heading">
                        <h3>{group.title}</h3>
                      </th>
                    </tr>
                    {group.services.map((svc) => (
                      <tr key={svc.id} className="no-table-row">
                        <td className="no-table-cell-id">
                          <span className="no-table-mobile-label">ID</span>
                          <span className="no-service-id">{svc.id}</span>
                        </td>
                        <td className="no-table-cell-service">
                          <span className="no-table-service-name" title={svc.name}>
                            {svc.name}
                          </span>
                        </td>
                        <td className="no-table-cell-rate">
                          <span className="no-table-mobile-label">
                            Rate / 1K
                          </span>
                          {formatRate(svc.rate)}
                        </td>
                        <td className="no-table-cell-min">
                          <span className="no-table-mobile-label">Min</span>
                          {formatNumberSpaced(svc.min)}
                        </td>
                        <td className="no-table-cell-max">
                          <span className="no-table-mobile-label">Max</span>
                          {svc.max ? formatNumberSpaced(svc.max) : "∞"}
                        </td>
                        <td className="no-table-cell-platform">
                          <span className="no-table-mobile-label">
                            Platform
                          </span>
                          {svc.platform || svc.platform_name || "—"}
                        </td>
                        <td className="no-table-cell-action">
                          <div className="no-catalog-actions">
                            <button
                              type="button"
                              className="no-catalog-action no-catalog-view"
                              onClick={() => setViewService(svc)}
                              aria-label={`View ${svc.name}`}
                            >
                              View
                            </button>
                            <button
                              type="button"
                              className="no-catalog-action no-catalog-buy"
                              onClick={() => handleSelectService(svc)}
                              aria-label={`Buy ${svc.name}`}
                            >
                              Buy
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav className="no-pagination" aria-label="Service pages">
                  <span className="no-pagination-summary">
                    Showing {formatNumberSpaced(firstServiceOnPage)}-
                    {formatNumberSpaced(lastServiceOnPage)} of{" "}
                    {formatNumberSpaced(totalServices)}
                    <span className="no-pagination-summary-suffix"> services</span>
                  </span>
                  <div className="no-pagination-controls">
                    <button
                      type="button"
                      className="no-page-step"
                      disabled={clampedPage <= 1}
                      onClick={() => setPage(clampedPage - 1)}
                      aria-label="Go to previous page"
                    >
                      <svg
                        className="no-page-arrow"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m12 4-6 6 6 6" />
                      </svg>
                      <span className="no-page-step-label">Previous</span>
                    </button>
                    <div className="no-page-numbers" aria-label="Page numbers">
                      {paginationItems.map((item, index) =>
                        item === "ellipsis" ? (
                          <span
                            key={`ellipsis-${index}`}
                            className="no-page-ellipsis"
                            aria-hidden="true"
                          >
                            ...
                          </span>
                        ) : (
                          <button
                            key={item}
                            type="button"
                            className={`no-page-number${
                              item === clampedPage ? " is-current" : ""
                            }`}
                            aria-label={`Go to page ${item}`}
                            aria-current={
                              item === clampedPage ? "page" : undefined
                            }
                            onClick={() => setPage(item)}
                          >
                            {item}
                          </button>
                        ),
                      )}
                    </div>
                    <span className="no-pagination-mobile-current" aria-live="polite">
                      {clampedPage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      className="no-page-step"
                      disabled={clampedPage >= totalPages}
                      onClick={() => setPage(clampedPage + 1)}
                      aria-label="Go to next page"
                    >
                      <span className="no-page-step-label">Next</span>
                      <svg
                        className="no-page-arrow"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m8 4 6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                  <span className="no-pagination-current">
                    Page {clampedPage} of {totalPages}
                  </span>
                </nav>
              )}
            </div>
          )}
        </div>
      </section>

      <Modal
        open={Boolean(viewService)}
        title="Service details"
        onClose={() => setViewService(null)}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setViewService(null)}
            >
              Close
            </button>
            <button
              type="button"
              className="btn-primary"
              disabled={!viewService}
              onClick={() => {
                if (!viewService) return;
                handleSelectService(viewService);
                setViewService(null);
              }}
            >
              Buy this service
            </button>
          </>
        }
      >
        {viewService ? (
          <div className="no-service-detail">
            <div className="no-service-detail-heading">
              <span className="no-service-id">{viewService.id}</span>
              <h3>{viewService.name}</h3>
            </div>
            {viewService.description ? (
              <p className="no-service-detail-description">
                {viewService.description}
              </p>
            ) : null}
            <dl className="no-service-detail-grid">
              <div>
                <dt>Rate / 1K</dt>
                <dd>{formatRate(viewService.rate)}</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>
                  {viewService.platform || viewService.platform_name || "—"}
                </dd>
              </div>
              <div>
                <dt>Minimum</dt>
                <dd>{formatNumberSpaced(viewService.min)}</dd>
              </div>
              <div>
                <dt>Maximum</dt>
                <dd>
                  {viewService.max
                    ? formatNumberSpaced(viewService.max)
                    : "∞"}
                </dd>
              </div>
              {viewService.category ? (
                <div className="no-service-detail-category">
                  <dt>Category</dt>
                  <dd>{viewService.category}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}
      </Modal>

      {/* ── Service details panel ─────────────────────────────────────── */}
      <Modal
        open={Boolean(orderServiceId)}
        title="Place an order"
        onClose={resetOrder}
        busy={orderSubmitting}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={resetOrder}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="quick-order-form"
              className="btn-primary"
              disabled={orderSubmitting || !orderServiceId}
            >
              {orderSubmitting ? (
                <>
                  <span className="form-spinner" aria-hidden="true" />{" "}
                  Placing…
                </>
              ) : (
                "Place order"
              )}
            </button>
          </>
        }
      >
        <form id="quick-order-form" onSubmit={handlePlaceOrder} noValidate>
          <div className="no-form-body">
            <div className="pg-field">
              <span className="pg-label">
                Service
              </span>
              <div className="no-order-service-summary">
                <span className="no-service-id">
                  {selectedOrderService?.id ?? orderServiceId}
                </span>
                <span>
                  {selectedOrderService?.name || "Selected service"}
                </span>
                <strong>
                  {selectedOrderService
                    ? formatRate(selectedOrderService.rate)
                    : "—"}
                </strong>
              </div>
            </div>

            <div className="pg-field">
              <label className="pg-label" htmlFor="quick-order-link">
                Link
              </label>
              <input
                id="quick-order-link"
                name="link"
                type="url"
                inputMode="url"
                className="pg-control"
                placeholder="https://example.com/your-public-link"
                value={orderLink}
                onChange={(e) => {
                  setOrderLink(e.target.value);
                  setOrderFormErrors((prev) => ({ ...prev, link: undefined }));
                }}
                aria-invalid={orderFormErrors.link ? true : undefined}
              />
              {orderFormErrors.link ? (
                <p className="pg-help pg-help-error" role="alert">
                  {orderFormErrors.link}
                </p>
              ) : null}
            </div>

            <div className="pg-field">
              <label className="pg-label" htmlFor="quick-order-qty">
                Quantity
              </label>
              <input
                id="quick-order-qty"
                name="quantity"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                className="pg-control"
                placeholder="Enter quantity"
                value={orderQty}
                onChange={(e) => {
                  setOrderQty(e.target.value.replace(/\D/g, ""));
                  setOrderFormErrors((prev) => ({
                    ...prev,
                    quantity: undefined,
                  }));
                }}
              />
              {orderFormErrors.quantity ? (
                <p className="pg-help pg-help-error" role="alert">
                  {orderFormErrors.quantity}
                </p>
              ) : null}
            </div>

            {orderFormErrors.submit ? (
              <p className="pg-status is-visible" data-tone="error" role="alert">
                {orderFormErrors.submit}
              </p>
            ) : null}
          </div>
        </form>
      </Modal>

      {/* ── Order Placed Success Modal ─────────────────────────────────── */}
      <Modal
        open={Boolean(orderResult)}
        title="Order placed"
        onClose={resetOrder}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={resetOrder}
            >
              Place another order
            </button>
            <Link href="/dashboard/orders/" className="btn-primary">
              Track in Orders <span aria-hidden="true">↗</span>
            </Link>
          </>
        }
      >
        <p className="dash-success-check" aria-hidden="true">
          ✓
        </p>
        <p className="dash-modal-lead">
          Order <strong className="text-lime">#{orderResult?.id}</strong> is in
          the queue.
        </p>
        <dl className="dash-review">
          <div className="dash-review-row">
            <dt>Service</dt>
            <dd>{orderResult?.service || `Service #${orderResult?.service_id}`}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Quantity</dt>
            <dd>
              {orderResult
                ? Number(orderResult.quantity).toLocaleString("en-US")
                : "—"}
            </dd>
          </div>
          <div className="dash-review-row">
            <dt>Charge</dt>
            <dd className="dash-review-charge">
              {orderResult
                ? formatMoney(orderResult.charge, orderResult.currency || "USD")
                : "—"}
            </dd>
          </div>
        </dl>
      </Modal>
    </div>
  );
}
