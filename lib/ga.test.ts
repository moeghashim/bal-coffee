import assert from "node:assert/strict";
import vm from "node:vm";
import { afterEach, test } from "node:test";
import {
  CONSENT_DENIED_REGIONS,
  cartLinesToGaItems,
  ecommerceParams,
  gaEnabledForDeployment,
  gaMeasurementId,
  gtagBootstrapSource,
  isShopifyGaItemId,
  shouldShowAnalyticsNote,
  shopifyConsentToGtag,
  shopifyGaItemId,
  shopifyGidNumber,
  textMentionsAnalyticsOrCookies,
  toGaItem,
  trackCheckoutClick,
  trackEcommerce,
  updateGtagConsent,
  type GaItem,
} from "./ga.ts";

const MEASUREMENT_ID = "G-TESTBAL01";

const item: GaItem = {
  item_id: "shopify_US_3_9",
  item_name: "DateSpresso",
  price: 27,
  quantity: 1,
  currency: "USD",
};

afterEach(() => {
  delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  delete (globalThis as { window?: unknown }).window;
});

function installWindow() {
  const dataLayer: unknown[] = [];
  const win = {
    dataLayer,
    setTimeout: globalThis.setTimeout.bind(globalThis),
  };
  (globalThis as { window?: unknown }).window = win;
  return win;
}

function queuedEvents() {
  const dataLayer = (globalThis as { window?: { dataLayer?: unknown[] } })
    .window?.dataLayer;
  return (dataLayer ?? []).map((entry) => {
    const command = entry as { 0?: unknown; 1?: unknown; 2?: unknown };
    return {
      command: command[0],
      name: command[1],
      params: command[2] as {
        currency?: string;
        value?: number;
        items?: GaItem[];
        transport_type?: string;
        event_callback?: unknown;
        ad_storage?: string;
        analytics_storage?: string;
        region?: string[];
        wait_for_update?: number;
      },
    };
  });
}

function ecommerceEvents() {
  return queuedEvents().filter((event) => event.command === "event");
}

test("measurement id is absent unless the env var is a GA4 id", () => {
  delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  assert.equal(gaMeasurementId(), undefined);

  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "   ";
  assert.equal(gaMeasurementId(), undefined);

  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "GTM-ABC123";
  assert.equal(gaMeasurementId(), undefined);

  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-BAD ID";
  assert.equal(gaMeasurementId(), undefined);

  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = `  ${MEASUREMENT_ID}  `;
  assert.equal(gaMeasurementId(), MEASUREMENT_ID);
});

test("Shopify item ids match the checkout Google channel form", () => {
  assert.equal(
    shopifyGidNumber("gid://shopify/Product/9064424407339"),
    "9064424407339",
  );
  assert.equal(
    shopifyGidNumber("gid://shopify/ProductVariant/48624762913067"),
    "48624762913067",
  );
  assert.equal(shopifyGidNumber("48624762913067"), "48624762913067");
  assert.equal(
    shopifyGidNumber("gid://shopify/ProductVariant/DateSpresso"),
    undefined,
  );
  assert.equal(
    shopifyGaItemId(
      "gid://shopify/Product/9064424407339",
      "gid://shopify/ProductVariant/48624762913067",
    ),
    "shopify_US_9064424407339_48624762913067",
  );
  assert.equal(
    shopifyGaItemId("gid://shopify/Product/1", undefined),
    undefined,
  );
  assert.equal(isShopifyGaItemId("shopify_US_3_9"), true);
  assert.equal(isShopifyGaItemId("gid://shopify/ProductVariant/9"), false);
});

test("ecommerce items carry the Shopify Google id, name, price, quantity, and USD", () => {
  assert.equal(toGaItem({ itemName: "DateSpresso", price: 27 }), null);
  assert.equal(
    toGaItem({
      itemId: "gid://shopify/ProductVariant/9",
      itemName: "DateSpresso",
      price: 27,
    }),
    null,
  );
  assert.deepEqual(
    toGaItem({
      productId: "gid://shopify/Product/3",
      variantId: "gid://shopify/ProductVariant/9",
      itemName: "DateSpresso",
      price: "27.005",
      quantity: 2,
    }),
    {
      item_id: "shopify_US_3_9",
      item_name: "DateSpresso",
      price: 27.01,
      quantity: 2,
      currency: "USD",
    },
  );
  assert.deepEqual(
    toGaItem({
      itemId: "shopify_US_3_9",
      itemName: "DateSpresso",
      price: 27,
    }),
    {
      item_id: "shopify_US_3_9",
      item_name: "DateSpresso",
      price: 27,
      quantity: 1,
      currency: "USD",
    },
  );

  const params = ecommerceParams([
    {
      item_id: "shopify_US_3_9",
      item_name: "DateSpresso",
      price: 27,
      quantity: 2,
      currency: "USD",
    },
  ]);
  assert.equal(params.currency, "USD");
  assert.equal(params.value, 54);
  assert.deepEqual(Object.keys(params).sort(), ["currency", "items", "value"]);
  assert.deepEqual(Object.keys(params.items[0] ?? {}).sort(), [
    "currency",
    "item_id",
    "item_name",
    "price",
    "quantity",
  ]);
});

