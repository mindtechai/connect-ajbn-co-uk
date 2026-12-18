import { describe, expect, it } from "vitest";
import { AI_CONSENT_VERSION, MatcherInputSchema, consentStorageKey, parseConsentReceipt } from "./ai-matcher-consent";

const receipt = { version: AI_CONSENT_VERSION, acceptedAt: "2026-01-01T00:00:00.000Z" };
describe("AI matcher explicit consent", () => {
  it("rejects a request without explicit agreement", () => {
    expect(MatcherInputSchema.safeParse({ service: "Accounting" }).success).toBe(false);
  });
  it("accepts a request with a current dated agreement", () => {
    expect(MatcherInputSchema.safeParse({ service: "Accounting", consent: receipt }).success).toBe(true);
  });
  it("requires renewed agreement when the disclosure version changes", () => {
    const old = { ...receipt, version: "old-version" };
    expect(parseConsentReceipt(JSON.stringify(old))).toBeNull();
    expect(MatcherInputSchema.safeParse({ service: "Accounting", consent: old }).success).toBe(false);
  });
  it("rejects malformed and future-dated receipts", () => {
    expect(parseConsentReceipt("not-json")).toBeNull();
    expect(parseConsentReceipt(JSON.stringify({ ...receipt, acceptedAt: "2999-01-01T00:00:00.000Z" }))).toBeNull();
  });
  it("keeps each member's stored agreement separate", () => {
    expect(consentStorageKey("one")).not.toBe(consentStorageKey("two"));
    expect(parseConsentReceipt(JSON.stringify(receipt))).toEqual(receipt);
  });
});