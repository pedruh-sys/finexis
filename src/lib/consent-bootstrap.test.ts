import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it } from "vitest";

function bootstrap(saved: Record<string, string> = {}) {
  const html = readFileSync("index.html", "utf8");
  const source = html.split("<!-- Google Tag Manager:")[0];
  const dataLayer: unknown[][] = [];
  const scope = {
    window: { dataLayer, consentAskEverywhere: false }, dataLayer,
    navigator: {}, Date,
    localStorage: {
      getItem: (key: string) => saved[key] ?? null,
      setItem: (key: string, value: string) => { saved[key] = value; },
    },
  };
  for (const match of source.matchAll(/<script>([\s\S]*?)<\/script>/g)) runInNewContext(match[1], scope);
  const signals: Record<string, string> = {};
  for (const entry of dataLayer) {
    if (entry[0] !== "consent") continue;
    const values = entry[2] as Record<string, string>;
    for (const key of ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization", "personalization_storage", "functionality_storage", "security_storage"]) {
      if (values[key]) signals[key] = values[key];
    }
  }
  return { signals, saved };
}

it("denies all optional signals and grants necessary signals before GTM executes", () => {
  expect(bootstrap().signals).toEqual({
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied",
    ad_personalization: "denied", personalization_storage: "denied",
    functionality_storage: "granted", security_storage: "granted",
  });
});

it("restores separate saved permissions synchronously before GTM", () => {
  const at = Date.now();
  const { signals } = bootstrap({
    cookie_consent_analytics: JSON.stringify({ choice: "denied", at }),
    cookie_consent_advertising: JSON.stringify({ choice: "granted", at }),
  });
  expect(signals.analytics_storage).toBe("denied");
  expect(signals.ad_storage).toBe("granted");
  expect(signals.personalization_storage).toBe("granted");
});

it("migrates the legacy analytics answer without inventing advertising acceptance", () => {
  const { signals } = bootstrap({ finexis_cookie_consent: "all" });
  expect(signals.analytics_storage).toBe("granted");
  expect(signals.ad_storage).toBe("denied");
  expect(signals.personalization_storage).toBe("denied");
});