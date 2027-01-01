import Image from "next/image";
import {
  ArrowUpRight,
  Cpu,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeader } from "@/components/ui/section-header";
import {
  ParallaxLayer,
  TwoWayReveal,
} from "@/components/interactive/reveal-on-scroll";
import {
  ABOUT_CONTENT,
  PERSONAL_INFO,
  PORTFOLIO_ASSETS,
} from "@/data/portfolio";
import { externalLinkProps } from "@/lib/utils";

const PILLAR_ICONS = [Cpu, Eye, Layers] as const;

export function AboutSection() {
  const hasPortrait = Boolean(PORTFOLIO_ASSETS.profileImage);
  const hasResume = Boolean(PORTFOLIO_ASSETS.resumePdfUrl);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-24 h-80 w-80 rounded-full bg-highlight/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-accent-soft/80 blur-3xl"
      />

      <div className="container-page relative">
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Portrait Column */}
          {hasPortrait && (
            <div className="mx-auto w-full max-w-[380px] min-w-0 lg:col-span-5 lg:mx-0 lg:max-w-none">
              <ParallaxLayer offset={24} className="relative">
                {/* Soft offset architectural backing frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[2rem] border border-accent/20 bg-gradient-brand-soft opacity-75 sm:-right-4 sm:-bottom-4"
                />

                <TwoWayReveal variant="clip" start="top 88%" end="top 52%">
                  <div className="group relative overflow-hidden rounded-[2rem] border border-white/90 bg-surface p-2.5 shadow-[var(--shadow-lift)]">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-surface-subtle">
                      <Image
                        src={PORTFOLIO_ASSETS.profileImage!}
                        alt={`${PERSONAL_INFO.name} — professional studio portrait`}
                        width={1136}
                        height={1384}
                        sizes="(max-width: 1024px) 90vw, 420px"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Subtle editorial identity caption bar */}
                    <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
                      <div>
                        <p className="font-display text-sm font-semibold text-ink">
                          {PERSONAL_INFO.name}
                        </p>
                        <p className="font-mono text-[11px] text-ink-muted">
                          B.Tech. AI &amp; DS · DMCE
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
                        <MapPin className="h-3 w-3 text-accent" />
                        Mumbai
                      </span>
                    </div>
                  </div>
                </TwoWayReveal>
              </ParallaxLayer>
            </div>
          )}

          {/* Narrative Column */}
          <div
            className={
              hasPortrait
                ? "min-w-0 space-y-7 lg:col-span-7"
                : "min-w-0 space-y-7 lg:col-span-12"
            }
          >
            <TwoWayReveal variant="fade-up" className="space-y-4">
              <SectionHeader
                eyebrow={ABOUT_CONTENT.eyebrow}
                title={ABOUT_CONTENT.headline}
              />
              <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </TwoWayReveal>

            {/* Academic & Current Focus Callouts */}
            <TwoWayReveal
              variant="fade-up"
              y={20}
              className="grid gap-4 sm:grid-cols-2"
            >
              <GlassCard variant="surface" padding="md" className="space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono-meta text-[11px] font-medium uppercase">
                    Academic Foundation
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {ABOUT_CONTENT.academicNote}
                </p>
              </GlassCard>

              <GlassCard variant="glass" padding="md" className="space-y-2">
                <div className="flex items-center gap-2 text-accent-secondary">
                  <Cpu className="h-4 w-4" />
                  <span className="font-mono-meta text-[11px] font-medium uppercase">
                    Current Focus
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {ABOUT_CONTENT.currentFocus}
                </p>
              </GlassCard>
            </TwoWayReveal>

            {/* Engineering Focus Pillars */}
            <TwoWayReveal
              variant="fade-up"
              y={18}
              className="grid gap-3 sm:grid-cols-3"
            >
              {ABOUT_CONTENT.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-border bg-surface/90 p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-soft)]"
                  >
                    <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </TwoWayReveal>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {hasResume && (
                <Button variant="primary" size="md" asChild>
                  <a
                    href={PORTFOLIO_ASSETS.resumePdfUrl}
                    {...externalLinkProps(PORTFOLIO_ASSETS.resumePdfUrl!)}
                  >
                    <FileText className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </Button>
              )}
              <Button variant="secondary" size="md" asChild>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  {...externalLinkProps(PERSONAL_INFO.githubUrl)}
                >
                  <span>Explore GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
                </a>
              </Button>
              <Button variant="ghost" size="md" asChild>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  {...externalLinkProps(PERSONAL_INFO.linkedinUrl)}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
