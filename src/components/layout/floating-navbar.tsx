"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, Search, X } from "lucide-react";
import { useGlobalChrome } from "@/components/layout/smooth-scroll-provider";
import { useActiveSection } from "@/hooks/use-active-section";
import { PERSONAL_INFO, PORTFOLIO_ASSETS } from "@/data/portfolio";
import { NAV_ITEMS } from "@/lib/navigation";
import { MOTION_EASE, MOTION_SPRING, mobileMenuVariants } from "@/lib/motion";
import { cn, externalLinkProps } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function FloatingNavbar() {
  const { scrollToTarget, openCommandPalette } = useGlobalChrome();
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    if (isHomePage) {
      scrollToTarget(href);
    } else {
      router.push(`/${href}`);
    }
  };

  const hasResume = Boolean(PORTFOLIO_ASSETS.resumePdfUrl);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "pointer-events-auto mx-auto flex h-14 max-w-[75rem] items-center justify-between gap-3 rounded-full px-3 transition-all duration-300 sm:px-4",
          scrolled
            ? "border border-border bg-surface/95 shadow-[var(--shadow-soft)] backdrop-blur-xl"
            : "border border-white/90 bg-surface/85 shadow-[var(--shadow-xs)] backdrop-blur-lg",
        )}
      >
        {/* Minimal AP Monogram */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          aria-label={`${PERSONAL_INFO.name} — Home`}
          className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2 pl-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-brand font-display text-xs font-bold tracking-tight text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-ink sm:inline">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links with Animated Active Indicator */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHomePage && activeSection === item.id) ||
              (!isHomePage &&
                pathname.startsWith("/projects/") &&
                item.id === "projects");
            return (
              <li key={item.id}>
                <a
                  href={isHomePage ? item.href : `/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isActive
                      ? "text-accent"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={MOTION_SPRING}
                      className="absolute inset-0 -z-10 rounded-full border border-accent/15 bg-accent-soft/90"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface/90 px-3 text-xs font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle md:inline">
              Ctrl+K
            </kbd>
          </button>

          {hasResume && (
            <a
              href={PORTFOLIO_ASSETS.resumePdfUrl}
              {...externalLinkProps(PORTFOLIO_ASSETS.resumePdfUrl!)}
              className="hidden h-9 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-xs font-medium text-white shadow-[var(--shadow-glow-accent)] transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/90 text-ink transition-colors hover:border-border-strong lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Responsive Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="pointer-events-auto mx-auto mt-2.5 max-w-[75rem] rounded-3xl border border-border bg-surface/95 p-3 shadow-[var(--shadow-lift)] backdrop-blur-xl lg:hidden"
          >
            <ul className="grid gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent-soft text-accent"
                          : "text-ink-secondary hover:bg-surface-subtle hover:text-ink",
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {hasResume && (
              <div className="mt-2 border-t border-border pt-2">
                <a
                  href={PORTFOLIO_ASSETS.resumePdfUrl}
                  {...externalLinkProps(PORTFOLIO_ASSETS.resumePdfUrl!)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-brand text-sm font-medium text-white"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
