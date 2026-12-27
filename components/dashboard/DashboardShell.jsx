"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { dashboardFetch, formatMoney } from "../../lib/client-api";
import { getSettingsSync, clearSettingsCache } from "../../lib/settings";
import { NEW_ORDER_ENABLED } from "../../lib/new-order";
import { useSite } from "../site/SiteContext";
import {
  CartIcon,
  CloseIcon,
  DepositIcon,
  HomeIcon,
  ListIcon,
  LogoutIcon,
  MenuIcon,
  SettingsIcon,
  TicketIcon,
  TransactionsIcon,
  WalletIcon,
} from "./icons";
import Modal from "./Modal";

const NAV_ITEMS = [
  { href: "/dashboard/", label: "Overview", icon: HomeIcon, exact: true },
  { href: "/dashboard/new-order/", label: "New order", icon: CartIcon },
  { href: "/dashboard/services/", label: "Services", icon: ListIcon },
  { href: "/dashboard/orders/", label: "Orders", icon: TransactionsIcon },
  { href: "/dashboard/funds/", label: "Add funds", icon: WalletIcon },
  { href: "/dashboard/deposits/", label: "Deposits", icon: DepositIcon },
  {
    href: "/dashboard/transactions/",
    label: "Transactions",
    icon: TransactionsIcon,
  },
  { href: "/dashboard/tickets/", label: "Support", icon: TicketIcon },
  { href: "/dashboard/account/", label: "Account", icon: SettingsIcon },
];

