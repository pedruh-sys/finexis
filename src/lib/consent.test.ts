import { beforeEach, describe, expect, it, vi } from "vitest";

type TrackingWindow = Window & { consentAskEverywhere?: boolean; gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
const target = window as TrackingWindow;

beforeEach(() => {
  vi.resetModules(); localStorage.clear(); sessionStorage.clear();
  target.consentAskEverywhere = true;
  target.dataLayer = [];
  target.gtag = (...args) => target.dataLayer?.push(args);
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
});

describe("Finexis consent permissions", () => {
  it("grants no optional purpose before authorization", async () => {
    const { canTrack, needsAnswer } = await import("./consent");
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    expect(await needsAnswer(["analytics", "advertising"])).toBe(true);
  });
  it("accept all grants all five requested signals", async () => {
    const { startConsentUpdates, savePreferences } = await import("./consent-events");
    const stop = startConsentUpdates(); savePreferences(true, true); stop();
    expect(target.dataLayer?.at(-2)).toEqual(["consent", "update", {
      analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted",
      ad_personalization: "granted", personalization_storage: "granted",
    }]);
  });
  it("reject optional denies all five requested signals", async () => {
    const { startConsentUpdates, savePreferences } = await import("./consent-events");
    const stop = startConsentUpdates(); savePreferences(false, false); stop();
    expect(target.dataLayer?.at(-2)).toEqual(["consent", "update", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied",
      ad_personalization: "denied", personalization_storage: "denied",
    }]);
  });
  it("keeps analysis acceptance independent of marketing", async () => {
    const { savePreferences } = await import("./consent-events");
    const { canTrack } = await import("./consent");
    savePreferences(true, false);
    expect(await canTrack("analytics")).toBe(true);
    expect(await canTrack("advertising")).toBe(false);
  });
  it("persists each purpose and reads it on a new module initialization", async () => {
    const { savePreferences } = await import("./consent-events");
    savePreferences(false, true); vi.resetModules();
    const { readChoice } = await import("./consent");
    expect(readChoice("analytics")).toBe("denied");
    expect(readChoice("advertising")).toBe("granted");
  });
  it("emits only consent fields after signals have been updated", async () => {
    const { startConsentUpdates, savePreferences } = await import("./consent-events");
    const stop = startConsentUpdates(); savePreferences(true, false); stop();
    expect(target.dataLayer?.at(-1)).toEqual({
      event: "cookie_consent_update", analytics_consent: "granted", marketing_consent: "denied",
    });
    expect(target.dataLayer?.at(-2)).toEqual(["consent", "update", expect.objectContaining({ analytics_storage: "granted", ad_storage: "denied" })]);
  });
  it("revocation blocks new optional sends and clears internal visitor identifiers", async () => {
    const { startConsentUpdates, savePreferences } = await import("./consent-events");
    const { canTrack } = await import("./consent");
    const stop = startConsentUpdates(); savePreferences(true, true);
    localStorage.setItem("_vid", "test-visitor"); sessionStorage.setItem("_sid", "test-session");
    savePreferences(false, false); stop();
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
    expect(localStorage.getItem("_vid")).toBeNull();
    expect(sessionStorage.getItem("_sid")).toBeNull();
  });
  it("propagates a withdrawal from another tab", async () => {
    const { startConsentUpdates, savePreferences } = await import("./consent-events");
    const stop = startConsentUpdates(); savePreferences(true, true);
    localStorage.setItem("cookie_consent_advertising", JSON.stringify({ choice: "denied", at: Date.now() }));
    window.dispatchEvent(new StorageEvent("storage", { key: "cookie_consent_advertising" })); stop();
    expect(target.dataLayer?.at(-1)).toEqual({ event: "cookie_consent_update", analytics_consent: "granted", marketing_consent: "denied" });
  });
  it("respects Global Privacy Control over a saved acceptance", async () => {
    const { savePreferences } = await import("./consent-events");
    savePreferences(true, true);
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    const { canTrack } = await import("./consent");
    expect(await canTrack("analytics")).toBe(false);
    expect(await canTrack("advertising")).toBe(false);
  });
});