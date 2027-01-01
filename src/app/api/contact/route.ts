import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  contactSchema,
  escapeHtml,
  sanitizeHeaderLine,
} from "@/lib/validators";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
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

  // Prevent unbounded memory growth across long-lived processes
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
          "Too many submissions from this connection. Please wait a few minutes or email directly.",
      },
      { status: 429 },
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Silent honeypot drop for automated spam bots
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, accepted: true }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: `Email delivery is not configured yet on this server. Please email ${PERSONAL_INFO.email} directly.`,
      },
      { status: 503 },
    );
  }

  const safeName = sanitizeHeaderLine(parsed.data.name);
  const safeEmail = sanitizeHeaderLine(parsed.data.email);
  const safeSubject = sanitizeHeaderLine(parsed.data.subject);
  const cleanMessage = parsed.data.message.trim();

  const textBody = [
    `New portfolio contact submission`,
    `From: ${safeName} <${safeEmail}>`,
    `Subject: ${safeSubject}`,
    "",
    cleanMessage,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; color: #0F172A; max-width: 600px; margin: 0 auto; padding: 24px; background: #F8FAFC;">
      <div style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #4F46E5; font-weight: 600;">
          Portfolio Contact
        </p>
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #0F172A;">
          ${escapeHtml(safeSubject)}
        </h2>
        <p style="margin: 0 0 6px; font-size: 14px; color: #334155;">
          <strong>From:</strong> ${escapeHtml(safeName)} (${escapeHtml(safeEmail)})
        </p>
        <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
        <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #0F172A; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
      </div>
    </div>
  `.trim();

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: safeEmail,
      subject: `[Portfolio] ${safeSubject}`,
      text: textBody,
      html: htmlBody,
    });

    if (error || !data?.id) {
      return NextResponse.json(
        {
          ok: false,
          code: "PROVIDER_ERROR",
          error: `Unable to send your message right now. Please try emailing ${PERSONAL_INFO.email} directly.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { ok: true, id: data.id },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "PROVIDER_ERROR",
        error: `Email delivery service encountered an error. Please email ${PERSONAL_INFO.email} directly.`,
      },
      { status: 502 },
    );
  }
}