const FALLBACK_USERNAME = "unknown";

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [siteSettings, setSiteSettings] = useState(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const loadUser = useCallback(() => {
    dashboardFetch("/api/auth/me/")
      .then((result) => setUser(result?.data ?? null))
      .catch(() => {
        // A 401 already redirects to login inside dashboardFetch.
      });
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useEffect(() => {
    window.addEventListener("dash:user-updated", loadUser);
    return () => window.removeEventListener("dash:user-updated", loadUser);
  }, [loadUser]);

  const [notice, setNotice] = useState(null);
  useEffect(() => {
    const onNotice = (event) => {
      const { tone, message } = event.detail || {};
      if (!message) return;
      setNotice({
        tone: tone === "error" ? "error" : "success",
        message: String(message),
      });
    };
    window.addEventListener("dash:notice", onNotice);
    return () => window.removeEventListener("dash:notice", onNotice);
  }, []);

  const logout = useCallback(async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await dashboardFetch("/api/auth/logout/", { method: "POST" });
    } catch {
      // Cookie clearing happens in the handler regardless; keep moving.
    }
    clearSettingsCache();
    router.replace("/login/");
    router.refresh();
  }, [loggingOut, router]);

  const {
    brandName,
    brandLogo,
    footerText,
    footerCredit,
    footerCreditUrl,
  } = useSite();

  const nav = (
    <div className="dash-nav">
      <Link
        href="/dashboard/"
        className="dash-brand"
        aria-label={`${brandName} dashboard home`}
      >
        <Image
          src={brandLogo}
          alt={brandName}
          className="dash-brand-logo"
          width={1271}
          height={291}
          quality={90}
          priority
        />
      </Link>

      <nav className="dash-nav-list" aria-label="Dashboard">
        {NAV_ITEMS.map(({ href, label, icon: ItemIcon, exact }) => {
          const active =
            exact
              ? pathname === href
              : pathname === href || pathname.startsWith(href.replace(/\/$/, ""));
          /* When ordering is paused (NEW_ORDER_ENABLED = false), the New order
           * entry stays visible but disabled instead of navigating to the form. */
          const disabled = href === "/dashboard/new-order/" && !NEW_ORDER_ENABLED;
          const labelNode = (
            <>
              <ItemIcon className="h-[20px] w-[20px]" />
              <span
                className="dash-nav-link-label"
                aria-hidden={sidebarCollapsed}
              >
                {label}
              </span>
            </>
          );

          if (disabled) {
            return (
              <button
                key={href}
                type="button"
                disabled
                className="dash-nav-link is-disabled"
                aria-label={sidebarCollapsed ? label : undefined}
                title={sidebarCollapsed ? `${label} (temporarily disabled)` : "New orders are temporarily disabled"}
              >
                {labelNode}
              </button>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              className={`dash-nav-link${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
              aria-label={sidebarCollapsed ? label : undefined}
              title={sidebarCollapsed ? label : undefined}
            >
              {labelNode}
            </Link>
          );
        })}
      </nav>

      <div className="dash-nav-footer">
        {user ? (
          <div className="dash-user">
            <span className="dash-user-avatar" aria-hidden="true">
              {(user.username?.trim() || FALLBACK_USERNAME).charAt(0).toUpperCase()}
            </span>
            <div className="dash-user-meta">
              <span className="dash-user-name">{user.username?.trim() || FALLBACK_USERNAME}</span>
              <span className="dash-user-balance">
                {user.tier ? <span className="dash-user-tier">{user.tier}</span> : null}
              </span>
            </div>
          </div>
        ) : (
          <div className="dash-user dash-user-skeleton" aria-hidden="true">
            <span className="dash-user-avatar" />
            <div className="dash-user-meta">
              <span className="dash-user-name">&nbsp;</span>
              <span className="dash-user-balance">&nbsp;</span>
            </div>
          </div>
        )}
        <button
          type="button"
          className="dash-logout"
          onClick={logout}
          disabled={loggingOut}
        >
          <LogoutIcon className="h-[20px] w-[20px]" />
          <span>{loggingOut ? "Signing out…" : "Log out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="dash-shell">
      <aside className={`dash-sidebar${sidebarCollapsed ? " is-collapsed" : ""}`}>
        {nav}
        <button
          type="button"
          className="dash-sidebar-toggle"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-4 w-4 transition-transform duration-300${sidebarCollapsed ? " rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      </aside>

      {menuOpen ? (
        <div
          className="dash-mobile-overlay"
          role="presentation"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}
      <aside
        className={`dash-sidebar dash-sidebar-mobile${menuOpen ? " is-open" : ""}`}
      >
        <button
          type="button"
          className="dash-mobile-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <CloseIcon />
        </button>
        {nav}
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <button
            type="button"
            className="dash-mobile-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
          <div className="dash-topbar-right">
            <Link
              href="/dashboard/funds/"
              className="dash-balance-chip"
              aria-label={
                user
                  ? `Available balance ${formatMoney(user.balance, user.currency)} — add funds`
                  : "Available balance — add funds"
              }
            >
              <span className="dash-balance-chip-text">
                <span className="dash-balance-chip-label">Available balance</span>
                <span className="dash-balance-chip-amount">
                  {user ? formatMoney(user.balance, user.currency) : "…"}
                </span>
              </span>
              <span className="dash-balance-chip-plus" aria-hidden="true">
                +
              </span>
            </Link>
          </div>
        </header>
        <main className={`dash-content${pathname.startsWith("/dashboard/orders") ? " dash-content-orders" : ""}`}>
          {children}
        </main>
        <footer className="dash-footer">
          <div className="dash-footer-inner">
            <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-1">
              <p className="dash-footer-copy m-0">{footerText}</p>
              <p className="dash-footer-dev m-0">
                <a
                  href={footerCreditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {footerCredit}
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>

      <Modal
        open={Boolean(notice)}
        title={notice?.tone === "error" ? "Something went wrong" : "Success"}
        onClose={() => setNotice(null)}
        footer={
          <button
            type="button"
            className="btn-primary"
            onClick={() => setNotice(null)}
          >
            OK
          </button>
        }
      >
        <div
          className={`dash-notice dash-notice-${notice?.tone === "error" ? "error" : "success"}`}
        >
          <span className="dash-notice-icon" aria-hidden="true">
            {notice?.tone === "error" ? "!" : "✓"}
          </span>
          <p className="dash-notice-text">{notice?.message}</p>
        </div>
      </Modal>
    </div>
  );
}
