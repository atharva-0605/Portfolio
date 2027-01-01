"use client";

import * as React from "react";
import { Award, ExternalLink, Eye, FileText } from "lucide-react";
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
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { externalLinkProps } from "@/lib/utils";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] =
    React.useState<CertificationItem | null>(null);

  if (CERTIFICATIONS.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20"
    >
      <div className="container-page space-y-10">
        <TwoWayReveal variant="fade-up" className="max-w-2xl">
          <div id="certifications-heading">
            <SectionHeader
              eyebrow="Certifications"
              title="Courses, simulations & workshops."
              description="Completed credentials with issuing platforms, dates, and downloadable PDF copies."
            />
          </div>
        </TwoWayReveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => {
            const pdfHref = encodeURI(cert.pdfPath);
            return (
              <TwoWayReveal
                key={cert.id}
                variant="fade-up"
                y={18}
                start="top 92%"
                end="top 70%"
                className="h-full"
              >
                <GlassCard
                  variant="interactive"
                  padding="md"
                  className="flex h-full flex-col justify-between gap-4 rounded-3xl"
                >
                  <div className="space-y-3.5">
                    {/* Styled document crest bar matching certificate palette */}
                    <div
                      className="flex items-center justify-between rounded-2xl border p-3.5"
                      style={{
                        backgroundColor: cert.accentSoft,
                        borderColor: `${cert.accentColor}26`,
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-surface shadow-xs"
                          style={{ color: cert.accentColor }}
                        >
                          <Award className="h-4.5 w-4.5" />
                        </span>
                        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary">
                          {cert.type}
                        </span>
                      </div>
                      <FileText
                        className="h-4 w-4 opacity-70"
                        style={{ color: cert.accentColor }}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                        {cert.title}
                      </h3>
                      <p className="text-sm font-medium text-ink-secondary">
                        {cert.issuer}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <Badge variant="mono">{cert.date}</Badge>
                        {cert.certificateCode && (
                          <span className="font-mono text-[11px] text-ink-subtle">
                            Code: {cert.certificateCode}
                          </span>
                        )}
                      </div>
                    </div>

                    {cert.note && (
                      <p className="text-xs leading-relaxed text-ink-muted">
                        {cert.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-border/80 pt-3.5">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedCert(cert)}
                    >
                      <Eye className="h-3.5 w-3.5 text-accent" />
                      <span>Preview</span>
                    </Button>

                    <Button variant="ghost" size="sm" asChild>
                      <a href={pdfHref} {...externalLinkProps(pdfHref)}>
                        <span>View PDF</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        {...externalLinkProps(cert.verificationUrl)}
                        className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent hover:underline"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </GlassCard>
              </TwoWayReveal>
            );
          })}
        </div>
      </div>

      {/* Accessible PDF Preview Dialog */}
      <Dialog
        open={Boolean(selectedCert)}
        onOpenChange={(open) => {
          if (!open) setSelectedCert(null);
        }}
      >
        <DialogContent className="max-w-4xl gap-3 p-4 sm:p-6">
          {selectedCert && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle>{selectedCert.title}</DialogTitle>
                <DialogDescription>
                  {selectedCert.issuer} · {selectedCert.date}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle/70 px-3 py-2">
                {selectedCert.verificationUrl ? (
                  <a
                    href={selectedCert.verificationUrl}
                    {...externalLinkProps(selectedCert.verificationUrl)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                  >
                    <span>Verify Externally</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-ink-muted">
                    Use Open PDF or Close for reliable keyboard exit.
                  </span>
                )}

                <div className="flex items-center gap-2">
                  <Button variant="primary" size="sm" asChild>
                    <a
                      href={encodeURI(selectedCert.pdfPath)}
                      {...externalLinkProps(encodeURI(selectedCert.pdfPath))}
                    >
                      <span>Open PDF</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedCert(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>

              <iframe
                src={encodeURI(selectedCert.pdfPath)}
                title={`${selectedCert.title} PDF certificate`}
                className="h-[64vh] w-full rounded-xl border border-border bg-surface"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
