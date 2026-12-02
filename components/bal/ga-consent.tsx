"use client";

import { useEffect } from "react";
import {
  gaMeasurementId,
  hasConsentDecision,
  shopifyConsentToGtag,
  updateGtagConsent,
} from "lib/ga";

type ShopifyCustomerPrivacy = {
  shouldShowBanner?: () => boolean;
  currentVisitorConsent?: () => {
    analytics?: unknown;
    marketing?: unknown;
    sale_of_data?: unknown;
  };
};

type ConsentDetail = {
  analyticsAllowed?: unknown;
  marketingAllowed?: unknown;
  saleOfDataAllowed?: unknown;
  analytics?: unknown;
  marketing?: unknown;
  sale_of_data?: unknown;
};

function readShopifyPrivacy(): ShopifyCustomerPrivacy | undefined {
  const shopify = (
    window as Window & {
      Shopify?: { customerPrivacy?: ShopifyCustomerPrivacy };
    }
  ).Shopify;
  return shopify?.customerPrivacy;
}

function applyFromDetail(detail: ConsentDetail) {
  updateGtagConsent(
    shopifyConsentToGtag({
      analytics: detail.analyticsAllowed ?? detail.analytics,
      marketing: detail.marketingAllowed ?? detail.marketing,
      saleOfData: detail.saleOfDataAllowed ?? detail.sale_of_data,
    }),
  );
}

/**
 * Keeps Consent Mode in sync with Shopify's Customer Privacy banner.
 * Defaults are already set in the document head. This only sends `update`
 * after the visitor has a recorded choice, so a US visitor with no banner
 * keeps the granted default.
 */
export function GaConsentSync() {
  useEffect(() => {
    if (!gaMeasurementId()) return;

    const onCollected = (event: Event) => {
      const detail = (event as CustomEvent<ConsentDetail>).detail ?? {};
      applyFromDetail(detail);
    };
    document.addEventListener("visitorConsentCollected", onCollected);

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 20;

    const syncCurrent = () => {
      if (cancelled) return;
      const api = readShopifyPrivacy();
      if (!api) {
        attempts += 1;
        if (attempts < maxAttempts) window.setTimeout(syncCurrent, 250);
        return;
      }
      if (api.shouldShowBanner?.() === false) return;
      const current = api.currentVisitorConsent?.() ?? {};
      if (
        !hasConsentDecision(current.analytics) &&
        !hasConsentDecision(current.marketing) &&
        !hasConsentDecision(current.sale_of_data)
      ) {
        return;
      }
      applyFromDetail({
        analytics: current.analytics,
        marketing: current.marketing,
        sale_of_data: current.sale_of_data,
      });
    };

    syncCurrent();

    return () => {
      cancelled = true;
      document.removeEventListener("visitorConsentCollected", onCollected);
    };
  }, []);

  return null;
}
