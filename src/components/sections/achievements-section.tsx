"use client";

import * as React from "react";
import Image from "next/image";
import {
  Award,
  ExternalLink,
  Eye,
  FileText,
  Sparkles,
} from "lucide-react";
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
import { ACHIEVEMENTS, type AchievementItem } from "@/data/portfolio";
import { externalLinkProps } from "@/lib/utils";

export function AchievementsSection() {
  const [previewItem, setPreviewItem] = React.useState<AchievementItem | null>(
    null,
  );

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20"
    >
      <div className="container-page space-y-10">
        <TwoWayReveal variant="fade-up">
          <div id="achievements-heading">
            <SectionHeader
              eyebrow="Achievements"
              title="Selections, shortlists & milestones."
              description="Hackathon shortlists and program selections recognizing applied AI and engineering projects."
            />
          </div>
        </TwoWayReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = idx === 2 ? Sparkles : Award;
            const evidence = item.evidence;
            const encodedSrc = evidence ? encodeURI(evidence.src) : undefined;

            return (
              <TwoWayReveal
                key={item.id}
                variant="fade-up"
                y={22}
                start="top 92%"
                end="top 70%"
                className="h-full"
              >
                <GlassCard
                  variant="interactive"
                  padding="lg"
                  className="flex h-full flex-col justify-between gap-5 rounded-3xl"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <Badge variant="accent">{item.statusLabel}</Badge>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-ink-muted">
                        {item.organization}
                      </p>
                      {item.date && (
                        <p className="font-mono text-[11px] text-ink-subtle">
                          {item.date}
                        </p>
                      )}
                    </div>

                    <div className="rounded-2xl border border-accent/15 bg-accent-soft/65 px-3.5 py-2.5">
                      <p className="font-display text-base font-semibold text-accent">
                        {item.highlight}
                      </p>
                      {item.relatedArtifact && (
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          Built / submitted:{" "}
                          <span className="font-semibold text-ink">
                            {item.relatedArtifact}
                          </span>
                        </p>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>

                  {/* Evidence Preview (rendered only when public asset is available) */}
                  {evidence && encodedSrc && (
                    <div className="border-t border-border/80 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => setPreviewItem(item)}
                        >
                          {evidence.type === "pdf" ? (
                            <FileText className="h-3.5 w-3.5 text-accent" />
                          ) : (
                            <Eye className="h-3.5 w-3.5 text-accent" />
                          )}
                          <span>{evidence.label}</span>
                        </Button>

                        {evidence.type === "pdf" && (
                          <Button variant="ghost" size="sm" asChild>
                            <a
                              href={encodedSrc}
                              {...externalLinkProps(encodedSrc)}
                            >
                              <span>Open PDF</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </GlassCard>
              </TwoWayReveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Evidence Preview Dialog (Image or PDF) */}
      <Dialog
        open={Boolean(previewItem)}
        onOpenChange={(open) => {
          if (!open) setPreviewItem(null);
        }}
      >
        <DialogContent className="max-w-4xl gap-3 p-4 sm:p-6">
          {previewItem?.evidence && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle>{previewItem.title}</DialogTitle>
                <DialogDescription>
                  {previewItem.statusLabel} · {previewItem.organization}
                </DialogDescription>
              </DialogHeader>

              {previewItem.evidence.type === "image" ? (
                <div className="overflow-hidden rounded-xl border border-border bg-surface-subtle">
                  <Image
                    src={previewItem.evidence.src}
                    alt={previewItem.evidence.alt}
                    width={1600}
                    height={1100}
                    sizes="95vw"
                    className="h-auto max-h-[72vh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle/70 px-3 py-2">
                    <span className="text-xs text-ink-muted">
                      Keyboard tip: use Open PDF or Close below if focus enters the PDF viewer.
                    </span>
                    <div className="flex items-center gap-2">
                      <Button variant="primary" size="sm" asChild>
                        <a
                          href={encodeURI(previewItem.evidence.src)}
                          {...externalLinkProps(
                            encodeURI(previewItem.evidence.src),
                          )}
                        >
                          <span>Open PDF</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => setPreviewItem(null)}
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                  <iframe
                    src={encodeURI(previewItem.evidence.src)}
                    title={previewItem.evidence.alt}
                    className="h-[64vh] w-full rounded-xl border border-border bg-surface"
                  />
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
