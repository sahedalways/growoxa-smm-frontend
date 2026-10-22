"use client";

import Link from "next/link";
import Image from "next/image";
import { useSite } from "./SiteContext";

export function SiteHeader() {
  const { brandName, brandLogo, loading } = useSite();

  return (
    <header className="site-header sticky top-0 z-50">
      <nav
        className="nav-inner site-container flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${brandName} home`}
        >
          <Image
            src={brandLogo}
            alt={brandName}
            className="h-9"
            style={{ width: "auto", height: "2.25rem" }}
            width={1271}
            height={291}
            quality={90}
            loading="eager"
          />
        </Link>
        <div className="hidden items-center gap-8 text-[13px] font-medium text-slate-300 nav:flex">
          <Link className="nav-link transition" href="/">
            Home
          </Link>
          <Link className="nav-link transition" href="/about/">
            About
          </Link>
          <Link className="nav-link transition" href="/services/">
            Services
          </Link>
          <Link className="nav-link transition" href="/api/">
            API
          </Link>
          <Link className="nav-link transition" href="/blog/">
            Blog
          </Link>
          <Link className="nav-link transition" href="/contact/">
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
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 7h16M4 12h16M4 17h16"
            />
          </svg>
        </button>
      </nav>
      <div
        id="mobile-menu"
        className="mobile-menu nav:hidden fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-night border-l border-white/10 p-6 transform transition-transform duration-300 ease-out"
        aria-hidden="true"
        role="dialog"
        aria-label="Mobile menu"
      >
        <button
          id="menu-close"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white"
          aria-label="Close menu"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <nav className="mt-10 flex flex-col gap-4" aria-label="Mobile navigation">
          <Link className="px-3 py-3 text-[15px] font-medium text-white transition rounded-xl border border-white/10 hover:border-mint/50" href="/">
            Home
          </Link>
          <Link className="px-3 py-3 text-[15px] font-medium text-white transition rounded-xl border border-white/10 hover:border-mint/50" href="/about/">
            About
          </Link>
          <Link className="px-3 py-3 text-[15px] font-medium text-white transition rounded-xl border border-white/10 hover:border-mint/50" href="/services/">
            Services
          </Link>
          <Link className="px-3 py-3 text-[15px] font-medium text-white transition rounded-xl border border-white/10 hover:border-mint/50" href="/api/">
            API
          </Link>
          <Link className="px-3 py-3 text-[15px] font-medium text-white transition rounded-xl border border-white/10 hover:border-mint/50" href="/blog/">
            Blog
          </Link>
          <Link className="px-3 py-3 text-[15px] font-medium text-white transition rounded-xl border border-white/10 hover:border-mint/50" href="/contact/">
            Contact
          </Link>
        </nav>
        <div className="mt-10 flex flex-col gap-3">
          <Link className="px-3 py-3 text-[15px] font-medium text-slate-300 transition rounded-xl border border-white/10 hover:border-mint/50" href="/login/">
            Log in
          </Link>
          <Link className="btn-primary min-h-11 rounded-lg px-4 text-[15px] text-center" href="/register/">
            Sign up <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div
        id="mobile-overlay"
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm nav:hidden"
        aria-hidden="true"
      />
    </header>
  );
}