import { beforeEach, expect, it, vi } from "vitest";
import { trackEvent } from "./useTracking";
import { saveChoices } from "@/lib/consent";

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  (window as Window & { consentAskEverywhere?: boolean }).consentAskEverywhere = true;
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
});

it("does not send internal events or create identifiers before consent", async () => {
  await trackEvent("pageview");
  expect(fetch).not.toHaveBeenCalled();
  expect(localStorage.getItem("_vid")).toBeNull();
  expect(sessionStorage.getItem("_sid")).toBeNull();
});

it("retains existing internal events after analysis acceptance without emailing analytics", async () => {
  saveChoices({ analytics: "granted" });
  await trackEvent("contact_form", "test@example.com");
  expect(fetch).toHaveBeenCalledTimes(1);
  const options = vi.mocked(fetch).mock.calls[0]?.[1];
  const payload = JSON.parse(String(options?.body));
  expect(payload.event_type).toBe("contact_form");
  expect(payload.event_label).toBeUndefined();
});