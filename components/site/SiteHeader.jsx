"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogoLink } from "./BrandLogo";
import { useSite } from "./SiteContext";

export function SiteHeader() {
  const { brandName } = useSite();
  const pathname = usePathname();

  const isCurrent = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href);
  };

  return (
    <header className="site-header sticky top-0 z-50">
      <nav
        className="nav-inner site-container flex items-center justify-between"
        aria-label="Main navigation"
      >
        <BrandLogoLink />
        <div className="hidden items-center gap-8 text-[13px] font-medium text-slate-300 nav:flex">
          <Link
            className="nav-link transition"
            href="/"
            aria-current={isCurrent("/") ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            className="nav-link transition"
            href="/about/"
            aria-current={isCurrent("/about/") ? "page" : undefined}
          >
            About
          </Link>
          <Link
            className="nav-link transition hidden lg:inline"
            href="/how-it-works/"
            aria-current={isCurrent("/how-it-works/") ? "page" : undefined}
          >
            How it works
          </Link>
          <Link
            className="nav-link transition"
            href="/services/"
            aria-current={isCurrent("/services/") ? "page" : undefined}
          >
            Services
          </Link>
          <Link
            className="nav-link transition"
            href="/api/"
            aria-current={isCurrent("/api/") ? "page" : undefined}
          >
            API
          </Link>
          <Link
            className="nav-link transition"
            href="/blog/"
            aria-current={isCurrent("/blog/") ? "page" : undefined}
          >
            Blog
          </Link>
          <Link
            className="nav-link transition"
            href="/contact/"
            aria-current={isCurrent("/contact/") ? "page" : undefined}
          >
            Contact
          </Link>
        </div>
        <div className="hidden items-center gap-3 nav:flex">
          <Link
            href="/login/"
            className="px-3 py-2 text-[13px] font-semibold text-slate-200 transition"
          >
            Log in
          </Link>
          <Link
            href="/register/"
            className="btn-primary min-h-10 rounded-lg px-4 text-[13px]"
          >
            Sign up <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <button
          id="menu-toggle"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white nav:hidden"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <svg
            id="menu-open-icon"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <svg
            id="menu-close-icon"
            viewBox="0 0 24 24"
            className="hidden h-5 w-5"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </nav>
      <div
        id="mobile-menu"
        className="mobile-menu site-container pb-4 nav:hidden"
        hidden
      >
        <div className="grid gap-1 rounded-2xl border border-white/10 bg-[#0c1912] p-3 shadow-card">
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/"
            aria-current={isCurrent("/") ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/about/"
            aria-current={isCurrent("/about/") ? "page" : undefined}
          >
            About
          </Link>
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/how-it-works/"
            aria-current={isCurrent("/how-it-works/") ? "page" : undefined}
          >
            How it works
          </Link>
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/services/"
            aria-current={isCurrent("/services/") ? "page" : undefined}
          >
            Services
          </Link>
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/api/"
            aria-current={isCurrent("/api/") ? "page" : undefined}
          >
            API
          </Link>
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/blog/"
            aria-current={isCurrent("/blog/") ? "page" : undefined}
          >
            Blog
          </Link>
          <Link
            className="nav-link rounded-lg px-3 py-2.5 text-sm text-slate-200"
            href="/contact/"
            aria-current={isCurrent("/contact/") ? "page" : undefined}
          >
            Contact
          </Link>
          <div className="mt-1 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            <Link
              href="/login/"
              className="btn-secondary min-h-10 rounded-lg px-3 text-xs"
            >
              Log in
            </Link>
            <Link
              href="/register/"
              className="btn-primary min-h-10 rounded-lg px-3 text-xs"
            >
              Sign up <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