test("cart lines map to Shopify Google item ids without customer fields", () => {
  const items = cartLinesToGaItems([
    {
      quantity: 2,
      merchandise: {
        id: "gid://shopify/ProductVariant/9",
        title: "Default Title",
        product: { id: "gid://shopify/Product/3", title: "GrounDate" },
      },
      cost: { amountPerQuantity: { amount: "24.00" } },
    },
    { quantity: 1, merchandise: { title: "Missing id" } },
    {
      quantity: 1,
      merchandise: {
        id: "gid://shopify/ProductVariant/8",
        title: "No product id",
      },
    },
  ]);
  assert.equal(items.length, 1);
  assert.equal(items[0]?.item_id, "shopify_US_3_9");
  assert.equal(items[0]?.item_name, "GrounDate");
  assert.equal(items[0]?.price, 24);
  assert.equal(items[0]?.quantity, 2);
  assert.equal(JSON.stringify(items).includes("@"), false);
});

test("events do not touch dataLayer when the measurement id is unset", () => {
  installWindow();
  assert.equal(trackEcommerce("view_item", [item]), false);
  assert.equal(trackEcommerce("add_to_cart", [item]), false);
  assert.equal(trackEcommerce("view_cart", []), false);
  assert.equal(trackCheckoutClick([item]), false);
  assert.equal(
    updateGtagConsent({
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    }),
    false,
  );
  assert.deepEqual(queuedEvents(), []);
});

test("events queue on dataLayer when the measurement id is set", () => {
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = MEASUREMENT_ID;
  installWindow();

  assert.equal(trackEcommerce("view_item", [item]), true);
  assert.equal(trackEcommerce("add_to_cart", [item]), true);
  assert.equal(trackEcommerce("view_cart", []), true);
  assert.equal(trackEcommerce("checkout_click", []), false);
  assert.equal(trackCheckoutClick([]), false);

  const events = ecommerceEvents();
  assert.deepEqual(
    events.map((event) => event.name),
    ["view_item", "add_to_cart", "view_cart"],
  );
  for (const event of events) {
    assert.equal(event.command, "event");
    assert.equal(event.params.currency, "USD");
    assert.equal(JSON.stringify(event.params).includes("@"), false);
  }
  assert.equal(events[0]?.params.transport_type, undefined);
  assert.equal(events[1]?.params.transport_type, "beacon");
  assert.equal(events[2]?.params.transport_type, undefined);
  assert.equal(events[2]?.params.items?.length, 0);

  const queued = queuedEvents();
  assert.deepEqual(
    queued.map((event) => event.command),
    ["consent", "consent", "js", "config", "event", "event", "event"],
  );
  assert.equal(queued[0]?.name, "default");
  assert.equal(queued[0]?.params.analytics_storage, "granted");
  assert.equal(queued[1]?.name, "default");
  assert.equal(queued[1]?.params.analytics_storage, "denied");
  assert.ok(queued[1]?.params.region?.includes("GB"));
  assert.ok(queued[1]?.params.region?.includes("DE"));
  assert.ok(queued[1]?.params.region?.includes("CH"));
  assert.equal(queued[1]?.params.wait_for_update, 500);
  assert.ok(queued[2]?.name instanceof Date);
  assert.equal(queued[3]?.name, MEASUREMENT_ID);
  assert.equal(queued.filter((event) => event.command === "config").length, 1);
  assert.equal(queued.filter((event) => event.command === "consent").length, 2);
});

