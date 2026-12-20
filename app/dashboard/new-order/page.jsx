"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  dashboardFetch,
  fieldError,
  formatMoney,
  notify,
} from "../../../lib/client-api";
import { useSite } from "../../../components/site/SiteContext";
import { serviceDisplayName } from "../../../lib/platforms";
import {
  ArrowIcon,
  CartIcon,
  CloseIcon,
  SearchIcon,
} from "../../../components/dashboard/icons";
import Modal from "../../../components/dashboard/Modal";
import {
  NEW_ORDER_PLATFORMS,
  buildServiceDetails,
  categoryMatchesPlatform,
  detectPlatformKey,
  getLinkPlaceholder,
  resolveAverageTime,
} from "../../../components/dashboard/NewOrderPlatforms";

/* Collapsed platform bar shows the top 12 networks (2 full rows of 6 on
 * desktop); expanding reveals all 23 buttons (4 rows of 6). */
const COLLAPSED_PLATFORM_COUNT = 12;

/* Provider rows carry decorative names ("-----", emoji, 𝐛𝐨𝐥𝐝 unicode,
 * id-only labels) — normalize once when a row is received so every list,
 * picker and modal renders the same clean name. */
const normalizeServiceRow = (row) => ({ ...row, name: serviceDisplayName(row) });

const STAT_CARD_ICONS = {
  balance: "/assets/Balance.png",
  services: "/assets/Total-orders.png",
  telegram: "/assets/platform-icons/telegram-3d.png",
  giveaway: "/assets/reward.png",
};

function InfoCircleIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4.2" />
      <circle cx="12" cy="8.2" r="0.6" fill="currentColor" />
    </svg>
  );
}

function ChevronDownIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
    </svg>
  );
}

function ShieldNoteIcon({ tone = "warn", className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.2 5 6.3v5.3c0 4.6 3 8.6 7 9.8 4-1.2 7-5.2 7-9.8V6.3l-7-3.1Z" />
      {tone === "warn" ? (
        <>
          <path d="M12 8.5v4.2" />
          <circle cx="12" cy="15.8" r="0.6" fill="currentColor" />
        </>
      ) : (
        <path d="m9 12.2 2 2 4-4.2" />
      )}
    </svg>
  );
}

function LinkChainIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 13a4.5 4.5 0 0 0 6.4.4l2.3-2.3a4.5 4.5 0 0 0-6.4-6.4L11 6" />
      <path d="M14 11a4.5 4.5 0 0 0-6.4-.4l-2.3 2.3a4.5 4.5 0 0 0 6.4 6.4L13 18" />
    </svg>
  );
}

function CheckBadgeIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.6 12.3 2.3 2.3 4.6-4.8" />
    </svg>
  );
}

function formatNumberSpaced(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "—";
  return num.toLocaleString("en-US");
}

function formatRatePer1k(rate) {
  // API rate is the price per 1,000 units. Display as-is.
  const value = Number(rate);
  if (!Number.isFinite(value) || value < 0) return String(rate ?? "—");
  if (value === 0) return "$0.00";
  if (value < 0.01) return `$${value.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}`;
  if (value < 1) return `$${value.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}`;
  return `$${value.toFixed(2)}`;
}

function normalizeCategory(item) {
  return {
    id: item?.id ?? item?.attributes?.slug ?? item?.slug ?? "",
    name: item?.attributes?.name ?? item?.name ?? "",
    slug: item?.attributes?.slug ?? item?.slug ?? "",
  };
}

