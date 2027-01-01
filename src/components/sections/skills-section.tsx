"use client";

import * as React from "react";
import {
  Brain,
  Code2,
  Database,
  Eye,
  Globe,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { TwoWayReveal } from "@/components/interactive/reveal-on-scroll";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CATEGORY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  "ml-nlp": Brain,
  "computer-vision-ocr": Eye,
  "generative-agentic-ai": Sparkles,
  "web-apis": Globe,
  "data-databases": Database,
  "orm-security": ShieldCheck,
  "tools-deployment": Wrench,
};

const CATEGORY_ACCENTS: Record<string, { color: string; soft: string }> = {
  languages: { color: "#4F46E5", soft: "#EEF2FF" },
  "ml-nlp": { color: "#7C3AED", soft: "#F5F3FF" },
  "computer-vision-ocr": { color: "#2563EB", soft: "#EFF6FF" },
  "generative-agentic-ai": { color: "#4338CA", soft: "#EEF2FF" },
  "web-apis": { color: "#0284C7", soft: "#E0F2FE" },
  "data-databases": { color: "#059669", soft: "#ECFDF5" },
  "orm-security": { color: "#334155", soft: "#F1F5F9" },
  "tools-deployment": { color: "#D97706", soft: "#FFFBEB" },
};

/** Compact brand initials/symbols for verified tools where clean SVGs aren't bundled. */
const SKILL_MONOS: Record<string, string> = {
  Python: "PY",
  SQL: "DB",
  JavaScript: "JS",
  TypeScript: "TS",
  "C++": "C+",
  C: "C",
  HTML5: "H5",
  CSS3: "C3",
  PyTorch: "PT",
  OpenCV: "CV",
  YOLO: "YL",
  ONNX: "OX",
  RAG: "RG",
  FastAPI: "FA",
  React: "RE",
  "Next.js": "NX",
  "Node.js": "ND",
  PostgreSQL: "PG",
  pgvector: "PV",
  Docker: "DK",
  Git: "GT",
  GitHub: "GH",
  Vercel: "VC",
};

const MARQUEE_ROW_1 = SKILL_CATEGORIES.slice(0, 4).flatMap((c) =>
  c.skills.map((skill) => ({ skill, category: c.shortLabel })),
);
const MARQUEE_ROW_2 = SKILL_CATEGORIES.slice(4).flatMap((c) =>
  c.skills.map((skill) => ({ skill, category: c.shortLabel })),
);

export function SkillsSection() {
  const reducedMotion = useReducedMotionPref();
  const [paused, setPaused] = React.useState(false);

  const isMarqueePaused = paused || reducedMotion;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page space-y-10">
        <TwoWayReveal variant="fade-up" className="max-w-2xl">
          <div id="skills-heading">
            <SectionHeader
              eyebrow="Technical Expertise"
              title="Tools & engineering stack."
              description="Languages, machine learning, computer vision, generative AI, web APIs, databases, security, and deployment tools used across shipped projects."
            />
          </div>
        </TwoWayReveal>

        {/* Responsive 8-Category Bento Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICON_MAP[category.id] ?? Code2;
            const accent = CATEGORY_ACCENTS[category.id] ?? {
              color: "#4F46E5",
              soft: "#EEF2FF",
            };
            // Alternating 4+2 / 2+4 rhythm on lg screens for authentic bento balance
            const spanClass =
              idx === 0 || idx === 3 || idx === 4 || idx === 7
                ? "lg:col-span-4"
                : "lg:col-span-2";

            return (
              <TwoWayReveal
                key={category.id}
                variant="fade-up"
                y={18}
                start="top 92%"
                end="top 70%"
                className={cn("h-full", spanClass)}
              >
                <div className="surface-card-interactive flex h-full flex-col justify-between gap-4 rounded-3xl p-5">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-subtle">
                          {category.shortLabel}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {category.title}
                        </h3>
                      </div>
                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: accent.soft,
                          color: accent.color,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-ink-muted">
                      {category.summary}
                    </p>
                  </div>

                  {/* All verified technologies always visible without hover */}
                  <ul
                    aria-label={`${category.title} technologies`}
                    className="flex flex-wrap gap-2"
                  >
                    {category.skills.map((skill) => {
                      const mono = SKILL_MONOS[skill];
                      return (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-subtle/60 px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface hover:text-ink"
                        >
                          {mono && (
                            <span
                              className="inline-flex h-4 min-w-[1.25rem] items-center justify-center rounded px-1 font-mono text-[9px] font-semibold"
                              style={{
                                backgroundColor: accent.soft,
                                color: accent.color,
                              }}
                              aria-hidden="true"
                            >
                              {mono}
                            </span>
                          )}
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </TwoWayReveal>
            );
          })}
        </div>

        {/* Accessible Dual-Row Technology Marquee */}
        <div className="space-y-3.5 rounded-3xl border border-border bg-surface/90 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-meta text-[11px] uppercase text-accent">
                Technology Stack
              </p>
              <p className="text-xs text-ink-muted">
                All {MARQUEE_ROW_1.length + MARQUEE_ROW_2.length} technologies displayed above.
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setPaused((prev) => !prev)}
              disabled={reducedMotion}
              aria-pressed={isMarqueePaused}
              aria-label={isMarqueePaused ? "Resume technology marquee" : "Pause technology marquee"}
            >
              {isMarqueePaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>{reducedMotion ? "Reduced Motion" : "Play"}</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              )}
            </Button>
          </div>

          <div
            className="marquee-viewport relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
            aria-hidden="true"
          >
            <div className="space-y-2.5">
              <div
                className={cn(
                  "marquee-track-left flex w-max gap-2.5",
                  isMarqueePaused && "marquee-paused",
                )}
              >
                {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
                  <span
                    key={`r1-${item.skill}-${i}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-xs"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{item.skill}</span>
                  </span>
                ))}
              </div>

              <div
                className={cn(
                  "marquee-track-right flex w-max gap-2.5",
                  isMarqueePaused && "marquee-paused",
                )}
              >
                {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
                  <span
                    key={`r2-${item.skill}-${i}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-xs"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
                    <span>{item.skill}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
