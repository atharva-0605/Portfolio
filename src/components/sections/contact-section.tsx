"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import { Textarea } from "@/components/ui/textarea";
import { TwoWayReveal } from "@/components/interactive/reveal-on-scroll";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  CONTACT_LIMITS,
  contactSchema,
  type ContactFormValues,
} from "@/lib/validators";
import { externalLinkProps } from "@/lib/utils";

type SubmitState =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "unconfigured"; message: string }
  | { kind: "error"; message: string };

export function ContactSection() {
  const [copied, setCopied] = React.useState(false);
  const [isLocked, setIsLocked] = React.useState(false);
  const [submitState, setSubmitState] = React.useState<SubmitState>({
    kind: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
    mode: "onBlur",
  });

  const messageValue = useWatch({ control, name: "message", defaultValue: "" });

  const handleCopyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback when restricted
      const helper = document.createElement("textarea");
      helper.value = PERSONAL_INFO.email;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(helper);
      }
    }
  }, []);

  const onSubmit = async (values: ContactFormValues) => {
    if (isLocked || isSubmitting) return;
    setIsLocked(true);
    setSubmitState({ kind: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (response.ok && payload?.ok) {
        setSubmitState({
          kind: "success",
          message:
            "Your message has been sent. Thank you for reaching out — I'll respond at the email address you provided.",
        });
        reset();
        return;
      }

      if (payload?.code === "VALIDATION_ERROR" && payload.fieldErrors) {
        for (const [field, messages] of Object.entries(payload.fieldErrors)) {
          const firstMessage = messages?.[0];
          if (
            firstMessage &&
            (field === "name" ||
              field === "email" ||
              field === "subject" ||
              field === "message")
          ) {
            setError(field, { type: "server", message: firstMessage });
          }
        }
      }

      if (response.status === 503 || payload?.code === "NOT_CONFIGURED") {
        setSubmitState({
          kind: "unconfigured",
          message:
            payload?.error ??
            `Email delivery is not configured yet on this server. Please reach out directly at ${PERSONAL_INFO.email}.`,
        });
        return;
      }

      setSubmitState({
        kind: "error",
        message:
          payload?.error ??
          `Unable to send your message right now. Please try emailing ${PERSONAL_INFO.email} directly.`,
      });
    } catch {
      setSubmitState({
        kind: "error",
        message: `Network error while sending your message. Please check your connection or email ${PERSONAL_INFO.email} directly.`,
      });
    } finally {
      setIsLocked(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-border/70 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-highlight/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-accent-soft/80 blur-3xl"
      />

      <div className="container-page relative">
        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Direct Contact Details */}
          <TwoWayReveal
            variant="fade-up"
            className="min-w-0 space-y-7 lg:col-span-5"
          >
            <div id="contact-heading">
              <SectionHeader
                eyebrow="Contact"
                title="Let's Build Something Meaningful."
                description="Open to conversations around internship opportunities, applied AI and full-stack technical collaboration, and professional networking."
              />
            </div>

            <div className="space-y-3">
              {/* Direct Email Card with Copy Action */}
              <GlassCard
                variant="surface"
                padding="md"
                className="flex flex-col gap-3 rounded-2xl sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" />
                      <span className="text-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
              </GlassCard>

              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>

              {/* Location Card */}
              <GlassCard
                variant="surface"
                padding="md"
                className="flex items-center gap-3 rounded-2xl"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-secondary-soft text-accent-secondary">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </GlassCard>
            </div>

            {/* Verified Profiles */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button variant="secondary" size="md" asChild>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  {...externalLinkProps(PERSONAL_INFO.githubUrl)}
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
                </a>
              </Button>
              <Button variant="secondary" size="md" asChild>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  {...externalLinkProps(PERSONAL_INFO.linkedinUrl)}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle" />
                </a>
              </Button>
            </div>
          </TwoWayReveal>

          {/* Right Column — Validated Contact Form */}
          <TwoWayReveal
            variant="fade-up"
            y={20}
            className="min-w-0 lg:col-span-7"
          >
            <GlassCard
              variant="glass"
              padding="lg"
              className="rounded-3xl border-border bg-surface/92 shadow-[var(--shadow-soft)]"
            >
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                {/* Honeypot spam field (hidden from users and screen readers) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-ink"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <Input
                      id="contact-name"
                      autoComplete="name"
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      {...register("name")}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs font-medium text-danger"
                      >
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-ink"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      {...register("email")}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs font-medium text-danger"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-ink"
                  >
                    Subject <span className="text-accent">*</span>
                  </label>
                  <Input
                    id="contact-subject"
                    placeholder="Internship, collaboration, or project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="text-xs font-medium text-danger"
                    >
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-ink"
                    >
                      Message <span className="text-accent">*</span>
                    </label>
                    <span className="font-mono text-[11px] text-ink-subtle">
                      {messageValue.length} / {CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me a little about the role, project, or idea you'd like to discuss..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    {...register("message")}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs font-medium text-danger"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Live submission status banner */}
                {submitState.kind === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 rounded-2xl border border-success/25 bg-success-soft p-3.5 text-sm text-success"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{submitState.message}</p>
                  </div>
                )}

                {submitState.kind === "unconfigured" && (
                  <div
                    role="alert"
                    className="space-y-2 rounded-2xl border border-amber-300/70 bg-amber-50/80 p-3.5 text-sm text-amber-950"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <p>{submitState.message}</p>
                    </div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="ml-6 inline-flex items-center gap-1 font-medium text-accent hover:underline"
                    >
                      <span>Email {PERSONAL_INFO.email}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

                {submitState.kind === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-danger/25 bg-danger-soft p-3.5 text-sm text-danger"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{submitState.message}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting || isLocked}
                  >
                    {isSubmitting || isLocked ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-ink-subtle">
                    Replies go to the email address you provide.
                  </p>
                </div>
              </form>
            </GlassCard>
          </TwoWayReveal>
        </div>
      </div>
    </section>
  );
}
