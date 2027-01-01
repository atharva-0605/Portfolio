"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TechPill } from "@/components/ui/tech-pill";
import { Magnetic } from "@/components/interactive/magnetic-button";
import { useGlobalChrome } from "@/components/layout/smooth-scroll-provider";
import { DeveloperStudio } from "@/components/three/developer-studio";
import { PROJECT_ACCENTS } from "@/components/three/studio-textures";
import {
  HERO_HIGHLIGHTS,
  PERSONAL_INFO,
  PORTFOLIO_ASSETS,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import {
  MOTION_EASE,
  fadeUpItemVariants,
  staggerContainerVariants,
} from "@/lib/motion";
import { cn, externalLinkProps } from "@/lib/utils";

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  github: GitHubMark,
  linkedin: LinkedInMark,
  email: Mail,
} as const;

export function HeroSection() {
  const { scrollToTarget } = useGlobalChrome();
  const [selectedSlug, setSelectedSlug] =
    React.useState<ProjectSlug>("documind");

  const activeProject =
    PROJECTS.find((project) => project.slug === selectedSlug) ?? PROJECTS[0];
  const hasResume = Boolean(PORTFOLIO_ASSETS.resumePdfUrl);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-background pt-24 pb-10 sm:pt-28 lg:flex lg:min-h-[min(100svh,860px)] lg:items-center lg:pt-20 lg:pb-10"
    >
      {/* Subtle daylight atmospheric wash & optical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-ambient-wash"
      />
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_70%_40%,black_0%,transparent_66%)]"
      />

      <div className="container-page relative">
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Refined Hierarchy, Tighter Laptop Fit, Highlights */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="min-w-0 space-y-5 lg:col-span-5"
          >
            <motion.div
              variants={fadeUpItemVariants}
              className="flex flex-wrap items-center gap-2"
            >
              <Badge variant="accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                AI &amp; Data Science Undergraduate
              </Badge>
              <span className="font-mono-meta text-[11px] uppercase text-ink-muted">
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

            <motion.div variants={fadeUpItemVariants} className="space-y-2">
              <h1
                id="hero-heading"
                className="font-display text-[2.6rem] font-bold tracking-[-0.038em] text-ink sm:text-5xl xl:text-[3.75rem] xl:leading-[1.03]"
              >
                {PERSONAL_INFO.name}
              </h1>
              <p className="font-display text-xl font-semibold tracking-tight sm:text-2xl xl:text-[1.7rem] xl:leading-snug">
                <span className="text-ink-secondary">Building </span>
                <span className="text-gradient-brand">
                  Intelligent Software Systems.
                </span>
              </p>
            </motion.div>

            <motion.p
              variants={fadeUpItemVariants}
              className="max-w-lg text-[0.95rem] leading-relaxed text-ink-muted sm:text-base"
            >
              B.Tech. AI &amp; Data Science student at Datta Meghe College of
              Engineering building applied NLP, cited RAG pipelines, real-time
              computer vision, and reliable full-stack applications.
            </motion.p>

            {/* Primary & Optional Resume CTAs */}
            <motion.div
              variants={fadeUpItemVariants}
              className="flex flex-wrap items-center gap-2.5 pt-0.5"
            >
              <Magnetic>
                <Button
                  variant="primary"
                  size="md"
                  type="button"
                  onClick={() => scrollToTarget("#projects")}
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" />
                </Button>
              </Magnetic>

              {hasResume && (
                <Magnetic strength={0.14}>
                  <Button variant="secondary" size="md" asChild>
                    <a
                      href={PORTFOLIO_ASSETS.resumePdfUrl}
                      {...externalLinkProps(PORTFOLIO_ASSETS.resumePdfUrl!)}
                    >
                      <FileText className="h-4 w-4 text-accent" />
                      <span>View Resume</span>
                    </a>
                  </Button>
                </Magnetic>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICON_MAP[link.id];
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      aria-label={link.label}
                      title={link.label}
                      {...externalLinkProps(link.href)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 text-xs font-medium text-ink-secondary shadow-xs backdrop-blur-sm transition-all hover:border-border-strong hover:bg-surface hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{link.label}</span>
                    </a>
                  );
                })}
              </div>
            </motion.div>

            {/* Verified Highlights closer to main hero */}
            <motion.dl
              variants={fadeUpItemVariants}
              className="grid grid-cols-1 gap-2.5 border-t border-border/80 pt-4 sm:grid-cols-3"
            >
              {HERO_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border/80 bg-surface/85 px-3.5 py-2.5 shadow-xs"
                >
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {item.value}
                  </dd>
                  <p className="text-[11px] font-medium text-ink-secondary">
                    {item.label}
                  </p>
                  <p className="text-[10.5px] text-ink-subtle">{item.detail}</p>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Right Column — AP Developer Studio 3D + Project Switcher */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: MOTION_EASE }}
            className="flex min-w-0 flex-col items-center gap-3 lg:col-span-7"
          >
            {/* Fixed-aspect studio stage prevents CLS during lazy 3D load */}
            <div className="relative aspect-[5/4] w-full min-w-0 max-w-[660px] overflow-hidden sm:aspect-[16/11] lg:h-[400px] lg:aspect-auto xl:h-[430px]">
              <DeveloperStudio
                activeProjectSlug={selectedSlug}
                onSelectProject={(slug) => setSelectedSlug(slug)}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 hidden rounded-full border border-border/90 bg-surface/90 px-3 py-1 font-mono text-[10px] tracking-wider text-ink-muted uppercase shadow-xs backdrop-blur-sm sm:block"
              >
                AP Developer Studio · Click screen to cycle
              </div>
            </div>

            {/* Accessible 4-Project Selector synchronized with the 3D monitor */}
            <div className="w-full max-w-[660px] space-y-3 rounded-2xl border border-border bg-surface/92 p-3.5 shadow-[var(--shadow-soft)] backdrop-blur-md">
              <div
                role="tablist"
                aria-label="Featured projects displayed on studio monitor"
                className="flex flex-wrap gap-1.5"
              >
                {PROJECTS.map((project) => {
                  const isActive = project.slug === selectedSlug;
                  const accent = PROJECT_ACCENTS[project.slug];
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSlug(project.slug)}
                      className={cn(
                        "inline-flex min-h-[34px] cursor-pointer items-center gap-2 rounded-full border px-3 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        isActive
                          ? "border-accent/25 bg-accent-soft text-accent shadow-xs"
                          : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink",
                      )}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      <span>{project.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[68px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: MOTION_EASE }}
                    className="space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-semibold text-ink">
                          {activeProject.title}{" "}
                          <span className="font-normal text-ink-muted">
                            — {activeProject.subtitle}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={activeProject.githubUrl}
                          {...externalLinkProps(activeProject.githubUrl)}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink-secondary hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            {...externalLinkProps(activeProject.liveUrl)}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            style={{ color: activeProject.accentColor }}
                          >
                            <span>{activeProject.liveLabel}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeProject.metrics[0] && (
                        <span className="inline-flex items-center rounded-lg border border-accent/20 bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-ink">
                          <span className="font-mono font-semibold text-accent">
                            {activeProject.metrics[0].value}
                          </span>
                          <span className="ml-1">
                            {activeProject.metrics[0].label}{" "}
                            <span className="text-ink-muted">
                              ({activeProject.metrics[0].qualification})
                            </span>
                          </span>
                        </span>
                      )}
                      {activeProject.stack.slice(0, 4).map((tech) => (
                        <TechPill
                          key={tech}
                          label={tech}
                          className="px-2 py-0.5 text-[10.5px]"
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
