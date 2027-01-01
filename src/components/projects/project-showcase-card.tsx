"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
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
import { TechPill } from "@/components/ui/tech-pill";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import type { ProjectItem } from "@/data/projects";
import { MOTION_EASE } from "@/lib/motion";
import { cn, externalLinkProps } from "@/lib/utils";

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectShowcaseCard({
  project,
  index,
}: ProjectShowcaseCardProps) {
  const reducedMotion = useReducedMotionPref();
  const primaryIndex = Math.max(
    0,
    project.screenshots.findIndex((shot) => shot.isPrimary),
  );
  const [activeShotIndex, setActiveShotIndex] = React.useState(primaryIndex);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const activeShot =
    project.screenshots[activeShotIndex] ?? project.screenshots[0];
  const isReversed = index % 2 === 1;
  const orderNumber = String(index + 1).padStart(2, "0");

  // Subtle 3D tilt on desktop fine pointers only
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 180, damping: 24, mass: 0.6 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 180, damping: 24, mass: 0.6 });
  const rotateX = useTransform(tiltY, [-0.5, 0.5], [2.8, -2.8]);
  const rotateY = useTransform(tiltX, [-0.5, 0.5], [-3.2, 3.2]);

  const handleStageMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    tiltXRaw.set((event.clientX - rect.left) / rect.width - 0.5);
    tiltYRaw.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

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

  const liveDomainLabel = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "")
    : undefined;

  return (
    <article
      aria-labelledby={`project-${project.slug}-title`}
      className="relative rounded-[2rem] border border-border bg-surface p-5 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] sm:p-7 lg:p-9"
    >
      {/* Subtle branded ambient tint inside showcase card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full opacity-45 blur-3xl"
        style={{ backgroundColor: project.accentSoft }}
      />

      <div className="relative grid min-w-0 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Screenshot Showcase Column (7/12) */}
        <div
          className={cn(
            "min-w-0 space-y-3.5 lg:col-span-7",
            isReversed && "lg:order-2",
          )}
        >
          <div
            onPointerMove={handleStageMove}
            onPointerLeave={handleStageLeave}
            style={{ perspective: 1200 }}
          >
            <motion.div
              style={reducedMotion ? undefined : { rotateX, rotateY }}
              className="overflow-hidden rounded-2xl border border-border bg-surface-subtle shadow-[var(--shadow-soft)] will-change-transform"
            >
              {/* Minimal product browser chrome */}
              <div className="flex items-center justify-between gap-2 border-b border-border bg-surface px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                  </span>
                  <span className="truncate font-mono text-[11px] text-ink-muted">
                    {liveDomainLabel ?? project.title}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Expand ${project.title} ${activeShot?.label ?? "screenshot"}`}
                  className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2 text-[11px] font-medium text-ink-muted transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span className="hidden sm:inline">Expand</span>
                </button>
              </div>

              {/* Large genuine 16:10 screenshot */}
              {activeShot && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View larger ${project.title} screenshot: ${activeShot.label}`}
                  className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeShot.src}
                      initial={reducedMotion ? false : { opacity: 0.35, scale: 1.01 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0.35 }}
                      transition={{ duration: 0.24, ease: MOTION_EASE }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeShot.src}
                        alt={activeShot.alt}
                        width={activeShot.width}
                        height={activeShot.height}
                        sizes="(max-width: 1024px) 92vw, 680px"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </button>
              )}
            </motion.div>
          </div>

          {/* Interactive Screenshot Thumbnails */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span className="font-mono text-[11px] uppercase tracking-wider">
                {activeShot?.label}
              </span>
              <span className="font-mono text-[11px] text-ink-subtle">
                {activeShotIndex + 1} / {project.screenshots.length} screenshots
              </span>
            </div>

            <div
              role="tablist"
              aria-label={`${project.title} screenshots`}
              className="grid grid-cols-4 gap-2 sm:grid-cols-6"
            >
              {project.screenshots.map((shot, shotIdx) => {
                const isSelected = shotIdx === activeShotIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${project.title}: ${shot.label}`}
                    onClick={() => setActiveShotIndex(shotIdx)}
                    className={cn(
                      "group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-lg border-2 bg-surface-subtle transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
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
                    <Image
                      src={shot.src}
                      alt=""
                      width={shot.width}
                      height={shot.height}
                      sizes="120px"
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Project Editorial Content Column (5/12) */}
        <div
          className={cn(
            "min-w-0 space-y-5 lg:col-span-5",
            isReversed && "lg:order-1",
          )}
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                style={{
                  color: project.accentColor,
                  backgroundColor: project.accentSoft,
                  borderColor: project.accentBorder,
                }}
              >
                <span>{orderNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{project.domain}</span>
              </span>
            </div>

            <h3
              id={`project-${project.slug}-title`}
              className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[2rem]"
            >
              {project.title}
            </h3>
            <p className="font-medium text-ink-secondary">{project.subtitle}</p>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
              {project.problemSolution}
            </p>
          </div>

          {/* Verified Qualified Evaluation Metric */}
          {project.metrics.length > 0 && (
            <div
              className="rounded-2xl border p-3.5"
              style={{
                backgroundColor: project.accentSoft,
                borderColor: project.accentBorder,
              }}
            >
              {project.metrics.map((metric) => (
                <div
                  key={`${project.slug}-${metric.label}`}
                  className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5"
                >
                  <span
                    className="font-display text-2xl font-bold tracking-tight"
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
              ))}
            </div>
          )}

          {/* Key Technical Features */}
          <ul className="space-y-2 text-sm text-ink-secondary">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: project.accentColor }}
                />
                <span className="leading-snug">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <TechPill key={tech} label={tech} />
            ))}
          </div>

          {/* Verified Links & Dedicated Case Study */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button
              variant="default"
              size="md"
              asChild
              style={{ backgroundColor: project.accentColor }}
              className="text-white hover:brightness-110"
            >
              <Link href={`/projects/${project.slug}`}>
                <span>View Case Study</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            {project.liveUrl && (
              <Button variant="secondary" size="md" asChild>
                <a
                  href={project.liveUrl}
                  {...externalLinkProps(project.liveUrl)}
                >
                  <span>{project.liveLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
                </a>
              </Button>
            )}

            <Button variant="ghost" size="md" asChild>
              <a
                href={project.githubUrl}
                {...externalLinkProps(project.githubUrl)}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Accessible Full-Screen Screenshot Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl gap-3 p-4 sm:p-6">
          <DialogHeader className="pr-8">
            <DialogTitle className="flex flex-wrap items-center gap-2">
              <span>{project.title}</span>
              <span className="font-mono text-xs font-normal text-ink-muted">
                · {activeShot?.label} ({activeShotIndex + 1}/
                {project.screenshots.length})
              </span>
            </DialogTitle>
            <DialogDescription>{activeShot?.alt}</DialogDescription>
          </DialogHeader>

          {activeShot && (
            <div className="relative overflow-hidden rounded-xl border border-border bg-surface-subtle">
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

              {project.screenshots.length > 1 && (
                <div className="flex items-center justify-between border-t border-border bg-surface px-3 py-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={goPrevShot}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </Button>
                  <span className="font-mono text-[11px] text-ink-subtle">
                    Use ← / → arrow keys
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={goNextShot}
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
}
