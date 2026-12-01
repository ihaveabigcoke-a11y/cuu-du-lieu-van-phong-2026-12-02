import type { ProductConfig } from "@/types/product";

export interface UtmParams {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
}

export interface TrackedEvent {
  id: string;
  event: string;
  timestamp: string;
  payload: Record<string, unknown>;
}

const UTM_KEYS: Array<keyof UtmParams> = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

const SESSION_KEY = "hermes_lp_utm_v1";

export function readUtmParams(): UtmParams {
  const empty: UtmParams = {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_content: null,
    utm_term: null,
  };

  if (typeof window === "undefined") return empty;

  let stored: Partial<UtmParams> = {};
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (raw) stored = JSON.parse(raw) as Partial<UtmParams>;
  } catch {
    stored = {};
  }

  const sp = new URLSearchParams(window.location.search);
  const merged: UtmParams = { ...empty, ...stored };
  let updated = false;

  for (const key of UTM_KEYS) {
    const val = sp.get(key);
    if (val) {
      merged[key] = val;
      updated = true;
    }
  }

  if (updated) {
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  return merged;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
  }
}

export function dispatchAnalyticsEvent(
  eventName: string,
  payload: Record<string, unknown>,
): TrackedEvent {
  const entry: TrackedEvent = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    event: eventName,
    timestamp: new Date().toISOString().slice(11, 19),
    payload,
  };

  if (typeof window !== "undefined") {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...payload });
    }
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName, payload);
    }
  }

  return entry;
}

export function buildShopifyCheckoutUrl(
  product: ProductConfig,
  variantId: string,
  utm: UtmParams,
): string | null {
  const domain = product.shopifyStoreDomain?.trim();
  const variant = product.buyBox.variants.find((v) => v.id === variantId);
  const shopifyVariantId = variant?.shopifyVariantId?.trim();

  if (!domain || !shopifyVariantId) return null;

  const params = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const val = utm[key];
    if (val) params.set(key, val);
  }
  const qs = params.toString();
  return `https://${domain}/cart/${shopifyVariantId}:1${qs ? `?${qs}` : ""}`;
}
