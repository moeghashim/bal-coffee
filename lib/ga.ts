/**
 * Google Analytics 4 (gtag) for the storefront.
 *
 * The tag and every ecommerce event no-op unless NEXT_PUBLIC_GA_MEASUREMENT_ID
 * is set, so a deploy without that variable does not load gtag or emit events.
 * Payloads are limited to product ids, names, prices, quantities, and USD.
 * Do not add customer fields (name, email, phone, address, payment).
 *
 * `begin_checkout` and `purchase` are intentionally not sent here. Checkout
 * and payment run on Shopify (checkout.balcoffee.com), where the Google &
 * YouTube channel pixel owns begin_checkout (including reloads), plus
 * add_shipping_info, add_payment_info, and purchase. The cart button records
 * `checkout_click` with the same item, value, and currency fields and then
 * lets the anchor navigate so gtag can decorate the href. This module does
 * not change Shopify or the GA4 domain list.
 *
 * item_id uses the Shopify Google channel form
 * `shopify_US_{productId}_{variantId}` so storefront events join checkout
 * begin_checkout / purchase in GA4 item reports.
 *
 * Consent Mode v2 defaults are set in the bootstrap, before `js` and `config`:
 * granted everywhere except EEA, UK, and Switzerland, where the default is
 * denied until the Shopify Customer Privacy banner reports a choice. That
 * keeps US measurement working without a banner, and avoids firing Ads or
 * Analytics cookies in regions that require consent first.
 */

import { SAMPLE_GA_CATEGORY, isSampleCartLine } from "./sample";

export const GA_CURRENCY = "USD" as const;

const MEASUREMENT_ID = /^G-[A-Z0-9]+$/i;
const SHOPIFY_GA_ITEM_ID = /^shopify_US_\d+_\d+$/;

/** ISO regions where a consent banner is required before advertising cookies. */
export const CONSENT_DENIED_REGIONS = [
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "GB",
  "CH",
] as const;

export const CONSENT_WAIT_FOR_UPDATE_MS = 500;

const BEACON_EVENTS = new Set(["add_to_cart", "checkout_click"]);

export type GaItem = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
  currency: typeof GA_CURRENCY;
  /** "sample" for the $0 20g sample, so reports can filter it out. */
  item_category?: string;
};

export type GaEcommerceParams = {
  currency: typeof GA_CURRENCY;
  value: number;
  items: GaItem[];
};

export type GaEcommerceEvent =
  | "view_item"
  | "add_to_cart"
  | "view_cart"
  | "checkout_click";

export type GaConsentState = "granted" | "denied";

export type GaConsentSettings = {
  ad_storage: GaConsentState;
  ad_user_data: GaConsentState;
  ad_personalization: GaConsentState;
  analytics_storage: GaConsentState;
};

const GA_CONFIG_FLAG = "__balGaConfigured";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [GA_CONFIG_FLAG]?: string;
};

type GaCartLine = {
  quantity?: number | null;
  merchandise?: {
    id?: string | null;
    title?: string | null;
    sku?: string | null;
    product?: {
      id?: string | null;
      title?: string | null;
      handle?: string | null;
    } | null;
  } | null;
  cost?: {
    amountPerQuantity?: {
      amount?: string | null;
    } | null;
  } | null;
};

/** Public GA4 measurement id, or undefined when analytics must stay off. */
export function gaMeasurementId(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!raw || !MEASUREMENT_ID.test(raw)) return undefined;
  return raw;
}

/** Trailing numeric id from a Shopify GID or a bare numeric string. */
export function shopifyGidNumber(gidOrId?: string | null): string | undefined {
  if (!gidOrId) return undefined;
  const match = gidOrId.trim().match(/(\d+)$/);
  if (!match?.[1] || match[1] === "0") return undefined;
  return match[1];
}

/**
 * GA4 / Google Shopping item id used by the Shopify Google & YouTube pixel
 * on checkout: shopify_US_{productId}_{variantId}.
 */
export function shopifyGaItemId(
  productId?: string | null,
  variantId?: string | null,
): string | undefined {
  const product = shopifyGidNumber(productId);
  const variant = shopifyGidNumber(variantId);
  if (!product || !variant) return undefined;
  return `shopify_US_${product}_${variant}`;
}

export function isShopifyGaItemId(value?: string | null): boolean {
  return Boolean(value && SHOPIFY_GA_ITEM_ID.test(value.trim()));
}

/**
 * False on Vercel preview deployments, so branch previews (*.vercel.app) never
 * send page_view or ecommerce hits into the production GA4 property. The
 * measurement id is baked into preview builds too, which is how preview and QA
 * traffic reached the production reports. Production and local runs are
 * unaffected.
 */
