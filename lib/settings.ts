"use client";

import { dashboardFetch } from "./client-api";

/**
 * Frontend settings cache.
 * - In-memory for the current session (fastest).
 * - localStorage for persistence across reloads (no flash of wrong brand).
 * - Background refresh on each load to pick up admin changes.
 */

type SiteSettings = {
  site_name: string;
  site_logo: string | null;
  site_logo_dark: string | null;
  support_email: string | null;
  support_phone: string | null;
  telegram_url: string | null;
  whatsapp_url: string | null;
  company_name: string | null;
  company_address: string | null;
  tax_id: string | null;
  default_meta_title: string | null;
  default_meta_description: string | null;
  footer_text: string | null;
  footer_logo: string | null;
  footer_credit: string | null;
  footer_credit_url: string | null;
};

const STORAGE_KEY = "pulsegrow:site-settings";
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

let memoryCache: SiteSettings | null = null;
let inflight: Promise<SiteSettings> | null = null;
// Monotonic stamp for the newest value we have published. React Strict Mode
// mounts the provider's effect twice in development, so a second caller can
// read getSettingsSync() in the same tick that the first refresh resolves.
// Without this the stale read lands last and re-renders the old brand.
let cacheVersion = 0;

function readFromStorage(): SiteSettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL_MS) return null;
    return data as SiteSettings;
  } catch {
    return null;
  }
}

function writeToStorage(data: SiteSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, ts: Date.now() }));
  } catch {
    // Ignore quota errors
  }
}

async function fetchFromApi(): Promise<SiteSettings> {
  const res = await dashboardFetch("/api/settings");
  return (res?.data ?? {}) as SiteSettings;
}

/**
 * Get settings — uses memory cache, then localStorage, then API.
 * Always triggers a background refresh so the next caller gets fresh data.
 */
export async function getSettings(): Promise<SiteSettings> {
  // 1. Memory cache (same tab, same session)
  if (memoryCache) return memoryCache;

  // 2. localStorage (survives reloads)
  const stored = readFromStorage();
  if (stored) {
    memoryCache = stored;
    // Fire-and-forget background refresh
    refreshInBackground();
    return stored;
  }

  // 3. API (first load or cache expired)
  return fetchAndCache();
}

/**
 * Force a fresh fetch and update both caches.
 */
export async function refreshSettings(): Promise<SiteSettings> {
  return fetchAndCache();
}

/** Internal: fetch → update memory + localStorage. */
async function fetchAndCache(): Promise<SiteSettings> {
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const data = await fetchFromApi();
      // Publish to the module cache before the (synchronous, but slower)
      // localStorage write, so getSettingsSync() in the same tick already
      // returns the fresh value rather than the previous one.
      memoryCache = data;
      cacheVersion += 1;
      writeToStorage(data);
      return data;
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}

/** Background refresh — does not block callers. */
function refreshInBackground(): void {
  if (inflight) return;
  inflight = (async () => {
    try {
      const data = await fetchFromApi();
      memoryCache = data;
      cacheVersion += 1;
      writeToStorage(data);
    } finally {
      inflight = null;
    }
  })();
}

/** Synchronous read for render-time use (may be stale). */
export function getSettingsSync(): SiteSettings | null {
  if (memoryCache) return memoryCache;
  return readFromStorage();
}

/** Clear all caches (e.g., on logout). */
export function clearSettingsCache(): void {
  memoryCache = null;
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}