export default function NewOrderPage() {
  const { brandName, telegramUrl } = useSite();

  /* ── Top summary cards state ────────────────────────────────────────── */
  const [wallet, setWallet] = useState(null);
  const [walletLoading, setWalletLoading] = useState(true);
  const [totalServices, setTotalServices] = useState(null);
  const [rewardsOpen, setRewardsOpen] = useState(false);

  /* ── Platform & catalogue state ─────────────────────────────────────── */
  const [showAllPlatforms, setShowAllPlatforms] = useState(false);
  const [activePlatform, setActivePlatform] = useState("all");
  const [categories, setCategories] = useState([]);
  const [virtualCategories, setVirtualCategories] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [services, setServices] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState(null);

  /* ── Quick search state ─────────────────────────────────────────────── */
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchTimerRef = useRef(null);
  const searchWrapRef = useRef(null);

  /* ── Custom dropdowns state ─────────────────────────────────────────── */
  const [catOpen, setCatOpen] = useState(false);
  const [catFilter, setCatFilter] = useState("");
  const [svcOpen, setSvcOpen] = useState(false);
  const [svcFilter, setSvcFilter] = useState("");
  const catWrapRef = useRef(null);
  const svcWrapRef = useRef(null);

  /* ── Selected service & order form state ────────────────────────────── */
  const [selected, setSelected] = useState(null);
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [comments, setComments] = useState("");
  const [usernames, setUsernames] = useState("");
  const [runs, setRuns] = useState("");
  const [interval, setIntervalVal] = useState("");
  const [answerNumber, setAnswerNumber] = useState("");
  const [avgTipOpen, setAvgTipOpen] = useState(false);

  /* ── Server quote & submission state ────────────────────────────────── */
  const [quoteRecord, setQuoteRecord] = useState({
    key: null,
    data: null,
    error: null,
  });
  const [quoteBusyKey, setQuoteBusyKey] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [result, setResult] = useState(null);

  const pinnedServiceRef = useRef(null);
  const fetchSeqRef = useRef(0);
  const submitLockRef = useRef(false);

  /* ── Wallet & total service count ───────────────────────────────────── */

  const refreshWallet = useCallback(() => {
    dashboardFetch("/api/wallet/")
      .then((payload) => {
        if (payload?.data) setWallet(payload.data);
      })
      .catch(() => {})
      .finally(() => setWalletLoading(false));
  }, []);

  useEffect(() => {
    refreshWallet();
  }, [refreshWallet]);

  useEffect(() => {
    let cancelled = false;

    dashboardFetch("/api/services/?per_page=1&page=1")
      .then(async (payload) => {
        if (cancelled) return;
        const metaTotal = payload?.meta?.total;
        if (Number.isFinite(Number(metaTotal)) && Number(metaTotal) > 0) {
          setTotalServices(Number(metaTotal));
          return;
        }
        try {
          const platPayload = await dashboardFetch("/api/service-platforms?limit=50");
          if (cancelled) return;
          const platRows = Array.isArray(platPayload?.data) ? platPayload.data : [];
          const sum = platRows.reduce(
            (acc, item) => acc + (Number(item?.services_count) || 0),
            0,
          );
          if (sum > 0) {
            setTotalServices(sum);
          } else if (Array.isArray(payload?.data)) {
            setTotalServices(payload.data.length);
          }
        } catch {
          if (!cancelled && Array.isArray(payload?.data)) {
            setTotalServices(payload.data.length);
          }
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);
  /* ── Load services for a chosen category (paged) ───────────────────── */

  const fetchServicesForCategory = useCallback(async (category, preserveService = null) => {
    const seq = ++fetchSeqRef.current;
    const pinned = preserveService || pinnedServiceRef.current;
    pinnedServiceRef.current = null;

    if (!category) {
      setServices([]);
      setSelected(null);
      setCatalogLoading(false);
      return;
    }

    // Synthetic/virtual categories may already carry their rows.
    if (Array.isArray(category.preloadedServices)) {
      const rows = category.preloadedServices.map(normalizeServiceRow);
      setServices(rows);
      setCatalogLoading(false);
      setCatalogError(null);
      if (pinned && rows.some((r) => String(r.id) === String(pinned.id))) {
        setSelected(rows.find((r) => String(r.id) === String(pinned.id)) || pinned);
      } else {
        setSelected(rows[0] ?? null);
      }
      return;
    }

    setCatalogLoading(true);
    setCatalogError(null);
    setServices([]);
    setSelected(null);

    try {
      const merged = [];
      const seen = new Set();
      const perPage = 100;
      let page = 1;
      let lastPage = 1;

      while (page <= lastPage && page <= 50) {
        const payload = await dashboardFetch(
          `/api/services/?category=${encodeURIComponent(category.slug)}&per_page=${perPage}&page=${page}`,
        );
        if (seq !== fetchSeqRef.current) return;
        const rows = (Array.isArray(payload?.data) ? payload.data : []).map(normalizeServiceRow);
        let added = 0;
        for (const row of rows) {
          const key = String(row.id);
          if (seen.has(key)) continue;
          seen.add(key);
          merged.push(row);
          added += 1;
        }

        const metaLast = Number(payload?.meta?.last_page);
        if (Number.isFinite(metaLast) && metaLast > 0) {
          lastPage = metaLast;
        } else if (rows.length < perPage) {
          break;
        }
        if (added === 0 || rows.length === 0) break;
        page += 1;
      }

      if (seq !== fetchSeqRef.current) return;

      if (pinned) {
        const normalizedPinned = normalizeServiceRow(pinned);
        const exists = merged.some((r) => String(r.id) === String(normalizedPinned.id));
        const finalRows = exists ? merged : [normalizedPinned, ...merged];
        setServices(finalRows);
        setSelected(finalRows.find((r) => String(r.id) === String(normalizedPinned.id)) || normalizedPinned);
      } else {
        setServices(merged);
        setSelected(merged[0] ?? null);
      }
    } catch (error) {
      if (seq !== fetchSeqRef.current) return;
      if (error?.status !== 401) {
        setCatalogError(error.message);
        setServices([]);
        setSelected(null);
      }
    } finally {
      if (seq === fetchSeqRef.current) setCatalogLoading(false);
    }
  }, []);

  /* ── Fallback loader when categories are missing / platform has no match ─ */

  const fetchPlatformFallback = useCallback(async (platform) => {
    const seq = ++fetchSeqRef.current;
    setCatalogLoading(true);
    setCatalogError(null);
    setServices([]);
    setSelected(null);
    setVirtualCategories(null);
    setActiveCategory(null);

    const query = platform?.apiPlatform
      ? `platform=${encodeURIComponent(platform.apiPlatform)}&per_page=100&page=1&limit=100`
      : platform?.searchTerm || platform?.name
        ? `search=${encodeURIComponent(platform.searchTerm || platform.name)}&per_page=100&page=1&limit=100`
        : `per_page=100&page=1&limit=100`;

    try {
      const payload = await dashboardFetch(`/api/services/?${query}`);
      if (seq !== fetchSeqRef.current) return;
      const rows = (Array.isArray(payload?.data) ? payload.data : []).map(normalizeServiceRow);
      if (rows.length === 0) {
        setVirtualCategories([]);
        setActiveCategory(null);
        setServices([]);
        setSelected(null);
        return;
      }
      const grouped = new Map();
      for (const svc of rows) {
        const catName = svc.category || platform?.name || "Services";
        if (!grouped.has(catName)) {
          grouped.set(catName, {
            id: `virtual-${catName}`,
            name: catName,
            slug: `virtual-${catName}`,
            preloadedServices: [],
          });
        }
        grouped.get(catName).preloadedServices.push(svc);
      }
      const vCats = [...grouped.values()];
      setVirtualCategories(vCats);
      setActiveCategory(vCats[0]);
      setServices(vCats[0].preloadedServices);
      setSelected(vCats[0].preloadedServices[0] ?? null);
    } catch (error) {
      if (seq !== fetchSeqRef.current) return;
      if (error?.status !== 401) {
        setCatalogError(error.message);
        setVirtualCategories([]);
        setActiveCategory(null);
        setServices([]);
        setSelected(null);
      }
    } finally {
      if (seq === fetchSeqRef.current) setCatalogLoading(false);
    }
  }, []);
  /* ── Initial catalogue + deep-link bootstrap ────────────────────────── */

  useEffect(() => {
    let cancelled = false;
    const params =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : new URLSearchParams();
    const deepServiceId = params.get("service");
    const deepPlatform = (params.get("platform") || "").toLowerCase();

    const boot = async () => {
      try {
        const [catPayload, svcPayload] = await Promise.all([
          dashboardFetch("/api/categories/").catch((err) => {
            if (err?.status !== 401) return null;
            throw err;
          }),
          deepServiceId
            ? dashboardFetch(
                `/api/services/?id=${encodeURIComponent(deepServiceId)}&limit=1`,
              ).catch(() => null)
            : Promise.resolve(null),
        ]);

        if (cancelled) return;

        const rows = (catPayload?.data ?? [])
          .map(normalizeCategory)
          .filter((c) => c.slug && c.name);
        setCategories(rows);

        const deepService = svcPayload?.data?.[0]
          ? normalizeServiceRow(svcPayload.data[0])
          : null;

        if (deepService) {
          pinnedServiceRef.current = deepService;
          const detected = detectPlatformKey(deepService.category || "");
          const platformKey = detected !== "default" ? detected : "all";
          if (platformKey !== "all") {
            setActivePlatform(platformKey);
            const idx = NEW_ORDER_PLATFORMS.findIndex((p) => p.key === platformKey);
            if (idx >= COLLAPSED_PLATFORM_COUNT) setShowAllPlatforms(true);
          }

          const matchedCat = rows.find(
            (c) =>
              c.slug === deepService.category_slug ||
              c.name.toLowerCase() === String(deepService.category || "").toLowerCase(),
          );

          if (matchedCat) {
            const catPlatform = detectPlatformKey(matchedCat.name);
            if (catPlatform !== "default") {
              setActivePlatform(catPlatform);
              const idx = NEW_ORDER_PLATFORMS.findIndex((p) => p.key === catPlatform);
              if (idx >= COLLAPSED_PLATFORM_COUNT) setShowAllPlatforms(true);
            }
            setActiveCategory(matchedCat);
            await fetchServicesForCategory(matchedCat, deepService);
            return;
          }

          // No matching real category: build a synthetic one so the user still sees context.
          const synthetic = {
            id: `virtual-${deepService.category_slug || deepService.category || deepService.id}`,
            name: deepService.category || "Selected service",
            slug: deepService.category_slug || `virtual-${deepService.id}`,
            preloadedServices: [deepService],
          };
          setVirtualCategories([synthetic]);
          setActiveCategory(synthetic);
          setServices([deepService]);
          setSelected(deepService);
          setCatalogLoading(false);
          return;
        }

        if (deepPlatform && NEW_ORDER_PLATFORMS.some((p) => p.key === deepPlatform)) {
          setActivePlatform(deepPlatform);
          const idx = NEW_ORDER_PLATFORMS.findIndex((p) => p.key === deepPlatform);
          if (idx >= COLLAPSED_PLATFORM_COUNT) setShowAllPlatforms(true);

          const platMatches = rows.filter((c) => categoryMatchesPlatform(c, deepPlatform));
          if (platMatches.length > 0) {
            setVirtualCategories(null);
            setActiveCategory(platMatches[0]);
            await fetchServicesForCategory(platMatches[0]);
          } else {
            const platObj = NEW_ORDER_PLATFORMS.find((p) => p.key === deepPlatform);
            if (platObj) await fetchPlatformFallback(platObj);
            else setCatalogLoading(false);
          }
          return;
        }

        if (rows.length > 0) {
          setVirtualCategories(null);
          setActiveCategory(rows[0]);
          await fetchServicesForCategory(rows[0]);
        } else {
          // No categories available at all: fall back to a flat "all" list grouped virtually.
          await fetchPlatformFallback(null);
        }
      } catch (error) {
        if (!cancelled && error?.status !== 401) {
          setCatalogError(error.message);
          setCatalogLoading(false);
        }
      }
    };

    boot();
    return () => {
      cancelled = true;
    };
  }, [fetchServicesForCategory, fetchPlatformFallback]);

  /* ── Close popovers on outside click / Escape ───────────────────────── */

  useEffect(() => {
    const onPointerDown = (event) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
      if (catWrapRef.current && !catWrapRef.current.contains(event.target)) {
        setCatOpen(false);
      }
      if (svcWrapRef.current && !svcWrapRef.current.contains(event.target)) {
        setSvcOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setCatOpen(false);
        setSvcOpen(false);
        setAvgTipOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  /* ── Derived category & platform lists ──────────────────────────────── */

  const visiblePlatforms = useMemo(() => {
    if (showAllPlatforms) return NEW_ORDER_PLATFORMS;
    const head = NEW_ORDER_PLATFORMS.slice(0, COLLAPSED_PLATFORM_COUNT);
    /* If the user picked a platform from rows 3–4 and collapsed the grid,
     * swap it into the last slot so it stays visible. */
    if (activePlatform !== "all" && !head.some((p) => p.key === activePlatform)) {
      const chosen = NEW_ORDER_PLATFORMS.find((p) => p.key === activePlatform);
      if (chosen) {
        return [...head.slice(0, COLLAPSED_PLATFORM_COUNT - 1), chosen];
      }
    }
    return head;
  }, [showAllPlatforms, activePlatform]);

  const categoryOptions = useMemo(() => {
    if (virtualCategories !== null) return virtualCategories;
    if (activePlatform === "all") return categories;
    return categories.filter((c) => categoryMatchesPlatform(c, activePlatform));
  }, [categories, virtualCategories, activePlatform]);

  const filteredCategoryMenu = useMemo(() => {
    const q = catFilter.trim().toLowerCase();
    if (!q) return categoryOptions;
    return categoryOptions.filter((c) => c.name.toLowerCase().includes(q));
  }, [categoryOptions, catFilter]);

  const filteredServiceMenu = useMemo(() => {
    const q = svcFilter.trim().toLowerCase();
    if (!q) return services;
    return services.filter(
      (s) =>
        String(s.id).includes(q) ||
        String(s.name || "").toLowerCase().includes(q),
    );
  }, [services, svcFilter]);

  /* ── Handlers: platform, category, service, search ──────────────────── */

  const handleSelectPlatform = (platformKey) => {
    const nextKey =
      activePlatform === platformKey && platformKey !== "all" ? "all" : platformKey;
    setActivePlatform(nextKey);
    setVirtualCategories(null);
    setCatOpen(false);
    setSvcOpen(false);
    setSearchOpen(false);
    setFormErrors({});
    setSvcFilter("");
    setCatFilter("");

    if (nextKey === "all") {
      if (categories.length > 0) {
        const nextCat = categories[0] ?? null;
        setActiveCategory(nextCat);
        fetchServicesForCategory(nextCat);
      } else {
        fetchPlatformFallback(null);
      }
      return;
    }

    const matching = categories.filter((c) => categoryMatchesPlatform(c, nextKey));
    if (matching.length > 0) {
      setActiveCategory(matching[0]);
      fetchServicesForCategory(matching[0]);
    } else {
      const platObj = NEW_ORDER_PLATFORMS.find((p) => p.key === nextKey);
      if (platObj) fetchPlatformFallback(platObj);
      else fetchPlatformFallback(null);
    }
  };

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    setCatOpen(false);
    setCatFilter("");
    setSvcFilter("");
    setFormErrors({});
    fetchServicesForCategory(category);
  };

  const handleSelectService = (service) => {
    setSelected(service);
    setSvcOpen(false);
    setSvcFilter("");
    setFormErrors({});
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);

    const term = value.trim();
    if (!term) {
      setSearchOpen(false);
      setSearchLoading(false);
      setSearchResults([]);
      return;
    }

    setSearchOpen(true);
    setSearchLoading(true);
    searchTimerRef.current = setTimeout(() => {
      dashboardFetch(
        `/api/services/?search=${encodeURIComponent(term)}&limit=40&per_page=40`,
      )
        .then((payload) => {
          setSearchResults(
            (Array.isArray(payload?.data) ? payload.data : []).map(normalizeServiceRow),
          );
        })
        .catch(() => {
          setSearchResults([]);
        })
        .finally(() => {
          setSearchLoading(false);
        });
    }, 280);
  };

  const handlePickSearchResult = (service) => {
    const normalized = normalizeServiceRow(service);
    pinnedServiceRef.current = normalized;
    setSelected(normalized);
    setSearch("");
    setSearchResults([]);
    setSearchOpen(false);
    setFormErrors({});

    const detected = detectPlatformKey(normalized.category || "");
    const platformKey = detected !== "default" ? detected : "all";
    if (platformKey !== "all") {
      setActivePlatform(platformKey);
      const idx = NEW_ORDER_PLATFORMS.findIndex((p) => p.key === platformKey);
      if (idx >= COLLAPSED_PLATFORM_COUNT) setShowAllPlatforms(true);
    }

    const matchedCat = categories.find(
      (c) =>
        c.slug === normalized.category_slug ||
        c.name.toLowerCase() === String(normalized.category || "").toLowerCase(),
    );

    if (matchedCat) {
      setVirtualCategories(null);
      setActiveCategory(matchedCat);
      fetchServicesForCategory(matchedCat, normalized);
      return;
    }

    // No real category match: create a synthetic category containing this service.
    const synthetic = {
      id: `virtual-${normalized.category_slug || normalized.category || normalized.id}`,
      name: normalized.category || "Selected service",
      slug: normalized.category_slug || `virtual-${normalized.id}`,
      preloadedServices: [normalized],
    };
    setVirtualCategories([synthetic]);
    setActiveCategory(synthetic);
    setServices([normalized]);
    setSelected(normalized);
  };

  /* ── Special SMM service type detection ─────────────────────────────── */

  const serviceType = String(selected?.type || "Default").toLowerCase();
  const isCustomComments = serviceType.includes("custom comment");
  const isMentions = serviceType.includes("mention") && !serviceType.includes("hashtag");
  const isPoll = serviceType.includes("poll");
  const isDripFeed = serviceType.includes("drip");

  const commentLinesCount = useMemo(() => {
    if (!isCustomComments) return 0;
    return comments
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean).length;
  }, [isCustomComments, comments]);

  const effectiveQuantityStr = isCustomComments
    ? commentLinesCount > 0
      ? String(commentLinesCount)
      : ""
    : quantity;

  const runsInt = Number.parseInt(runs, 10);
  const baseQtyInt = Number.parseInt(effectiveQuantityStr, 10);
  // Keep existing drip-feed behavior: send total quantity = qty * runs (and also send runs/interval).
  const quantityNumber =
    isDripFeed && Number.isInteger(runsInt) && runsInt > 1 && Number.isInteger(baseQtyInt)
      ? baseQtyInt * runsInt
      : baseQtyInt;

  const minQty = selected ? Number(selected.min) || 1 : null;
  const maxQty = selected ? Number(selected.max) || 0 : null;
  const withinRange =
    Boolean(selected) &&
    Number.isInteger(quantityNumber) &&
    quantityNumber >= minQty &&
    (maxQty === 0 || quantityNumber <= maxQty);

  /* ── Live server-side quote (/api/quote/) ───────────────────────────── */

  const currentQuoteKey =
    selected && withinRange ? `${selected.id}:${quantityNumber}` : null;

  useEffect(() => {
    if (!currentQuoteKey || !selected) return undefined;

    let cancelled = false;
    const serviceId = selected.id;
    const qty = quantityNumber;

    const timer = setTimeout(() => {
      setQuoteBusyKey(currentQuoteKey);
      dashboardFetch("/api/quote/", {
        method: "POST",
        body: JSON.stringify({ service_id: serviceId, quantity: qty }),
      })
        .then((payload) => {
          if (!cancelled) {
            setQuoteRecord({
              key: currentQuoteKey,
              data: payload?.data ?? null,
              error: null,
            });
          }
        })
        .catch((error) => {
          if (!cancelled && error?.status !== 401) {
            setQuoteRecord({
              key: currentQuoteKey,
              data: null,
              error: error.message,
            });
          }
        })
        .finally(() => {
          if (!cancelled) {
            setQuoteBusyKey((prev) => (prev === currentQuoteKey ? null : prev));
          }
        });
    }, 280);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [currentQuoteKey, selected, quantityNumber]);

  const activeQuote =
    currentQuoteKey && quoteRecord.key === currentQuoteKey ? quoteRecord.data : null;
  const activeQuoteError =
    currentQuoteKey && quoteRecord.key === currentQuoteKey ? quoteRecord.error : null;
  const quoteLoading = Boolean(
    currentQuoteKey &&
      (quoteBusyKey === currentQuoteKey || quoteRecord.key !== currentQuoteKey) &&
      !activeQuoteError,
  );

  // API rate is price per 1,000 units. Local estimate is only a fallback.
  const localCharge =
    selected && Number.isFinite(Number(selected.rate)) && Number.isInteger(quantityNumber) && quantityNumber > 0
      ? (Number(selected.rate) * quantityNumber) / 1000
      : null;

  const serverCharge = activeQuote != null ? Number(activeQuote.charge) : null;
  const effectiveCharge = serverCharge != null ? serverCharge : localCharge;
  const currency = activeQuote?.currency || wallet?.currency || "USD";
  const balance = wallet?.balance ?? null;
  const insufficient =
    effectiveCharge != null &&
    balance != null &&
    Number(effectiveCharge) > Number(balance);

  /* ── Submit order ───────────────────────────────────────────────────── */

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || submitLockRef.current) return;

    const errors = {};
    const linkTrimmed = link.trim();

    if (!selected) {
      errors.service = "Please select a service first.";
    }
    if (!linkTrimmed) {
      errors.link = "Please enter a public target link.";
    } else if (!/^https?:\/\/\S+$/i.test(linkTrimmed)) {
      errors.link = "Enter a valid link starting with https:// or http://.";
    }

    if (isCustomComments && commentLinesCount < 1) {
      errors.comments = "Enter at least one comment (one per line).";
    }
    if (isMentions && !usernames.trim()) {
      errors.usernames = "Enter the usernames to mention (one per line).";
    }
    if (isPoll && (!Number.isInteger(Number.parseInt(answerNumber, 10)) || Number.parseInt(answerNumber, 10) < 1)) {
      errors.answer_number = "Enter a valid poll option number.";
    }
    if (isDripFeed) {
      if (!Number.isInteger(runsInt) || runsInt < 1) {
        errors.runs = "Enter the number of drip-feed runs.";
      }
      const iv = Number.parseInt(interval, 10);
      if (!Number.isInteger(iv) || iv < 1) {
        errors.interval = "Enter the interval in minutes.";
      }
    }

    if (selected && !withinRange) {
      errors.quantity = `Quantity must be between ${formatNumberSpaced(minQty)} and ${formatNumberSpaced(maxQty)}.`;
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (insufficient) {
      setFormErrors({
        charge: "Insufficient wallet balance for this order. Please add funds first.",
      });
      return;
    }

    // Server quote is preferred for display, but submit is allowed if quote failed;
    // backend computes the final charge.
    submitLockRef.current = true;
    setSubmitting(true);
    setFormErrors({});

    try {
      const body = {
        service_id: selected.id,
        link: linkTrimmed,
        quantity: quantityNumber,
        ...(isCustomComments ? { comments: comments.trim() } : {}),
        ...(isMentions ? { usernames: usernames.trim() } : {}),
        ...(isPoll ? { answer_number: Number.parseInt(answerNumber, 10) } : {}),
        ...(isDripFeed
          ? {
              runs: runsInt,
              interval: Number.parseInt(interval, 10),
            }
          : {}),
      };

      const payload = await dashboardFetch("/api/orders/", {
        method: "POST",
        body: JSON.stringify(body),
      });

      setResult(payload?.data ?? null);
      refreshWallet();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("dash:user-updated"));
      }
    } catch (error) {
      if (error?.status !== 401) {
        const linkErr = fieldError(error, "link");
        const qtyErr = fieldError(error, "quantity");
        const msg = linkErr || qtyErr || error.message;
        setFormErrors({
          ...(linkErr ? { link: linkErr } : {}),
          ...(qtyErr ? { quantity: qtyErr } : {}),
          ...(!linkErr && !qtyErr ? { submit: msg } : {}),
        });
        notify("error", msg);
      }
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  const resetForNextOrder = () => {
    setResult(null);
    setLink("");
    setQuantity("");
    setComments("");
    setUsernames("");
    setRuns("");
    setIntervalVal("");
    setAnswerNumber("");
    setFormErrors({});
    refreshWallet();
  };

  /* ── Derived presentation values ────────────────────────────────────── */

  const activeCategoryPlatformKey = useMemo(
    () => detectPlatformKey(activeCategory?.name || selected?.category || ""),
    [activeCategory, selected],
  );

  const linkPlaceholder = useMemo(
    () => getLinkPlaceholder(selected, activeCategory),
    [selected, activeCategory],
  );

  const averageTimeText = useMemo(
    () => resolveAverageTime(selected),
    [selected],
  );

  const serviceDetails = useMemo(
    () => buildServiceDetails(selected, activeCategory),
    [selected, activeCategory],
  );

  const telegramHref = (telegramUrl || "").trim();

  const chargeDisplayValue = quoteLoading
    ? "Calculating…"
    : effectiveCharge != null
      ? formatMoney(effectiveCharge, currency)
      : formatMoney(0, currency);

  return (
    <div className="dash-page no-page">
      <h1 className="sr-only">New Order</h1>

      {/* ── Hero header ────────────────────────────────────────────────── */}
      <header className="no-hero">
        <div className="no-hero-inner">
          <div className="no-hero-content">
            <h1 className="no-hero-title">New Order</h1>
            <p className="no-hero-sub">Start your next SMM campaign.</p>
            <div className="no-hero-divider" />
          </div>
        </div>
      </header>

      {/* ── 1. Top 4 quick summary & community cards ──────────────────── */}
      <section className="no-top-stats" aria-label="Quick overview">
        <Link href="/dashboard/funds/" className="no-stat-card premium-card">
          <span className="no-stat-icon" aria-hidden="true">
            <Image
              src={STAT_CARD_ICONS.balance}
              alt=""
              width={112}
              height={112}
              quality={90}
              className="no-stat-icon-img"
            />
          </span>
          <div className="no-stat-body">
            <span className="no-stat-label">My Balance</span>
            <strong className="no-stat-value">
              {walletLoading && !wallet
                ? "…"
                : formatMoney(balance ?? 0, wallet?.currency ?? "USD")}
            </strong>
            <span className="no-stat-action">
              Add funds <ArrowIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>

        <Link href="/services/" className="no-stat-card premium-card">
          <span className="no-stat-icon" aria-hidden="true">
            <Image
              src={STAT_CARD_ICONS.services}
              alt=""
              width={112}
              height={112}
              quality={90}
              className="no-stat-icon-img"
            />
          </span>
          <div className="no-stat-body">
            <span className="no-stat-label">Total Services</span>
            <strong className="no-stat-value">
              {totalServices != null
                ? totalServices.toLocaleString("en-US")
                : catalogLoading
                  ? "…"
                  : services.length > 0
                    ? services.length.toLocaleString("en-US")
                    : "—"}
            </strong>
            <span className="no-stat-action">
              Explore services <ArrowIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>

        {telegramHref ? (
          <a
            href={telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="no-stat-card premium-card"
          >
            <span className="no-stat-icon" aria-hidden="true">
              <Image
                src={STAT_CARD_ICONS.telegram}
                alt=""
                width={112}
                height={112}
                quality={90}
                className="no-stat-icon-img"
              />
            </span>
            <div className="no-stat-body">
              <span className="no-stat-label">Join Telegram</span>
              <strong className="no-stat-value">Join Channel</strong>
              <span className="no-stat-sub">News &amp; updates</span>
            </div>
          </a>
        ) : (
          <Link href="/dashboard/tickets/" className="no-stat-card premium-card">
            <span className="no-stat-icon" aria-hidden="true">
              <Image
                src={STAT_CARD_ICONS.telegram}
                alt=""
                width={112}
                height={112}
                quality={90}
                className="no-stat-icon-img"
              />
            </span>
            <div className="no-stat-body">
              <span className="no-stat-label">Join Telegram</span>
              <strong className="no-stat-value">Join Channel</strong>
              <span className="no-stat-sub">News &amp; updates</span>
            </div>
          </Link>
        )}

        <button
          type="button"
          className="no-stat-card premium-card text-left"
          onClick={() => setRewardsOpen(true)}
        >
          <span className="no-stat-icon" aria-hidden="true">
            <Image
              src={STAT_CARD_ICONS.giveaway}
              alt=""
              width={112}
              height={112}
              quality={90}
              className="no-stat-icon-img"
            />
          </span>
          <div className="no-stat-body">
            <span className="no-stat-label">Giveaway</span>
            <strong className="no-stat-value">Earn Rewards</strong>
            <span className="no-stat-action">
              View rewards <ArrowIcon className="h-3.5 w-3.5" />
            </span>
          </div>
        </button>
      </section>

      {/* ── 2. Platform quick-filter grid ─────────────────────────────── */}
      <section
        className="no-platforms-card premium-card"
        aria-label="Filter by social platform"
      >
        <div className="no-platforms-grid" role="group" aria-label="Platforms">
          {visiblePlatforms.map((platform) => {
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
                <span className="no-platform-mark" aria-hidden="true">
                  {platform.icon ? (
                    <Image
                      src={platform.icon}
                      alt=""
                      width={32}
                      height={32}
                      quality={90}
                      className="h-6 w-6"
                    />
                  ) : (
                    <span className="h-6 w-6 flex items-center justify-center rounded bg-mint/10 text-mint text-xs font-bold">
                      {platform.name.charAt(0)}
                    </span>
                  )}
                </span>
                <span className="no-platform-name">{platform.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="no-platforms-toggle"
          aria-expanded={showAllPlatforms}
          onClick={() => setShowAllPlatforms((prev) => !prev)}
        >
          <span>
            {showAllPlatforms ? "Show fewer platforms" : "Show more platforms"}
          </span>
          <ChevronDownIcon
            className={`h-4 w-4 transition-transform duration-200${
              showAllPlatforms ? " rotate-180" : ""
            }`}
          />
        </button>
      </section>

      {/* ── 3. Main two-column area: New Order form + Service Details ─── */}
      <div className="no-main-grid">
        {/* ── Left column: New Order form ── */}
        <section
          className="no-panel premium-card"
          aria-labelledby="new-order-card-title"
        >
          <header className="no-panel-head">
            <div className="no-panel-head-left">
              <span className="no-panel-head-icon" aria-hidden="true">
                <CartIcon className="h-[18px] w-[18px]" />
              </span>
              <h2 id="new-order-card-title" className="no-panel-title">
                New Order
              </h2>
              <Link href="/dashboard/funds/" className="no-add-fund-pill">
                + Add Fund
              </Link>
            </div>
            <span className="no-panel-kicker">Complete the fields below</span>
          </header>

          <form className="no-form-body" onSubmit={handleSubmit} noValidate>
            {catalogError ? (
              <p
                className="pg-status is-visible"
                data-tone="error"
                role="alert"
              >
                {catalogError}
              </p>
            ) : null}

            {/* Search field with instant service lookup dropdown */}
            <div
              className={`no-search-wrap${
                searchOpen && search.trim() ? " is-layer-open" : ""
              }`}
              ref={searchWrapRef}
            >
              <div className="no-search-box">
                <SearchIcon className="no-search-icon h-4 w-4" />
                <input
                  id="order-service-search"
                  type="search"
                  className="pg-control no-search-input"
                  placeholder="Search services by name or ID…"
                  autoComplete="off"
                  value={search}
                  onFocus={() => {
                    if (search.trim()) setSearchOpen(true);
                  }}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  aria-label="Search services by name or ID"
                />
                {search ? (
                  <button
                    type="button"
                    className="no-search-clear"
                    onClick={() => handleSearchChange("")}
                    aria-label="Clear search"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </div>

              {searchOpen && search.trim() ? (
                <div
                  className="no-dropdown-menu no-search-results"
                  role="listbox"
                  aria-label="Matching services"
                >
                  {searchLoading ? (
                    <p className="no-dropdown-empty">Searching services…</p>
                  ) : searchResults.length === 0 ? (
                    <p className="no-dropdown-empty">
                      No services match “{search.trim()}”.
                    </p>
                  ) : (
                    <ul className="no-dropdown-list">
                      {searchResults.map((svc) => {
                        const active = String(selected?.id) === String(svc.id);
                        return (
                          <li key={svc.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={active}
                              className={`no-dropdown-option no-service-option${
                                active ? " is-selected" : ""
                              }`}
                              onClick={() => handlePickSearchResult(svc)}
                            >
                              <span className="no-service-option-top">
                                <span className="no-service-id-badge">
                                  {svc.id}
                                </span>
                                <span className="no-service-option-name">
                                  {svc.name}
                                </span>
                              </span>
                              <span className="no-service-option-meta">
                                <span>{svc.category}</span>
                                <span className="no-service-rate-tag">
                                  {formatRatePer1k(svc.rate)} per 1000
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>

            {/* Category selector */}
            <div
              className={`pg-field${catOpen ? " is-layer-open" : ""}`}
              ref={catWrapRef}
            >
              <label className="pg-label" id="order-category-label">
                Category
              </label>
              <div className="no-select-shell">
                <button
                  type="button"
                  id="order-category"
                  className={`pg-control no-select-trigger${catOpen ? " is-open" : ""}`}
                  aria-haspopup="listbox"
                  aria-expanded={catOpen}
                  aria-labelledby="order-category-label order-category"
                  disabled={categoryOptions.length === 0 && catalogLoading}
                  onClick={() => {
                    setSvcOpen(false);
                    setCatOpen((prev) => !prev);
                  }}
                >
                  <span className="no-select-trigger-main">
                    <span className="no-select-icon" aria-hidden="true">
                      {(function () {
                        const plat = NEW_ORDER_PLATFORMS.find(
                          (p) => p.key === activeCategoryPlatformKey,
                        );
                        if (plat?.icon) {
                          return (
                            <Image
                              src={plat.icon}
                              alt=""
                              width={28}
                              height={28}
                              quality={90}
                              className="h-[18px] w-[18px]"
                            />
                          );
                        }
                        return (
                          <span className="h-[18px] w-[18px] flex items-center justify-center rounded bg-mint/10 text-mint text-[10px] font-bold">
                            {activeCategoryPlatformKey.charAt(0).toUpperCase()}
                          </span>
                        );
                      })()}
                    </span>
                    <span className="no-select-text">
                      {activeCategory
                        ? activeCategory.name
                        : catalogLoading
                          ? "Loading categories…"
                          : activePlatform !== "all"
                            ? "No categories for this platform"
                            : "No categories available"}
                    </span>
                  </span>
                  <ChevronDownIcon
                    className={`no-select-chevron h-4 w-4${
                      catOpen ? " rotate-180" : ""
                    }`}
                  />
                </button>

                {catOpen ? (
                  <div
                    className="no-dropdown-menu"
                    role="listbox"
                    aria-labelledby="order-category-label"
                  >
                    {categoryOptions.length > 6 ? (
                      <div className="no-dropdown-search">
                        <SearchIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                        <input
                          type="search"
                          placeholder="Filter categories…"
                          value={catFilter}
                          onChange={(e) => setCatFilter(e.target.value)}
                          autoFocus
                        />
                      </div>
                    ) : null}

                    {filteredCategoryMenu.length === 0 ? (
                      <div className="no-dropdown-empty">
                        <p>No matching categories.</p>
                        {activePlatform !== "all" ? (
                          <button
                            type="button"
                            className="dash-link mt-2"
                            onClick={() => handleSelectPlatform("all")}
                          >
                            Show all categories
                          </button>
                        ) : null}
                      </div>
                    ) : (
                      <ul className="no-dropdown-list">
                        {filteredCategoryMenu.map((cat) => {
                          const isSelected = activeCategory?.slug === cat.slug;
                          const iconKey = detectPlatformKey(cat.name);
                          return (
                            <li key={cat.slug}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`no-dropdown-option${
                                  isSelected ? " is-selected" : ""
                                }`}
                                onClick={() => handleSelectCategory(cat)}
                              >
                                <span className="no-option-row">
                                  {(function () {
                                    const plat = NEW_ORDER_PLATFORMS.find(
                                      (p) => p.key === iconKey,
                                    );
                                    if (plat?.icon) {
                                      return (
                                        <Image
                                          src={plat.icon}
                                          alt=""
                                          width={24}
                                          height={24}
                                          quality={90}
                                          className="h-4 w-4 shrink-0"
                                        />
                                      );
                                    }
                                    return (
                                      <span className="h-4 w-4 flex items-center justify-center rounded bg-mint/10 text-mint text-[10px] font-bold shrink-0">
                                        {iconKey.charAt(0).toUpperCase()}
                                      </span>
                                    );
                                  })()}
                                  <span className="no-option-label">
                                    {cat.name}
                                  </span>
                                </span>
                                {isSelected ? (
                                  <span className="no-option-check" aria-hidden="true">
                                    ✓
                                  </span>
                                ) : null}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Service selector */}
            <div
              className={`pg-field${svcOpen ? " is-layer-open" : ""}`}
              ref={svcWrapRef}
            >
              <label className="pg-label" id="order-service-label">
                Service
              </label>
              <div className="no-select-shell">
                <button
                  type="button"
                  id="order-service"
                  className={`pg-control no-select-trigger${
                    svcOpen ? " is-open" : ""
                  }${formErrors.service ? " is-invalid" : ""}`}
                  aria-haspopup="listbox"
                  aria-expanded={svcOpen}
                  aria-labelledby="order-service-label order-service"
                  disabled={catalogLoading && !selected}
                  onClick={() => {
                    setCatOpen(false);
                    setSvcOpen((prev) => !prev);
                  }}
                >
                  {selected ? (
                    <span className="no-select-trigger-main">
                      <span className="no-service-id-badge">{selected.id}</span>
                      <span className="no-select-text">
                        - {selected.name} - {formatRatePer1k(selected.rate)} per 1000
                      </span>
                    </span>
                  ) : (
                    <span className="no-select-trigger-main">
                      <span className="no-select-text text-muted">
                        {catalogLoading
                          ? "Loading services…"
                          : "No services in this category"}
                      </span>
                    </span>
                  )}
                  <ChevronDownIcon
                    className={`no-select-chevron h-4 w-4${
                      svcOpen ? " rotate-180" : ""
                    }`}
                  />
                </button>

                {svcOpen ? (
                  <div
                    className="no-dropdown-menu"
                    role="listbox"
                    aria-labelledby="order-service-label"
                  >
                    {services.length > 6 ? (
                      <div className="no-dropdown-search">
                        <SearchIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                        <input
                          type="search"
                          placeholder="Filter services in this category…"
                          value={svcFilter}
                          onChange={(e) => setSvcFilter(e.target.value)}
                          autoFocus
                        />
                      </div>
                    ) : null}

                    {filteredServiceMenu.length === 0 ? (
                      <p className="no-dropdown-empty">
                        No services match your filter.
                      </p>
                    ) : (
                      <ul className="no-dropdown-list">
                        {filteredServiceMenu.map((svc) => {
                          const isSelected =
                            String(selected?.id) === String(svc.id);
                          return (
                            <li key={svc.id}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`no-dropdown-option no-service-option${
                                  isSelected ? " is-selected" : ""
                                }`}
                                onClick={() => handleSelectService(svc)}
                              >
                                <span className="no-service-option-top">
                                  <span className="no-service-id-badge">
                                    {svc.id}
                                  </span>
                                  <span className="no-service-option-name">
                                    {svc.name}
                                  </span>
                                </span>
                                <span className="no-service-option-meta">
                                  <span>
                                    Min {formatNumberSpaced(svc.min)} · Max{" "}
                                    {formatNumberSpaced(svc.max)}
                                  </span>
                                  <span className="no-service-option-badges">
                                    {svc.refill ? (
                                      <span className="no-mini-tag no-mini-tag-mint">
                                        Refill
                                      </span>
                                    ) : null}
                                    {svc.cancel ? (
                                      <span className="no-mini-tag">Cancel</span>
                                    ) : null}
                                    <span className="no-service-rate-tag">
                                      {formatRatePer1k(svc.rate)} per 1000
                                    </span>
                                  </span>
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ) : null}
                {formErrors.service ? (
                  <p className="pg-help pg-help-error" role="alert">
                    {formErrors.service}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Target Link */}
            <div className="pg-field">
              <label className="pg-label" htmlFor="order-link">
                Link
              </label>
              <input
                id="order-link"
                name="link"
                type="url"
                inputMode="url"
                className="pg-control"
                placeholder={linkPlaceholder}
                value={link}
                onChange={(e) => {
                  setLink(e.target.value);
                  if (formErrors.link || formErrors.submit) {
                    setFormErrors((prev) => ({
                      ...prev,
                      link: undefined,
                      submit: undefined,
                    }));
                  }
                }}
                aria-invalid={formErrors.link ? true : undefined}
                aria-describedby={formErrors.link ? "order-link-error" : undefined}
              />
              {formErrors.link ? (
                <p
                  className="pg-help pg-help-error"
                  id="order-link-error"
                  role="alert"
                >
                  {formErrors.link}
                </p>
              ) : null}
            </div>

            {/* Conditional Custom Comments field */}
            {isCustomComments ? (
              <div className="pg-field">
                <label className="pg-label" htmlFor="order-comments">
                  Comments <span className="pg-label-optional">(1 per line)</span>
                </label>
                <textarea
                  id="order-comments"
                  rows={4}
                  className="pg-control"
                  placeholder={"Great video!\nAwesome content!"}
                  value={comments}
                  onChange={(e) => {
                    setComments(e.target.value);
                    setFormErrors((prev) => ({ ...prev, comments: undefined }));
                  }}
                  aria-invalid={formErrors.comments ? true : undefined}
                />
                {formErrors.comments ? (
                  <p className="pg-help pg-help-error" role="alert">
                    {formErrors.comments}
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* Conditional Mentions usernames field */}
            {isMentions ? (
              <div className="pg-field">
                <label className="pg-label" htmlFor="order-usernames">
                  Usernames <span className="pg-label-optional">(1 per line)</span>
                </label>
                <textarea
                  id="order-usernames"
                  rows={3}
                  className="pg-control"
                  placeholder={"@creator_one\n@creator_two"}
                  value={usernames}
                  onChange={(e) => {
                    setUsernames(e.target.value);
                    setFormErrors((prev) => ({ ...prev, usernames: undefined }));
                  }}
                  aria-invalid={formErrors.usernames ? true : undefined}
                />
                {formErrors.usernames ? (
                  <p className="pg-help pg-help-error" role="alert">
                    {formErrors.usernames}
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* Conditional Poll answer field */}
            {isPoll ? (
              <div className="pg-field">
                <label className="pg-label" htmlFor="order-answer-number">
                  Answer number
                </label>
                <input
                  id="order-answer-number"
                  type="text"
                  inputMode="numeric"
                  className="pg-control"
                  placeholder="e.g. 1"
                  value={answerNumber}
                  onChange={(e) => {
                    setAnswerNumber(e.target.value.replace(/\D/g, ""));
                    setFormErrors((prev) => ({
                      ...prev,
                      answer_number: undefined,
                    }));
                  }}
                />
                {formErrors.answer_number ? (
                  <p className="pg-help pg-help-error" role="alert">
                    {formErrors.answer_number}
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* Quantity */}
            <div className="pg-field">
              <label className="pg-label" htmlFor="order-quantity">
                Quantity
              </label>
              <input
                id="order-quantity"
                name="quantity"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                className="pg-control"
                placeholder="Enter quantity"
                readOnly={isCustomComments}
                value={effectiveQuantityStr}
                onChange={(e) => {
                  if (isCustomComments) return;
                  setQuantity(e.target.value.replace(/\D/g, ""));
                  if (formErrors.quantity || formErrors.submit) {
                    setFormErrors((prev) => ({
                      ...prev,
                      quantity: undefined,
                      submit: undefined,
                    }));
                  }
                }}
                aria-invalid={
                  formErrors.quantity ||
                  (effectiveQuantityStr !== "" && selected && !withinRange)
                    ? true
                    : undefined
                }
                aria-describedby="order-quantity-meta"
              />
              <div className="no-qty-meta" id="order-quantity-meta">
                <span>
                  {selected
                    ? `Min: ${formatNumberSpaced(selected.min)} - Max: ${formatNumberSpaced(selected.max)}`
                    : "Min: — - Max: —"}
                </span>
                {selected && !isCustomComments ? (
                  <span className="no-qty-quick">
                    <button
                      type="button"
                      className="no-qty-quick-btn"
                      onClick={() => setQuantity(String(selected.min))}
                    >
                      Min
                    </button>
                    <button
                      type="button"
                      className="no-qty-quick-btn"
                      onClick={() => setQuantity(String(selected.max))}
                    >
                      Max
                    </button>
                  </span>
                ) : null}
              </div>
              {formErrors.quantity ||
              (effectiveQuantityStr !== "" && selected && !withinRange) ? (
                <p className="pg-help pg-help-error" role="alert">
                  {formErrors.quantity ||
                    `Allowed: ${formatNumberSpaced(selected.min)} – ${formatNumberSpaced(selected.max)}.`}
                </p>
              ) : null}
            </div>

            {/* Conditional Drip-feed fields */}
            {isDripFeed ? (
              <div className="no-drip-grid">
                <div className="pg-field">
                  <label className="pg-label" htmlFor="order-runs">
                    Runs
                  </label>
                  <input
                    id="order-runs"
                    type="text"
                    inputMode="numeric"
                    className="pg-control"
                    placeholder="e.g. 5"
                    value={runs}
                    onChange={(e) => {
                      setRuns(e.target.value.replace(/\D/g, ""));
                      setFormErrors((prev) => ({ ...prev, runs: undefined }));
                    }}
                  />
                  {formErrors.runs ? (
                    <p className="pg-help pg-help-error" role="alert">
                      {formErrors.runs}
                    </p>
                  ) : null}
                </div>
                <div className="pg-field">
                  <label className="pg-label" htmlFor="order-interval">
                    Interval (minutes)
                  </label>
                  <input
                    id="order-interval"
                    type="text"
                    inputMode="numeric"
                    className="pg-control"
                    placeholder="e.g. 60"
                    value={interval}
                    onChange={(e) => {
                      setIntervalVal(e.target.value.replace(/\D/g, ""));
                      setFormErrors((prev) => ({ ...prev, interval: undefined }));
                    }}
                  />
                  {formErrors.interval ? (
                    <p className="pg-help pg-help-error" role="alert">
                      {formErrors.interval}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* Average time (read-only display with info tooltip) */}
            <div className="pg-field">
              <div className="no-label-row">
                <label className="pg-label mb-0" htmlFor="order-average-time">
                  Average time
                </label>
                <span className="no-tooltip-wrap">
                  <button
                    type="button"
                    className="no-info-trigger"
                    aria-label="How average time is calculated"
                    aria-expanded={avgTipOpen}
                    onClick={() => setAvgTipOpen((prev) => !prev)}
                    onMouseEnter={() => setAvgTipOpen(true)}
                    onMouseLeave={() => setAvgTipOpen(false)}
                  >
                    <InfoCircleIcon className="h-3.5 w-3.5" />
                  </button>
                  {avgTipOpen ? (
                    <span className="no-tooltip" role="tooltip">
                      Estimated completion time based on recent completed
                      orders. Delivery times can vary by platform queue.
                    </span>
                  ) : null}
                </span>
              </div>
              <input
                id="order-average-time"
                type="text"
                readOnly
                tabIndex={-1}
                className="pg-control no-readonly-field"
                value={averageTimeText}
              />
            </div>

            {/* Charge (live server-quoted price) */}
            <div className="pg-field">
              <label className="pg-label" htmlFor="order-charge">
                Charge
              </label>
              <div className="no-charge-wrap" aria-live="polite">
                <input
                  id="order-charge"
                  type="text"
                  readOnly
                  tabIndex={-1}
                  className={`pg-control no-readonly-field no-charge-field${
                    activeQuote ? " has-quote" : ""
                  }`}
                  value={chargeDisplayValue}
                />
                {selected ? (
                  <span className="no-charge-rate-hint">
                    {formatRatePer1k(selected.rate)} / 1,000
                  </span>
                ) : null}
              </div>
              {activeQuoteError ? (
                <p className="pg-help pg-help-error" role="alert">
                  {activeQuoteError}
                </p>
              ) : null}
              {insufficient || formErrors.charge ? (
                <p className="pg-help pg-help-error" role="alert">
                  Not enough balance for this order.{" "}
                  <Link href="/dashboard/funds/" className="dash-link">
                    Add funds →
                  </Link>
                </p>
              ) : null}
            </div>

            {formErrors.submit ? (
              <p
                className="pg-status is-visible"
                data-tone="error"
                role="alert"
              >
                {formErrors.submit}
              </p>
            ) : null}

            <button
              type="submit"
              className="btn-primary no-submit-btn w-full"
              disabled={submitting || !selected || insufficient}
            >
              {submitting ? (
                <>
                  <span className="form-spinner" aria-hidden="true" />{" "}
                  Submitting…
                </>
              ) : (
                <>
                  Submit <ArrowIcon className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </section>

        {/* ── Right column: Service Details ── */}
        <aside
          className="no-panel no-details-aside premium-card"
          aria-labelledby="service-details-card-title"
        >
          <header className="no-panel-head">
            <div className="no-panel-head-left">
              <span className="no-panel-head-icon is-mint" aria-hidden="true">
                <InfoCircleIcon className="h-[18px] w-[18px]" />
              </span>
              <h2 id="service-details-card-title" className="no-panel-title">
                Service Details
              </h2>
            </div>
            <span className="no-panel-kicker">Review before ordering</span>
          </header>

          <div className="no-details-body">
            {selected ? (
              <div className="no-selected-summary">
                <div className="no-selected-summary-top">
                  <span className="no-service-id-badge">#{selected.id}</span>
                  <div className="no-selected-badges">
                    <span
                      className={`pg-badge ${
                        selected.refill ? "pg-badge-mint" : "pg-badge-slate"
                      }`}
                    >
                      {selected.refill ? "Refill" : "No Refill"}
                    </span>
                    {selected.cancel ? (
                      <span className="pg-badge pg-badge-lime">Cancel</span>
                    ) : null}
                  </div>
                </div>
                <p className="no-selected-title">{selected.name}</p>
                <div className="no-selected-metrics">
                  <div>
                    <span>Rate / 1K</span>
                    <strong>{formatRatePer1k(selected.rate)}</strong>
                  </div>
                  <div>
                    <span>Minimum</span>
                    <strong>{formatNumberSpaced(selected.min)}</strong>
                  </div>
                  <div>
                    <span>Maximum</span>
                    <strong>{formatNumberSpaced(selected.max)}</strong>
                  </div>
                </div>
              </div>
            ) : null}

            <div>
              <h3 className="no-details-section-label">Description</h3>
              <div className="no-description-box">
                {!selected ? (
                  <p className="no-description-empty">
                    {catalogLoading
                      ? "Loading service details…"
                      : "Select a category and service on the left to review its delivery notes, speed, and link format."}
                  </p>
                ) : (
                  <>
                    {serviceDetails.specs.length > 0 ? (
                      <dl className="no-spec-list">
                        {serviceDetails.specs.map((spec, idx) => (
                          <div key={`${spec.label}-${idx}`} className="no-spec-row">
                            <dt>{spec.label}:</dt>
                            <dd className="dash-break">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    {serviceDetails.rawLines.length > 0 ? (
                      <div className="no-raw-lines">
                        {serviceDetails.rawLines.map((line, idx) => (
                          <p key={idx}>{line}</p>
                        ))}
                      </div>
                    ) : null}

                    {serviceDetails.warnings.length > 0 ? (
                      <ul className="no-warning-list">
                        {serviceDetails.warnings.map((note, idx) => (
                          <li key={idx}>
                            <ShieldNoteIcon
                              tone="warn"
                              className="no-warning-icon h-4 w-4 shrink-0"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                )}
              </div>
            </div>

            <ul className="no-checklist-box" aria-label="Order checklist">
              <li>
                <span className="no-checklist-icon" aria-hidden="true">
                  <LinkChainIcon className="h-4 w-4" />
                </span>
                <span>Use a public, valid link</span>
              </li>
              <li>
                <span className="no-checklist-icon" aria-hidden="true">
                  <CheckBadgeIcon className="h-4 w-4" />
                </span>
                <span>Review minimum and maximum quantity</span>
              </li>
              <li>
                <span className="no-checklist-icon" aria-hidden="true">
                  <ShieldNoteIcon tone="ok" className="h-4 w-4" />
                </span>
                <span>Check service notes before submission</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* ── Order Placed Success Modal ─────────────────────────────────── */}
      <Modal
        open={Boolean(result)}
        title="Order placed"
        onClose={resetForNextOrder}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={resetForNextOrder}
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
          Order <strong className="text-lime">#{result?.id}</strong> is in the
          queue.
        </p>
        <dl className="dash-review">
          <div className="dash-review-row">
            <dt>Service</dt>
            <dd>{result?.service || selected?.name || `Service #${result?.service_id}`}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Quantity</dt>
            <dd>{result ? Number(result.quantity).toLocaleString("en-US") : "—"}</dd>
          </div>
          <div className="dash-review-row">
            <dt>Charge</dt>
            <dd className="dash-review-charge">
              {result ? formatMoney(result.charge, result.currency || currency) : "—"}
            </dd>
          </div>
        </dl>
      </Modal>

      {/* ── Giveaway & Community Rewards Modal ─────────────────────────── */}
      <Modal
        open={rewardsOpen}
        title="Giveaways & Rewards"
        onClose={() => setRewardsOpen(false)}
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setRewardsOpen(false)}
            >
              Close
            </button>
            {telegramHref ? (
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Join Telegram <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link
                href="/dashboard/tickets/"
                className="btn-primary"
                onClick={() => setRewardsOpen(false)}
              >
                Contact Support <span aria-hidden="true">↗</span>
              </Link>
            )}
          </>
        }
      >
        <p className="text-sm leading-relaxed text-[#cfe0d6] m-0">
          Stay connected with <strong className="text-white">{brandName}</strong>{" "}
          for community balance giveaways, seasonal deposit bonuses, and new
          service announcements.
        </p>
        <dl className="dash-review">
          <div className="dash-review-row">
            <dt>Channel drops</dt>
            <dd>Announced in our official updates channel</dd>
          </div>
          <div className="dash-review-row">
            <dt>Active members</dt>
            <dd>Eligible for promo credits &amp; tier perks</dd>
          </div>
          <div className="dash-review-row">
            <dt>Claim support</dt>
            <dd>Open a ticket anytime from Support</dd>
          </div>
        </dl>
      </Modal>
    </div>
  );
}
