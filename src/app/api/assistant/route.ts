import { NextResponse } from "next/server";
import {
  DEFAULT_GROQ_MODEL,
  buildAssistantSystemPrompt,
  searchPortfolioDeterministic,
} from "@/data/assistant-context";
import { assistantRequestSchema } from "@/lib/validators";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const PROVIDER_TIMEOUT_MS = 15_000;
const MAX_COMPLETION_TOKENS = 700;

// Basic per-instance in-memory rate limiting.
// Serverless caveat: isolated instances on Vercel do not share memory;
// this provides lightweight burst protection without extra Redis/DB infra.
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 12;
const requestLog = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() ?? "local-client";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(key) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(key, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(key, recent);

  if (requestLog.size > 500) {
    for (const [k, timestamps] of requestLog.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        requestLog.delete(k);
      }
    }
  }
  return false;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error:
          "Too many questions sent in a short window. Please pause briefly before asking again.",
      },
      { status: 429 },
    );
  }

  const parsed = assistantRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error:
          parsed.error.issues[0]?.message ??
          "Please submit a valid portfolio question.",
      },
      { status: 400 },
    );
  }

  const messages = parsed.data.messages;
  const latestQuestion = messages[messages.length - 1].content;
  const apiKey = process.env.GROQ_API_KEY?.trim();
  const model = process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL;

  // Honest unconfigured state — returns labeled deterministic search fallback,
  // never simulating an AI response.
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error:
          "Live AI mode is not configured yet (missing GROQ_API_KEY). Showing deterministic portfolio search instead.",
        fallback: searchPortfolioDeterministic(latestQuestion),
      },
      { status: 503 },
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);

  const isGptOss = model.startsWith("openai/gpt-oss");

  try {
    const response = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: MAX_COMPLETION_TOKENS,
        ...(isGptOss ? { reasoning_effort: "low" } : {}),
        messages: [
          {
            role: "system",
            content: buildAssistantSystemPrompt(),
          },
          ...messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const isProviderRateLimit = response.status === 429;
      return NextResponse.json(
        {
          ok: false,
          code: isProviderRateLimit ? "PROVIDER_RATE_LIMITED" : "PROVIDER_ERROR",
          error: isProviderRateLimit
            ? "The AI service is temporarily rate-limited. Showing deterministic portfolio search instead."
            : "The AI service returned an error. Showing deterministic portfolio search instead.",
          fallback: searchPortfolioDeterministic(latestQuestion),
        },
        { status: isProviderRateLimit ? 429 : 502 },
      );
    }

    const payload = (await response.json().catch(() => null)) as {
      choices?: Array<{ message?: { content?: string } }>;
      model?: string;
    } | null;

    const reply = payload?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMPTY_RESPONSE",
          error:
            "The AI service returned an empty answer. Showing deterministic portfolio search instead.",
          fallback: searchPortfolioDeterministic(latestQuestion),
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: "ai",
        model: payload?.model ?? model,
        reply,
      },
      { status: 200 },
    );
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        ok: false,
        code: isTimeout ? "TIMEOUT" : "PROVIDER_ERROR",
        error: isTimeout
          ? "The AI service timed out. Showing deterministic portfolio search instead."
          : "Could not reach the AI service. Showing deterministic portfolio search instead.",
        fallback: searchPortfolioDeterministic(latestQuestion),
      },
      { status: isTimeout ? 504 : 502 },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
