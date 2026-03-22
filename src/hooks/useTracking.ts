import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const TRACKING_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-event`;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

function getVisitorId(): string {
  let id = localStorage.getItem("_vid");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("_vid", id);
  }
  return id;
}

function getSessionId(): string {
  let id = sessionStorage.getItem("_sid");
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("_sid", id);
  }
  return id;
}

function getDeviceType(): string {
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function getBrowser(): string {
  const ua = navigator.userAgent;
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Edg")) return "Edge";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Safari")) return "Safari";
  if (ua.includes("Opera") || ua.includes("OPR")) return "Opera";
  return "Other";
}

function getOS(): string {
  const ua = navigator.userAgent;
  if (ua.includes("Win")) return "Windows";
  if (ua.includes("Mac")) return "macOS";
  if (ua.includes("Linux")) return "Linux";
  if (ua.includes("Android")) return "Android";
  if (ua.includes("iPhone") || ua.includes("iPad")) return "iOS";
  return "Other";
}

function getUTMParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_term: params.get("utm_term"),
    utm_content: params.get("utm_content"),
  };
}

function sendEvent(data: Record<string, any>) {
  // Use sendBeacon for reliability, fall back to fetch
  const payload = JSON.stringify(data);
  if (navigator.sendBeacon) {
    const blob = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon(TRACKING_URL + `?apikey=${ANON_KEY}`, blob);
  } else {
    fetch(TRACKING_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: ANON_KEY,
      },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }
}

export function trackEvent(eventType: string, eventLabel?: string) {
  const utms = getUTMParams();
  sendEvent({
    page_path: window.location.pathname,
    page_title: document.title,
    referrer: document.referrer || null,
    ...utms,
    device_type: getDeviceType(),
    browser: getBrowser(),
    os: getOS(),
    visitor_id: getVisitorId(),
    session_id: getSessionId(),
    event_type: eventType,
    event_label: eventLabel,
  });
}

export function useTracking() {
  const location = useLocation();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    // Avoid duplicate tracking on same path
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;

    // Don't track dashboard pages
    if (location.pathname.startsWith("/dashboard")) return;
    if (location.pathname === "/login") return;

    trackEvent("pageview");
  }, [location.pathname]);
}
