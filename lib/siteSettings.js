import { apiFetch } from "./server-api";

/**
 * The public site settings, read on the server.
 *
 * The legal and contact pages are server components, so they cannot read the
 * client-side settings cache. This fetches the same values from the panel.
 */
export async function getSiteSettings() {
  try {
    const result = await apiFetch("/api/settings");
    return result?.data ?? {};
  } catch {
    // The panel being unreachable must not take a legal page down.
    return {};
  }
}

/**
 * The values the legal pages share, each with a sensible default.
 *
 * Every one of them is a fact about the business rather than a design choice,
 * so they live in Admin → Settings and are read from there. The defaults are
 * here only so a page never renders an empty sentence when a setting has
 * never been filled in.
 */
export async function getLegalSettings() {
  const s = await getSiteSettings();

  return {
    supportEmail: s.support_email || "support@growoxa.com",
    supportPhone: s.support_phone || "",

    companyName: s.company_name || "Growoxa",
    companyAddress: s.company_address || "",

    effectiveDate: s.legal_effective_date || "October 30, 2026",
    lastUpdated: s.legal_last_updated || "October 30, 2026",
    minimumAge: s.minimum_age || "18",
    paymentProviders: s.payment_providers || "",
    governingLaw: s.governing_law || "",
    governingCity: s.governing_city || "",
    consumerInformation: s.consumer_information || "",

    analyticsTools: s.analytics_tools || "",
    cookieBanner: s.cookie_banner || "",
    dataSharingProviders: s.data_sharing_providers || "",
    dataProcessing: s.data_processing || "",
    retentionPeriods: s.retention_periods || "",
    privacyLaws: s.privacy_laws || "",
    privacyCountries: s.privacy_countries || "",

    refundRequestWindow: s.refund_request_window || "",
    refundOriginalMethod: s.refund_original_method || "",
    refundResponseTime: s.refund_response_time || "",
    refundProviderTimes: s.refund_provider_times || "",
  };
}
