"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeader } from "@/components/ui/section-header";
import { TechPill } from "@/components/ui/tech-pill";
import { TwoWayReveal } from "@/components/interactive/reveal-on-scroll";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import { EDUCATION } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const lineRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  React.useEffect(() => {
    const line = lineRef.current;
    const track = trackRef.current;
    if (!line || !track || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top 82%",
            end: "bottom 65%",
            scrub: true,
          },
        },
      );
    }, track);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20"
    >
      <div className="container-page space-y-10">
        <TwoWayReveal variant="fade-up">
          <div id="education-heading">
            <SectionHeader
              eyebrow="Education"
              title="Academic foundation."
              description="Undergraduate and higher secondary studies in artificial intelligence, data science, and computer science fundamentals."
            />
          </div>
        </TwoWayReveal>

        <div ref={trackRef} className="relative pl-8 sm:pl-12">
          {/* Static background timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3 w-[2px] rounded-full bg-border sm:left-4"
          />
          {/* Animated indigo-violet progress stroke */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3 w-[2px] origin-top rounded-full bg-gradient-brand sm:left-4"
          />

          <ol className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <li key={item.id} className="relative">
                {/* Timeline node dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[1.68rem] flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-surface shadow-xs sm:-left-[2.55rem]"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>

                <TwoWayReveal variant="fade-up" y={20} start="top 92%" end="top 68%">
                  <GlassCard
                    variant="interactive"
                    padding="lg"
                    className="space-y-4 rounded-3xl"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={idx === 0 ? "accent" : "mono"}>
                            {item.period}
                          </Badge>
                          {item.grade && (
                            <Badge variant="success">{item.grade}</Badge>
                          )}
                        </div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                          {item.institution}
                        </h3>
                        <p className="text-sm font-medium text-ink-secondary sm:text-base">
                          {item.degree}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                          <GraduationCap className="h-5 w-5" />
                        </span>
                      </div>
                    </div>

                    <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>

                    {item.location && (
                      <p className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle">
                        <MapPin className="h-3.5 w-3.5 text-accent" />
                        {item.location}
                      </p>
                    )}

                    {item.coursework && item.coursework.length > 0 && (
                      <div className="space-y-2 border-t border-border/80 pt-4">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                          Relevant Coursework
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.coursework.map((course) => (
                            <TechPill key={course} label={course} />
                          ))}
                        </div>
                      </div>
                    )}
                  </GlassCard>
                </TwoWayReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