test("checkout_click queues beacon params and does not navigate", () => {
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = MEASUREMENT_ID;
  const win = installWindow() as {
    location?: { href?: string; assign?: (url: string) => void };
  };
  let assigned = 0;
  win.location = {
    href: "https://www.balcoffee.com/cart",
    assign: () => {
      assigned += 1;
    },
  };

  assert.equal(trackCheckoutClick([item]), true);
  assert.equal(assigned, 0);
  assert.equal(win.location.href, "https://www.balcoffee.com/cart");

  const event = ecommerceEvents().find(
    (queued) => queued.name === "checkout_click",
  );
  assert.equal(event?.command, "event");
  assert.equal(event?.name, "checkout_click");
  assert.equal(event?.params.currency, "USD");
  assert.equal(event?.params.value, 27);
  assert.equal(event?.params.transport_type, "beacon");
  assert.equal(event?.params.event_callback, undefined);
  assert.deepEqual(event?.params.items, [item]);
  assert.equal(JSON.stringify(event?.params).includes("@"), false);
  const names = queuedEvents().map((queued) => queued.name);
  assert.equal(names.includes("begin_checkout"), false);
  assert.equal(names.includes("purchase"), false);
  assert.ok(
    queuedEvents().findIndex((queued) => queued.command === "config") <
      queuedEvents().findIndex((queued) => queued.name === "checkout_click"),
  );
});

test("bootstrap sets consent defaults before config, and events do not repeat them", () => {
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = MEASUREMENT_ID;
  const win = installWindow();
  vm.runInNewContext(gtagBootstrapSource(MEASUREMENT_ID), { window: win });
  assert.equal(trackEcommerce("view_item", [item]), true);
  assert.equal(trackEcommerce("add_to_cart", [item]), true);
  assert.equal(trackCheckoutClick([item]), true);

  const queued = queuedEvents();
  assert.deepEqual(
    queued.map((event) => event.command),
    ["consent", "consent", "js", "config", "event", "event", "event"],
  );
  assert.equal(queued[3]?.name, MEASUREMENT_ID);
  assert.deepEqual(
    ecommerceEvents().map((event) => event.name),
    ["view_item", "add_to_cart", "checkout_click"],
  );
  const added = ecommerceEvents().find((event) => event.name === "add_to_cart");
  const checkout = ecommerceEvents().find(
    (event) => event.name === "checkout_click",
  );
  assert.equal(added?.params.transport_type, "beacon");
  assert.equal(checkout?.params.transport_type, "beacon");
  assert.equal(checkout?.params.currency, "USD");
  assert.equal(
    queued.some(
      (event) => event.name === "begin_checkout" || event.name === "purchase",
    ),
    false,
  );
  const source = gtagBootstrapSource(MEASUREMENT_ID);
  const consentAt = source.indexOf("gtag('consent','default'");
  const configAt = source.indexOf(
    `gtag('config',${JSON.stringify(MEASUREMENT_ID)})`,
  );
  assert.ok(consentAt >= 0 && consentAt < configAt);
  for (const region of CONSENT_DENIED_REGIONS) {
    assert.ok(source.includes(`"${region}"`), region);
  }
});

test("Shopify consent maps analytics and marketing without inventing a grant", () => {
  assert.deepEqual(shopifyConsentToGtag({ analytics: true, marketing: true }), {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
  assert.deepEqual(
    shopifyConsentToGtag({
      analytics: true,
      marketing: true,
      saleOfData: false,
    }),
    {
      ad_storage: "granted",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted",
    },
  );
  assert.deepEqual(shopifyConsentToGtag({}), {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
});

test("consent updates queue after the default and do not navigate", () => {
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = MEASUREMENT_ID;
  installWindow();
  assert.equal(
    updateGtagConsent({
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
    }),
    true,
  );
  const updates = queuedEvents().filter(
    (event) => event.command === "consent" && event.name === "update",
  );
  assert.equal(updates.length, 1);
  assert.equal(updates[0]?.params.analytics_storage, "granted");
});

test("checkout_click is a no-op before the document exists", () => {
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = MEASUREMENT_ID;
  delete (globalThis as { window?: unknown }).window;
  assert.equal(trackCheckoutClick([item]), false);
});

test("analytics note is added only when the policy never mentions it", () => {
  assert.equal(shouldShowAnalyticsNote(null), true);
  assert.equal(shouldShowAnalyticsNote("<p>How we handle an order.</p>"), true);
  assert.equal(
    textMentionsAnalyticsOrCookies(
      "through the use of cookies and similar technologies",
    ),
    true,
  );
  assert.equal(
    textMentionsAnalyticsOrCookies("payment processing, data analytics"),
    true,
  );
  assert.equal(
    shouldShowAnalyticsNote(
      "<p>through the use of cookies and similar technologies</p>",
    ),
    false,
  );
});

test("GA stays off on Vercel preview deployments only", () => {
  assert.equal(gaEnabledForDeployment("preview"), false);
  assert.equal(gaEnabledForDeployment("production"), true);
  assert.equal(gaEnabledForDeployment("development"), true);
  assert.equal(gaEnabledForDeployment(undefined), true);
});
