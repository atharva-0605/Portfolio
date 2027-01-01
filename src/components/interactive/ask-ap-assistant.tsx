"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { cn, externalLinkProps } from "@/lib/utils";
import { MOTION_EASE } from "@/lib/motion";
import { ASSISTANT_LIMITS } from "@/lib/validators";
import type { AssistantLink } from "@/data/assistant-context";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "ai" | "search-fallback" | "error";
  links?: AssistantLink[];
  note?: string;
}

const SUGGESTED_QUESTIONS = [
  "What is Atharva's education & CGPA?",
  "Tell me about DocuMind's metrics",
  "What are DriveGuard's safety limits?",
  "Summarize SUVIDHA & achievements",
  "What is ECWoC'27 selection?",
  "Where is the resume PDF?",
] as const;

const ALLOWED_EXTERNAL_HOSTS = new Set([
  "github.com",
  "www.linkedin.com",
  "documind-suite.streamlit.app",
  "datalyze-w8g3.onrender.com",
  "atharva-0605.github.io",
  "suvidha-ycbv.onrender.com",
  "cert.devtown.in",
]);

function isAllowedHref(rawHref: string): boolean {
  if (rawHref.startsWith("/") && !rawHref.startsWith("//")) {
    return true;
  }
  try {
    const parsed = new URL(rawHref);
    return (
      parsed.protocol === "https:" && ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname)
    );
  } catch {
    return false;
  }
}

/**
 * Safe inline renderer supporting **bold** and verified [label](url) links.
 * Never uses dangerouslySetInnerHTML.
 */
