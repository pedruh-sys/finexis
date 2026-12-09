import { onConsentChange, readChoice, saveChoices, type Choice } from "./consent";

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function publishConsentUpdate() {
  const target = window as ConsentWindow;
  const analytics = readChoice("analytics") === "granted" ? "granted" : "denied";
  const marketing = readChoice("advertising") === "granted" ? "granted" : "denied";
  target.gtag?.("consent", "update", {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    personalization_storage: marketing,
  });
  if (analytics === "denied") {
    try { localStorage.removeItem("_vid"); sessionStorage.removeItem("_sid"); } catch { /* Storage may be unavailable. */ }
  }
  target.dataLayer = target.dataLayer || [];
  target.dataLayer.push({
    event: "cookie_consent_update",
    analytics_consent: analytics,
    marketing_consent: marketing,
  });
}

export function startConsentUpdates() {
  publishConsentUpdate();
  return onConsentChange(publishConsentUpdate);
}

export function savePreferences(analytics: boolean, advertising: boolean) {
  const choice = (accepted: boolean): Choice => accepted ? "granted" : "denied";
  saveChoices({ analytics: choice(analytics), advertising: choice(advertising) });
  // Keep a versioned local notice record without identifying the visitor.
  try {
    localStorage.setItem("finexis_consent_notice", JSON.stringify({
      version: "2026-12-09", at: Date.now(),
      analytics: readChoice("analytics"), advertising: readChoice("advertising"),
    }));
  } catch { /* The consent module keeps the current choice in memory. */ }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event("finexis-cookie-settings"));
}