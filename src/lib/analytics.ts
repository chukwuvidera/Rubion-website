/**
 * Analytics helpers (PRD §6.3: GA4 + Google Tag Manager).
 * Events are pushed to the GTM dataLayer only after the visitor has accepted
 * analytics cookies (NDPR — PRD §6.4). Configure tags/conversions in GTM.
 */
export const CONSENT_KEY = "rubion-consent";
export const CONSENT_EVENT = "rubion:consent-change";
export const OPEN_SETTINGS_EVENT = "rubion:open-cookie-settings";

export type ConsentValue = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable — choice applies to this page view only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || getConsent() !== "granted") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
