"use client";

import Image from "next/image";
import Link from "next/link";
import { useSite } from "./SiteContext";

/**
 * The brand mark used in every header and footer. `src` and `alt` come from the
 * backend settings (Admin → Settings → Branding) via SiteContext, so an admin
 * logo change reaches the marketing pages, the auth pages and the dashboard
 * without a redeploy. Falls back to the bundled wordmark while settings load or
 * if the API is unreachable.
 *
 * Rendered as a client component so the server-rendered marketing pages can
 * keep their fast static shell and still pick the logo up client-side.
 */
export function BrandLogo({ variant = "header", className = "h-9" }) {
  const { brandName, brandLogo, footerLogo } = useSite();

  return (
    <Image
      src={variant === "footer" ? footerLogo : brandLogo}
      alt={brandName}
      className={className}
      style={{ width: "auto", height: "2.25rem" }}
      width={1271}
      height={291}
      quality={90}
      loading="eager"
    />
  );
}

/**
 * The logo wrapped in its home link, for the inline headers and footers on the
 * marketing pages. Keeps the link's accessible name in step with the admin's
 * site name instead of the baked-in "Growoxa home".
 */
export function BrandLogoLink({ variant = "header", className = "flex items-center gap-2.5" }) {
  const { brandName } = useSite();

  return (
    <Link href="/" className={className} aria-label={`${brandName} home`}>
      <BrandLogo variant={variant} />
    </Link>
  );
}
