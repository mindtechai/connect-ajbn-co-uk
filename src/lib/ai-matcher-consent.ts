import { z } from "zod";

export const AI_CONSENT_VERSION = "2026-12-18-v1";
export const AI_CONSENT_LABEL = "I agree to this AI processing";
export const AI_CONSENT_DISCLOSURE =
  "AI processing: When you tap Find Matches, your selected category, the text you enter, and up to 60 shortlisted directory listings (business name, contact name, job title, service tags, city, short bio and listing reference) will be sent to Google Gemini via the Lovable AI Gateway to generate matches. Your account name, email and phone are not automatically sent; private messages and directory email/phone details are not sent. Anything you enter in the text box is sent, so do not enter private contact details.";

export const AIConsentReceiptSchema = z.object({
  version: z.literal(AI_CONSENT_VERSION),
  acceptedAt: z.string().datetime().refine((value) => Date.parse(value) <= Date.now(), {
    message: "Consent date cannot be in the future",
  }),
});
export type AIConsentReceipt = z.infer<typeof AIConsentReceiptSchema>;

export const MatcherInputSchema = z.object({
  service: z.string().min(2).max(120),
  context: z.string().max(1200).optional(),
  consent: AIConsentReceiptSchema,
});

export function consentStorageKey(userId: string) {
  return `ajbn_ai_matcher_consent.${userId}`;
}

export function parseConsentReceipt(raw: string | null): AIConsentReceipt | null {
  if (!raw) return null;
  try {
    const parsed = AIConsentReceiptSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}