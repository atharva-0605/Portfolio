import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/data/portfolio";
import { NAV_ITEMS } from "@/lib/navigation";
import { externalLinkProps } from "@/lib/utils";

const COPYRIGHT_YEAR = 2027;

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/90 backdrop-blur-sm">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand font-display text-xs font-bold tracking-tight text-white shadow-xs">
              {PERSONAL_INFO.initials}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-ink">
                {PERSONAL_INFO.name}
              </p>
              <p className="font-mono-meta text-[11px] uppercase text-ink-muted">
                {PERSONAL_INFO.concept}
              </p>
            </div>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ink-muted">
            AI &amp; Data Science undergraduate building applied AI, computer
            vision, and dependable full-stack software systems.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`/${item.href}`}
              className="text-sm text-ink-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              {...externalLinkProps(link.href)}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-surface px-3.5 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-accent"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-4 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>
            © {COPYRIGHT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-subtle">Mumbai, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}
