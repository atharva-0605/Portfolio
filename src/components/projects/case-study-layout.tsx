"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GlassCard } from "@/components/ui/glass-card";
import { TechPill } from "@/components/ui/tech-pill";
import { TwoWayReveal } from "@/components/interactive/reveal-on-scroll";
import type { ProjectItem } from "@/data/projects";
import { cn, externalLinkProps } from "@/lib/utils";

interface CaseStudyLayoutProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function CaseStudyLayout({
  project,
  prevProject,
  nextProject,
}: CaseStudyLayoutProps) {
  const primaryIndex = Math.max(
    0,
    project.screenshots.findIndex((shot) => shot.isPrimary),
  );
  const [activeShotIndex, setActiveShotIndex] = React.useState(primaryIndex);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const activeShot =
    project.screenshots[activeShotIndex] ?? project.screenshots[0];

  const goPrevShot = React.useCallback(() => {
    setActiveShotIndex(
      (prev) =>
        (prev - 1 + project.screenshots.length) % project.screenshots.length,
    );
  }, [project.screenshots.length]);

  const goNextShot = React.useCallback(() => {
    setActiveShotIndex((prev) => (prev + 1) % project.screenshots.length);
  }, [project.screenshots.length]);

  React.useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrevShot();
      if (event.key === "ArrowRight") goNextShot();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, goPrevShot, goNextShot]);

  return (
    <main
      id="main-content"
      className="relative flex-1 bg-background pt-28 pb-20 text-foreground sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-65"
        style={{
          backgroundImage: `radial-gradient(60% 60% at 50% 25%, ${project.accentSoft} 0%, rgba(248, 250, 252, 0) 72%)`,
        }}
      />

      <article className="container-page relative space-y-14">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-ink-secondary shadow-xs transition-colors hover:border-border-strong hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio Projects</span>
          </Link>

          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
            style={{
              color: project.accentColor,
              backgroundColor: project.accentSoft,
              borderColor: project.accentBorder,
            }}
          >
            Case Study · {project.domain}
          </span>
        </div>

        {/* Hero Header */}
        <header className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="font-display text-xl font-medium text-ink-secondary sm:text-2xl">
              {project.subtitle}
            </p>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              {project.caseStudy.overview}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <Button
                variant="default"
                size="lg"
                asChild
                style={{ backgroundColor: project.accentColor }}
                className="text-white hover:brightness-110"
              >
                <a
                  href={project.liveUrl}
                  {...externalLinkProps(project.liveUrl)}
                >
                  <span>{project.liveLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            )}
            <Button variant="secondary" size="lg" asChild>
              <a
                href={project.githubUrl}
                {...externalLinkProps(project.githubUrl)}
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
              </a>
            </Button>
          </div>

          {project.metrics.length > 0 && (
            <div className="grid gap-4 sm:max-w-xl">
              {project.metrics.map((metric) => (
                <div
                  key={`${project.slug}-${metric.label}`}
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: project.accentSoft,
                    borderColor: project.accentBorder,
                  }}
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span
                      className="font-display text-3xl font-bold tracking-tight"
                      style={{ color: project.accentColor }}
                    >
                      {metric.value}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {metric.label}
                    </span>
                    <span className="w-full text-xs text-ink-muted">
                      {metric.qualification}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </header>

        {/* Interactive Genuine Screenshot Gallery */}
        <section aria-label={`${project.title} screenshot gallery`} className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow-soft)]">
            <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
              <span className="font-mono text-xs text-ink-muted">
                {activeShot?.label} · {activeShotIndex + 1} / {project.screenshots.length}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setLightboxOpen(true)}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Expand</span>
              </Button>
            </div>

            {activeShot && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand ${activeShot.label} screenshot`}
                className="block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-surface-subtle"
              >
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  width={activeShot.width}
                  height={activeShot.height}
                  priority
                  sizes="(max-width: 1200px) 95vw, 1140px"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={`${project.title} gallery thumbnails`}
            className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6"
          >
            {project.screenshots.map((shot, idx) => {
              const isSelected = idx === activeShotIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={shot.label}
                  onClick={() => setActiveShotIndex(idx)}
                  className={cn(
                    "space-y-1.5 rounded-xl border-2 bg-surface p-1 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer",
                    isSelected
                      ? "shadow-xs"
                      : "border-border opacity-75 hover:opacity-100 hover:border-border-strong",
                  )}
                  style={
                    isSelected
                      ? { borderColor: project.accentColor }
                      : undefined
                  }
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-lg bg-surface-subtle">
                    <Image
                      src={shot.src}
                      alt=""
                      width={shot.width}
                      height={shot.height}
                      sizes="180px"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="truncate px-1 pb-0.5 text-[11px] font-medium text-ink-secondary">
                    {shot.label}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Problem & Solution */}
        <TwoWayReveal variant="fade-up" className="grid gap-6 md:grid-cols-2">
          <GlassCard variant="surface" padding="lg" className="space-y-3 rounded-3xl">
            <p className="font-mono-meta text-xs uppercase text-ink-muted">
              Problem Statement
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">
              What needed solving
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.caseStudy.problemStatement}
            </p>
          </GlassCard>

          <GlassCard variant="glass" padding="lg" className="space-y-3 rounded-3xl">
            <p
              className="font-mono-meta text-xs uppercase"
              style={{ color: project.accentColor }}
            >
              Proposed Solution
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">
              How it was engineered
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.caseStudy.solutionSummary}
            </p>
          </GlassCard>
        </TwoWayReveal>

        {/* Verified System Architecture & Workflow */}
        <section aria-labelledby="architecture-heading" className="space-y-6">
          <div className="space-y-2">
            <p
              className="font-mono-meta text-xs uppercase"
              style={{ color: project.accentColor }}
            >
              System Architecture
            </p>
            <h2
              id="architecture-heading"
              className="font-display text-3xl font-bold tracking-tight text-ink"
            >
              Verified workflow stages
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {project.caseStudy.architecture.map((stage) => (
              <GlassCard
                key={stage.step}
                variant="surface"
                padding="md"
                className="space-y-2.5 rounded-2xl"
              >
                <span
                  className="inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                  style={{
                    backgroundColor: project.accentSoft,
                    color: project.accentColor,
                  }}
                >
                  Step {stage.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {stage.detail}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Engineering Decisions, Features, Limitations & Stack */}
        <div className="grid gap-6 lg:grid-cols-12">
          <GlassCard
            variant="surface"
            padding="lg"
            className="space-y-4 rounded-3xl lg:col-span-7"
          >
            <h2 className="font-display text-2xl font-semibold text-ink">
              Key Engineering Decisions &amp; Functionality
            </h2>
            <ul className="space-y-3 text-sm text-ink-secondary sm:text-[0.95rem]">
              {[...project.caseStudy.engineeringDecisions, ...project.features].map(
                (point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accentColor }}
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ),
              )}
            </ul>
          </GlassCard>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <GlassCard
              variant="surface"
              padding="lg"
              className="space-y-4 rounded-3xl"
            >
              <h2 className="font-display text-xl font-semibold text-ink">
                Verified Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <TechPill key={tech} label={tech} />
                ))}
              </div>
            </GlassCard>

            <GlassCard
              variant="surface"
              padding="lg"
              className="space-y-3 rounded-3xl border-amber-200/80 bg-amber-50/40"
            >
              <div className="flex items-center gap-2 text-amber-800">
                <AlertTriangle className="h-4 w-4" />
                <h2 className="font-display text-lg font-semibold">
                  Limitations &amp; Qualifications
                </h2>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-ink-secondary">
                {project.caseStudy.limitations.map((limit) => (
                  <li key={limit} className="list-inside list-disc">
                    {limit}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>

        {/* Previous / Next Case-Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="surface-card-interactive group flex flex-col gap-1.5 rounded-2xl p-5"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous Project
            </span>
            <span className="font-display text-xl font-semibold text-ink group-hover:text-accent">
              {prevProject.title}
            </span>
            <span className="text-xs text-ink-muted">
              {prevProject.subtitle}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="surface-card-interactive group flex flex-col items-end gap-1.5 rounded-2xl p-5 text-right"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="font-display text-xl font-semibold text-ink group-hover:text-accent">
              {nextProject.title}
            </span>
            <span className="text-xs text-ink-muted">
              {nextProject.subtitle}
            </span>
          </Link>
        </nav>
      </article>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl gap-3 p-4 sm:p-6">
          <DialogHeader className="pr-8">
            <DialogTitle>
              {project.title} · {activeShot?.label} ({activeShotIndex + 1}/
              {project.screenshots.length})
            </DialogTitle>
            <DialogDescription>{activeShot?.alt}</DialogDescription>
          </DialogHeader>

          {activeShot && (
            <div className="overflow-hidden rounded-xl border border-border bg-surface-subtle">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  width={activeShot.width}
                  height={activeShot.height}
                  sizes="95vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-border bg-surface px-3 py-2">
                <Button type="button" variant="ghost" size="sm" onClick={goPrevShot}>
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Button>
                <span className="font-mono text-[11px] text-ink-subtle">
                  Use ← / → arrow keys
                </span>
                <Button type="button" variant="ghost" size="sm" onClick={goNextShot}>
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
