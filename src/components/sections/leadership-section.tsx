"use client";

import * as React from "react";
import Image from "next/image";
import { Award, GitBranch, Mic, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeader } from "@/components/ui/section-header";
import { TwoWayReveal } from "@/components/interactive/reveal-on-scroll";
import { LEADERSHIP, type LeadershipItem } from "@/data/portfolio";

const ROLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "ecwoc-2027": GitBranch,
  "beyond-bytes-4": Mic,
  "shaids-committee": Users,
};

export function LeadershipSection() {
  const [previewCert, setPreviewCert] = React.useState<LeadershipItem | null>(
    null,
  );

  const beyondBytes = LEADERSHIP.find((item) => item.id === "beyond-bytes-4");
  const otherRoles = LEADERSHIP.filter((item) => item.id !== "beyond-bytes-4");

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20"
    >
      <div className="container-page space-y-10">
        <TwoWayReveal variant="fade-up">
          <div id="leadership-heading">
            <SectionHeader
              eyebrow="Leadership & Open Source"
              title="Teaching, community & open source."
              description="Open-source contribution, live coding workshops at DMCE, and student technical committee leadership."
            />
          </div>
        </TwoWayReveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Featured Speaker Card: Beyond Bytes 4.0 with Authentic Photograph */}
          {beyondBytes && (
            <TwoWayReveal
              variant="fade-up"
              y={22}
              className="lg:col-span-7"
            >
              <GlassCard
                variant="interactive"
                padding="lg"
                className="flex h-full flex-col gap-5 rounded-3xl"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">Speaker &amp; Instructor</Badge>
                      {beyondBytes.period && (
                        <Badge variant="mono">{beyondBytes.period}</Badge>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      {beyondBytes.title}
                    </h3>
                    <p className="text-sm font-medium text-ink-muted">
                      {beyondBytes.role} · {beyondBytes.organization}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <Mic className="h-5 w-5" />
                  </span>
                </div>

                {beyondBytes.photo && (
                  <figure className="overflow-hidden rounded-2xl border border-border bg-surface-subtle">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={beyondBytes.photo.src}
                        alt={beyondBytes.photo.alt}
                        width={960}
                        height={1080}
                        sizes="(max-width: 1024px) 92vw, 620px"
                        className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>
                    <figcaption className="border-t border-border bg-surface px-3.5 py-2 text-xs text-ink-muted">
                      {beyondBytes.photo.caption}
                    </figcaption>
                  </figure>
                )}

                <p className="text-sm leading-relaxed text-ink-secondary">
                  {beyondBytes.description}
                </p>

                {beyondBytes.certificate && (
                  <div className="mt-auto pt-1">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setPreviewCert(beyondBytes)}
                    >
                      <Award className="h-4 w-4 text-accent" />
                      <span>{beyondBytes.certificate.label}</span>
                    </Button>
                  </div>
                )}
              </GlassCard>
            </TwoWayReveal>
          )}

          {/* Right Column: ECWoC'27 & SHAIDS */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {otherRoles.map((item) => {
              const Icon = ROLE_ICONS[item.id] ?? Users;
              return (
                <TwoWayReveal
                  key={item.id}
                  variant="fade-up"
                  y={20}
                  className="flex-1"
                >
                  <GlassCard
                    variant="interactive"
                    padding="lg"
                    className="flex h-full flex-col justify-between gap-4 rounded-3xl"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.period && (
                            <Badge variant="accent">{item.period}</Badge>
                          )}
                          {item.statusNote && (
                            <Badge variant="success">{item.statusNote}</Badge>
                          )}
                        </div>
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm font-medium text-ink-secondary">
                          {item.role}
                        </p>
                        {item.organization && (
                          <p className="font-mono text-xs text-ink-subtle">
                            {item.organization}
                          </p>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </GlassCard>
                </TwoWayReveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Beyond Bytes Certificate Lightbox */}
      <Dialog
        open={Boolean(previewCert)}
        onOpenChange={(open) => {
          if (!open) setPreviewCert(null);
        }}
      >
        <DialogContent className="max-w-4xl gap-3 p-4 sm:p-6">
          {previewCert?.certificate && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle>{previewCert.title} — Certificate</DialogTitle>
                <DialogDescription>
                  {previewCert.role} · {previewCert.organization}
                  {previewCert.period ? ` · ${previewCert.period}` : ""}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-xl border border-border bg-surface-subtle">
                <Image
                  src={previewCert.certificate.src}
                  alt={previewCert.certificate.alt}
                  width={1400}
                  height={980}
                  sizes="95vw"
                  className="h-auto max-h-[72vh] w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