export function gaEnabledForDeployment(
  vercelEnv: string | undefined = process.env.VERCEL_ENV,
): boolean {
  return vercelEnv !== "preview";
}

export function toGaItem(input: {
  itemId?: string | null;
  productId?: string | null;
  variantId?: string | null;
  itemName?: string | null;
  price?: number | string | null;
  quantity?: number | null;
  itemCategory?: string | null;
}): GaItem | null {
  const itemId =
    shopifyGaItemId(input.productId, input.variantId ?? input.itemId) ??
    (isShopifyGaItemId(input.itemId) ? input.itemId?.trim() : undefined);
  const itemName = input.itemName?.trim();
  if (!itemId || !itemName) return null;
  const itemCategory = input.itemCategory?.trim();

  return {
    item_id: itemId,
    item_name: itemName,
    price: normalizePrice(input.price),
    quantity: normalizeQuantity(input.quantity),
    currency: GA_CURRENCY,
    ...(itemCategory ? { item_category: itemCategory } : {}),
  };
}

export function ecommerceParams(items: GaItem[]): GaEcommerceParams {
  const value = roundMoney(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
  return {
    currency: GA_CURRENCY,
    value,
    items,
  };
}

export function cartLinesToGaItems(lines: readonly GaCartLine[]): GaItem[] {
  const items: GaItem[] = [];
  for (const line of lines) {
    const item = toGaItem({
      productId: line.merchandise?.product?.id,
      variantId: line.merchandise?.id,
      itemName: line.merchandise?.product?.title || line.merchandise?.title,
      price: line.cost?.amountPerQuantity?.amount,
      quantity: line.quantity,
      itemCategory: isSampleCartLine(line) ? SAMPLE_GA_CATEGORY : undefined,
    });
    if (item) items.push(item);
  }
  return items;
}

/**
 * True when the privacy copy already discloses analytics or cookies, so the
 * storefront should not append a second mention.
 */
export function textMentionsAnalyticsOrCookies(text: string): boolean {
  const plain = text.replace(/<[^>]*>/g, " ").replace(/&[a-z]+;/gi, " ");
  return /\b(analytics|cookies?)\b/i.test(plain);
}

export function shouldShowAnalyticsNote(policyHtml: string | null): boolean {
  if (!policyHtml) return true;
  return !textMentionsAnalyticsOrCookies(policyHtml);
}

export function defaultGrantedConsent(): GaConsentSettings {
  return {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  };
}

export function defaultDeniedConsent(): GaConsentSettings {
  return {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  };
}

/**
 * Inline bootstrap for the document head. Runs during HTML parse, before React
 * effects, and queues Consent Mode defaults, then `js` and `config` once.
 * gtag.js drops ecommerce events that sit ahead of `config` in dataLayer,
 * which is how view_item was lost.
 */
export function gtagBootstrapSource(measurementId: string): string {
  if (!MEASUREMENT_ID.test(measurementId)) {
    throw new Error("Invalid GA4 measurement id");
  }
  const id = JSON.stringify(measurementId);
  return (
    "window.dataLayer=window.dataLayer||[];" +
    "window.gtag=window.gtag||function gtag(){window.dataLayer.push(arguments);};" +
    `if(window.${GA_CONFIG_FLAG}!==${id}){` +
    consentDefaultCommands() +
    "window.gtag('js',new Date());" +
    `window.gtag('config',${id});` +
    `window.${GA_CONFIG_FLAG}=${id};` +
    "}"
  );
}

function consentDefaultCommands(): string {
  const granted = JSON.stringify(defaultGrantedConsent());
  const denied = JSON.stringify({
    ...defaultDeniedConsent(),
    wait_for_update: CONSENT_WAIT_FOR_UPDATE_MS,
    region: [...CONSENT_DENIED_REGIONS],
  });
  return (
    `window.gtag('consent','default',${granted});` +
    `window.gtag('consent','default',${denied});`
  );
}

export function shopifyConsentToGtag(input: {
  analytics?: unknown;
  marketing?: unknown;
  saleOfData?: unknown;
}): GaConsentSettings {
  const analytics = isGrantedConsent(input.analytics) ? "granted" : "denied";
  const marketing = isGrantedConsent(input.marketing);
  const saleDenied = isDeniedConsent(input.saleOfData);
  const ads = marketing ? "granted" : "denied";
  const adsData = marketing && !saleDenied ? "granted" : "denied";
  return {
    ad_storage: ads,
    ad_user_data: adsData,
    ad_personalization: adsData,
    analytics_storage: analytics,
  };
}

export function isGrantedConsent(value: unknown): boolean {
  return (
    value === true || value === "true" || value === "yes" || value === "granted"
  );
}

export function isDeniedConsent(value: unknown): boolean {
  return (
    value === false || value === "false" || value === "no" || value === "denied"
  );
}

export function hasConsentDecision(value: unknown): boolean {
  return isGrantedConsent(value) || isDeniedConsent(value);
}

/** Queue a consent update. Returns false when the tag is disabled. */
export function updateGtagConsent(settings: GaConsentSettings): boolean {
  return sendGtag("consent", "update", settings);
}

/** Queue a GA4 ecommerce event. Returns false when the tag is disabled. */
export function trackEcommerce(
  eventName: GaEcommerceEvent,
  items: GaItem[],
): boolean {
  if (!gaMeasurementId()) return false;
  if (eventName !== "view_cart" && items.length === 0) return false;
  const params = ecommerceParams(items);
  if (!BEACON_EVENTS.has(eventName)) {
    return sendGtag("event", eventName, params);
  }
  // Beacon so the hit can leave with a navigation (checkout) or a quick move
  // to the cart page after add_to_cart. The caller must not cancel navigation.
  return sendGtag("event", eventName, {
    ...params,
    transport_type: "beacon",
  });
}

/**
 * Queue checkout_click and return. Does not navigate.
 *
 * The checkout control is an anchor. Leaving its default action in place lets
 * gtag's cross-domain linker decorate the href; beacon transport lets this
 * hit leave with that navigation. Returns false when GA is disabled or there
 * is nothing to report, which also leaves the anchor alone.
 */
export function trackCheckoutClick(items: GaItem[]): boolean {
  return trackEcommerce("checkout_click", items);
}

function sendGtag(...args: unknown[]): boolean {
  const gtag = ensureGtag();
  if (!gtag) return false;
  // Consent defaults, then config. An event already in the queue when gtag.js
  // starts is never delivered, even if `config` is pushed later by the snippet.
  ensureGaConfig(gtag);
  gtag(...args);
  return true;
}

function ensureGtag(): ((...args: unknown[]) => void) | null {
  if (typeof window === "undefined" || !gaMeasurementId()) return null;
  const gtagWindow = window as GtagWindow;
  gtagWindow.dataLayer = gtagWindow.dataLayer ?? [];
  if (typeof gtagWindow.gtag !== "function") {
    // Same queue shape as the gtag snippet: push `arguments`, not a plain array.
    gtagWindow.gtag = function gtag() {
      gtagWindow.dataLayer?.push(arguments);
    };
  }
  return gtagWindow.gtag;
}

function ensureGaConfig(gtag: (...args: unknown[]) => void) {
  const id = gaMeasurementId();
  if (!id || typeof window === "undefined") return;
  const gtagWindow = window as GtagWindow;
  if (gtagWindow[GA_CONFIG_FLAG] === id) return;
  const dataLayer = gtagWindow.dataLayer ?? [];
  if (!dataLayerHasConsentDefault(dataLayer)) {
    gtag("consent", "default", defaultGrantedConsent());
    gtag("consent", "default", {
      ...defaultDeniedConsent(),
      wait_for_update: CONSENT_WAIT_FOR_UPDATE_MS,
      region: [...CONSENT_DENIED_REGIONS],
    });
  }
  if (!dataLayerHasConfig(dataLayer, id)) {
    gtag("js", new Date());
    gtag("config", id);
  }
  gtagWindow[GA_CONFIG_FLAG] = id;
}

function dataLayerHasConfig(dataLayer: unknown[], measurementId: string) {
  return dataLayer.some((entry) => {
    const command = entry as { 0?: unknown; 1?: unknown };
    return command[0] === "config" && command[1] === measurementId;
  });
}

function dataLayerHasConsentDefault(dataLayer: unknown[]) {
  return dataLayer.some((entry) => {
    const command = entry as { 0?: unknown; 1?: unknown };
    return command[0] === "consent" && command[1] === "default";
  });
}

function normalizePrice(price: number | string | null | undefined): number {
  const value =
    typeof price === "number" ? price : Number.parseFloat(price ?? "");
  if (!Number.isFinite(value) || value < 0) return 0;
  return roundMoney(value);
}

function normalizeQuantity(quantity: number | null | undefined): number {
  if (
    typeof quantity !== "number" ||
    !Number.isFinite(quantity) ||
    quantity < 1
  ) {
    return 1;
  }
  return Math.round(quantity);
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}
