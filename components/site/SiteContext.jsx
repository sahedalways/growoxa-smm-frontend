"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getSettingsSync, refreshSettings } from "../../lib/settings";

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    // Immediate sync read (from localStorage or memory) so the first paint
    // already carries the right brand instead of flashing a default.
    const sync = getSettingsSync();
    if (sync) {
      setSettings(sync);
      setLoading(false);
    }

    // Then always take the network value. Do NOT also call getSettings() here:
    // on a cache hit it starts a background refresh and resolves early with the
    // cached (possibly stale) value, so its .then lands *after* this one and
    // overwrites the fresh settings. That is what kept an admin's logo/footer
    // edit from showing up until localStorage expired an hour later.
    refreshSettings()
      .then((s) => {
        if (!cancelled) {
          setSettings(s);
          setLoading(false);
        }
      })
      .catch(() => {
        // Settings are decorative here: keep the cached/fallback values.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const brandName = settings?.site_name || "Growoxa";
  const brandLogo =
    settings?.site_logo || "/assets/growoxa-logo-transparent.png";
  const footerText =
    settings?.footer_text ||
    `© ${new Date().getFullYear()} ${brandName}. All rights reserved.`;
  const footerLogo = settings?.footer_logo || brandLogo;
  // Footer credit — Admin → Settings → Footer; these two defaults match what a
  // fresh install is seeded with, so the line survives an unreachable API.
  const footerCredit =
    settings?.footer_credit || "Designed & Developed by Enostation IT";
  const footerCreditUrl =
    settings?.footer_credit_url || "https://enostation.com";
  const supportEmail = settings?.support_email || "support@growoxa.com";
  // Contact details for the footer's contact column. Empty in the database
  // means the admin has not set that channel, so the footer leaves it out.
  const supportPhone = settings?.support_phone || "";
  const telegramUrl = settings?.telegram_url || "";
  const whatsappUrl = settings?.whatsapp_url || "";
  const companyName = settings?.company_name || "";
  const companyAddress = settings?.company_address || "";

  return (
    <SiteContext.Provider
      value={{
        settings,
        brandName,
        brandLogo,
        footerText,
        footerLogo,
        footerCredit,
        footerCreditUrl,
        supportEmail,
        supportPhone,
        telegramUrl,
        whatsappUrl,
        companyName,
        companyAddress,
        loading,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within a SiteProvider");
  }
  return ctx;
}