function renderSafeText(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={`b-${keyCounter++}`} className="font-semibold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        if (isAllowedHref(href)) {
          if (href.startsWith("/") && !href.endsWith(".pdf")) {
            tokens.push(
              <Link
                key={`l-${keyCounter++}`}
                href={href}
                className="font-medium text-accent underline underline-offset-2 hover:text-accent-hover"
              >
                {label}
              </Link>,
            );
          } else {
            tokens.push(
              <a
                key={`a-${keyCounter++}`}
                href={href}
                {...externalLinkProps(href)}
                className="inline-flex items-center gap-0.5 font-medium text-accent underline underline-offset-2 hover:text-accent-hover"
              >
                {label}
                <ArrowUpRight className="inline h-3 w-3" />
              </a>,
            );
          }
        } else {
          tokens.push(label);
        }
      } else {
        tokens.push(token);
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

export function AskApAssistant() {
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [activeMode, setActiveMode] = React.useState<"unknown" | "ai" | "fallback">(
    "unknown",
  );
  const scrollEndRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const msgCounterRef = React.useRef(0);

  const nextId = React.useCallback((prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  }, []);

  React.useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading, open]);

  React.useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const sendQuestion = React.useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isLoading) return;
      if (trimmed.length > ASSISTANT_LIMITS.maxContentLength) return;

      const userMsg: ChatMessage = {
        id: nextId("u"),
        role: "user",
        content: trimmed,
      };

      const nextHistory = [...messages, userMsg].slice(
        -ASSISTANT_LIMITS.maxMessages,
      );

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsLoading(true);

      try {
        const response = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextHistory.map((m) => ({
              role: m.role,
              content: m.content.slice(0, ASSISTANT_LIMITS.maxContentLength),
            })),
          }),
        });

        const payload = (await response.json().catch(() => null)) as {
          ok?: boolean;
          mode?: string;
          reply?: string;
          error?: string;
          code?: string;
          fallback?: {
            answer: string;
            links: AssistantLink[];
          };
        } | null;

        if (response.ok && payload?.ok && payload.reply) {
          setActiveMode("ai");
          setMessages((prev) => [
            ...prev,
            {
              id: nextId("a"),
              role: "assistant",
              content: payload.reply!,
              mode: "ai",
            },
          ]);
          return;
        }

        if (payload?.fallback) {
          setActiveMode("fallback");
          setMessages((prev) => [
            ...prev,
            {
              id: nextId("f"),
              role: "assistant",
              content: payload.fallback!.answer,
              links: payload.fallback!.links,
              mode: "search-fallback",
              note:
                payload.code === "NOT_CONFIGURED"
                  ? "Portfolio Search Fallback · Live Groq API not configured"
                  : payload.error ??
                    "Portfolio Search Fallback · AI service unavailable",
            },
          ]);
          return;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: nextId("e"),
            role: "assistant",
            content:
              payload?.error ??
              "Unable to answer right now. Please try again shortly.",
            mode: "error",
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("e"),
            role: "assistant",
            content:
              "Network error while reaching Ask AP. Please check your connection and try again.",
            mode: "error",
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages, nextId],
  );

  const handleReset = () => {
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.section
            id="ask-ap-panel"
            role="dialog"
            aria-modal="false"
            aria-label="Ask AP portfolio assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="pointer-events-auto mb-3 flex h-[min(560px,calc(100svh-9.5rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-border bg-surface/96 shadow-[var(--shadow-lift)] backdrop-blur-xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-2 border-b border-border bg-surface px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-xs">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-ink">
                    Ask AP
                  </p>
                  <p className="truncate text-[11px] text-ink-muted">
                    {activeMode === "fallback"
                      ? "AI Assistant · Search Fallback Mode"
                      : "AI Assistant · Not Atharva personally"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="New conversation"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Ask AP assistant"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Message Scroll Area */}
            <div
              role="log"
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto bg-background/60 px-4 py-4"
            >
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-border bg-surface p-3.5 text-xs leading-relaxed text-ink-secondary shadow-xs">
                    <p className="mb-1 flex items-center gap-1.5 font-display font-semibold text-ink">
                      <Bot className="h-3.5 w-3.5 text-accent" />
                      <span>Welcome to Ask AP</span>
                    </p>
                    <p>
                      I&apos;m an AI assistant grounded strictly in Atharva
                      Pawar&apos;s verified portfolio data — projects, metrics,
                      education, skills, achievements, leadership, and
                      certifications.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                      Suggested questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => sendQuestion(q)}
                          disabled={isLoading}
                          className="cursor-pointer rounded-full border border-border bg-surface px-3 py-1.5 text-left text-xs text-ink-secondary shadow-xs transition-colors hover:border-accent/35 hover:bg-accent-soft hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col gap-1",
                      msg.role === "user" ? "items-end" : "items-start",
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap sm:text-[13px]",
                        msg.role === "user"
                          ? "bg-gradient-brand text-white shadow-xs"
                          : msg.mode === "error"
                            ? "border border-danger/25 bg-danger-soft text-danger"
                            : "border border-border bg-surface text-ink-secondary shadow-xs",
                      )}
                    >
                      {msg.mode === "search-fallback" && msg.note && (
                        <p className="mb-1.5 inline-flex items-center gap-1 rounded-full border border-amber-300/70 bg-amber-50 px-2 py-0.5 font-mono text-[9.5px] font-medium text-amber-900">
                          <Search className="h-2.5 w-2.5" />
                          <span>{msg.note}</span>
                        </p>
                      )}
                      <div>
                        {msg.role === "assistant"
                          ? renderSafeText(msg.content)
                          : msg.content}
                      </div>

                      {msg.links && msg.links.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-border/80 pt-2">
                          {msg.links.map((link) =>
                            link.href.startsWith("/") &&
                            !link.href.endsWith(".pdf") ? (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent transition-colors hover:bg-highlight"
                              >
                                <span>{link.label}</span>
                              </Link>
                            ) : (
                              <a
                                key={link.href}
                                href={link.href}
                                {...externalLinkProps(link.href)}
                                className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent transition-colors hover:bg-highlight"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ),
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-surface px-3.5 py-2.5 text-xs text-ink-muted shadow-xs">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-secondary [animation-delay:140ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:280ms]" />
                    <span className="ml-1">Checking portfolio...</span>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void sendQuestion(input);
              }}
              className="flex items-center gap-2 border-t border-border bg-surface p-3"
            >
              <label htmlFor="ask-ap-input" className="sr-only">
                Ask a question about Atharva&apos;s portfolio
              </label>
              <input
                ref={inputRef}
                id="ask-ap-input"
                data-cursor="native"
                type="text"
                value={input}
                maxLength={ASSISTANT_LIMITS.maxContentLength}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about projects, skills, CGPA..."
                className="h-10 flex-1 rounded-full border border-border bg-background px-4 text-xs text-ink outline-none transition-colors placeholder:text-ink-subtle focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20 sm:text-sm"
              />
              <button
                type="submit"
                disabled={isLoading || input.trim().length === 0}
                aria-label="Send question"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-brand text-white shadow-xs transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom-right floating launcher (collapsed by default) */}
      <div className="flex justify-end">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="ask-ap-panel"
          onClick={() => setOpen((prev) => !prev)}
          className="pointer-events-auto inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-accent/25 bg-surface/95 pr-4 pl-3 text-sm font-medium text-ink shadow-[var(--shadow-lift)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-brand text-white">
            {open ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
          </span>
          <span className="font-display font-semibold tracking-tight">
            {open ? "Close" : "Ask AP"}
          </span>
        </button>
      </div>
    </div>
  );
}
