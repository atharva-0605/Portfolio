import { z } from "zod";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  subjectMin: 3,
  subjectMax: 140,
  messageMin: 10,
  messageMax: 2000,
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, "Please enter your full name.")
    .max(CONTACT_LIMITS.nameMax, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(CONTACT_LIMITS.emailMax, "Email must be 160 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, "Please enter a brief subject.")
    .max(
      CONTACT_LIMITS.subjectMax,
      "Subject must be 140 characters or fewer.",
    ),
  message: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.messageMin,
      "Please share a short message (at least 10 characters).",
    )
    .max(
      CONTACT_LIMITS.messageMax,
      "Message must be 2,000 characters or fewer.",
    ),
  // Optional honeypot field — must stay empty for real visitors.
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const ASSISTANT_LIMITS = {
  maxMessages: 10,
  maxContentLength: 600,
} as const;

export const assistantMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty.")
    .max(
      ASSISTANT_LIMITS.maxContentLength,
      "Please keep each question under 600 characters.",
    ),
});

export const assistantRequestSchema = z.object({
  messages: z
    .array(assistantMessageSchema)
    .min(1, "Please enter a question.")
    .max(ASSISTANT_LIMITS.maxMessages, "Conversation history limit exceeded.")
    .refine(
      (messages) => messages[messages.length - 1]?.role === "user",
      "The latest message must be from the user.",
    ),
});

export type AssistantMessageInput = z.infer<typeof assistantMessageSchema>;
export type AssistantRequestValues = z.infer<typeof assistantRequestSchema>;

/**
 * Escapes HTML special characters before embedding visitor input in email markup.
 */
export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Strips CR/LF header injection characters from single-line email headers.
 */
export function sanitizeHeaderLine(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}
