import { test, expect } from "@playwright/test";

const pages = [
  ["/about", "Rooted in heritage"],
  ["/faq", "BAL Coffee FAQ"],
  ["/shipping", "Shipping & delivery"],
  ["/returns", "Returns & exchanges"],
  ["/contact", "Say hello"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms of Service"],
] as const;

for (const [path, heading] of pages) {
  test(`${path} renders`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
  });
}

test("SMS program terms and privacy are published", async ({ page }) => {
  await page.goto("/terms");
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Text message (SMS) order notifications",
    }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "BAL Coffee order notifications sends one text when your in-person event order is ready for pickup. We send it only if you tick the opt-in box on the order form. The text is transactional, never marketing.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText("Message frequency: one message per order."),
  ).toBeVisible();
  await expect(
    page.getByText("Message and data rates may apply."),
  ).toBeVisible();
  await expect(
    page.getByText("Reply STOP to opt out and HELP for help."),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Carriers are not liable for delayed or undelivered messages.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText("Consent is not a condition of purchase."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "privacy policy.", exact: true }),
  ).toHaveAttribute("href", "/privacy");

  await page.goto("/privacy");
  await expect(
    page.getByRole("heading", { level: 2, name: "SMS / mobile information" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "We collect your mobile number only to send the order-ready text you asked for.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Mobile information and SMS opt-in data and consent will not be shared with or sold to third parties or affiliates for marketing or promotional purposes.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      "It is shared only with our messaging provider (Twilio) to deliver the message.",
    ),
  ).toBeVisible();
  await expect(page.getByText("To opt out, reply STOP.")).toBeVisible();
  await expect(
    page.getByText(
      "We keep your mobile number and SMS opt-in only as long as needed to run the event and fulfill the order.",
    ),
  ).toBeVisible();
});

test("footer points at real pages and hides unknown socials", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Privacy Policy" }),
  ).toHaveAttribute("href", "/privacy");
  await expect(
    page.getByRole("link", { name: "Terms of Service" }),
  ).toHaveAttribute("href", "/terms");
  await expect(page.getByRole("link", { name: "FAQ" })).toHaveAttribute(
    "href",
    "/faq",
  );
  await expect(
    page.getByRole("link", { name: "Shipping & Delivery" }),
  ).toHaveAttribute("href", "/shipping");
  await expect(
    page.getByRole("link", { name: "Returns", exact: true }),
  ).toHaveAttribute("href", "/returns");
  await expect(page.getByRole("link", { name: "Wholesale" })).toHaveAttribute(
    "href",
    "/contact#wholesale",
  );
  await expect(page.getByRole("link", { name: "Careers" })).toHaveAttribute(
    "href",
    "/contact#careers",
  );
  await expect(page.getByRole("link", { name: "Contact Us" })).toHaveAttribute(
    "href",
    "/contact",
  );
  await expect(
    page.getByRole("link", { name: "Our Story", exact: true }),
  ).toHaveAttribute("href", "/about");
  await expect(page.getByRole("link", { name: "Email" })).toHaveAttribute(
    "href",
    "mailto:info@balcoffee.com",
  );
  await expect(page.getByRole("link", { name: "Instagram" })).toHaveAttribute(
    "href",
    "https://www.instagram.com/bal_coffeee/",
  );
  await expect(page.getByRole("link", { name: "TikTok" })).toHaveAttribute(
    "href",
    "https://www.tiktok.com/@balcoffee",
  );
  await expect(page.getByRole("link", { name: "Facebook" })).toHaveAttribute(
    "href",
    "https://www.facebook.com/profile.php?id=100093281075873",
  );
  await expect(page.getByRole("link", { name: "Drinks" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Café drinks" })).toHaveCount(0);
  await expect(page.getByText(/© \d{4} BAL Coffee/)).toBeVisible();
  await expect(page.getByText("© 2024")).toHaveCount(0);
  await expect(page.getByText(/15% off/i)).toHaveCount(0);
  await expect(page.getByText(/subscribe and save/i)).toHaveCount(0);
});

const freeShippingRoutes = [
  "/",
  "/products",
  "/date-seed-coffee",
  "/date-seed-coffee-vs-coffee",
  "/how-to-make-date-seed-coffee",
  "/caffeine-free-latte",
  "/caffeine-free-coffee-gift-guide",
  "/products/datespresso",
  "/products/groundate",
  "/products/eastern-brew",
  "/faq",
  "/shipping",
  "/returns",
  "/about",
  "/contact",
  "/cart",
  "/journal",
] as const;

test("no page claims free shipping", async ({ page }) => {
  for (const route of freeShippingRoutes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    const html = await page.content();
    expect(html, route).not.toMatch(/free shipping/i);
    expect(html, route).not.toMatch(/unlocked free/i);
    expect(html, route).not.toMatch(/shipping over \$50/i);
  }
});

test("date seed coffee landing page is indexable", async ({
  page,
  request,
}) => {
  const response = await page.goto("/date-seed-coffee");
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(
    "Date Seed Coffee (Date Pit Coffee): Buy Caffeine-Free | BAL",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Date seed coffee (date pit coffee): roasted date seeds brewed like coffee, caffeine-free and acid-free. BAL 12 oz bags, $26.99 each, shipped internationally.",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/date-seed-coffee$/,
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Date seed coffee: what it is, and where to buy it in the US",
  );
  await expect(
    page.getByRole("link", { name: "DateSpresso, for espresso" }).first(),
  ).toHaveAttribute("href", "/products/datespresso");
  await expect(
    page
      .getByRole("link", { name: "GrounDate, for drip and French press" })
      .first(),
  ).toHaveAttribute("href", "/products/groundate");
  await expect(
    page
      .getByRole("link", { name: "Eastern Brew, for a Turkish-style cup" })
      .first(),
  ).toHaveAttribute("href", "/products/eastern-brew");
  await expect(
    page.getByText("dual-wall filter or a stronger setting"),
  ).toBeVisible();
  await expect(
    page.getByText("1:4 ratio (1 part GrounDate grounds to 4 parts water)"),
  ).toBeVisible();
  await expect(page.getByText("one heaping teaspoon")).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Choose your brew",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Where to buy date seed coffee in the US, and the price",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "What does date seed coffee taste like?",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Date pit coffee is date seed coffee",
    }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Date seed coffee price",
      exact: true,
    }),
  ).toHaveCount(0);
  await expect(
    page
      .getByText(
        "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
      )
      .first(),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "how to roast date seeds" }),
  ).toHaveAttribute(
    "href",
    "/how-to-make-date-seed-coffee#roast-date-seeds-at-home",
  );
  await expect(
    page.getByRole("link", { name: "sample offer" }),
  ).toHaveAttribute("href", "/#sample");
  await expect(page.getByText(/what our customers say/i)).toHaveCount(0);
  await expect(page.getByText(/\borganic\b/i)).toHaveCount(0);
  await expect(page.getByText(/best seller/i)).toHaveCount(0);
  await expect(page.getByText(/free shipping/i)).toHaveCount(0);
  const jsonLd = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("\n");
  expect(jsonLd).toContain('"@type":"WebPage"');
  expect(jsonLd).toContain('"@type":"BreadcrumbList"');
  expect(jsonLd).toContain('"@type":"ItemList"');
  expect(jsonLd).toContain('"@type":"FAQPage"');
  expect(jsonLd).toContain('"@type":"Offer"');
  expect(jsonLd).toContain('"priceCurrency":"USD"');
  expect(jsonLd).toContain("/date-seed-coffee#webpage");
  expect(jsonLd).toContain("/products/datespresso");
  expect(jsonLd).toContain("/products/groundate");
  expect(jsonLd).toContain("/products/eastern-brew");
  expect(jsonLd).not.toContain('"@type":"Product"');
  expect(jsonLd).not.toContain("aggregateRating");
  expect(jsonLd).not.toContain("AggregateRating");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("/date-seed-coffee");
});

test("how-to page answers roasting at home and links out to sources", async ({
  page,
}) => {
  const response = await page.goto("/how-to-make-date-seed-coffee");
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(
    "How to Make Date Seed Coffee: Step-by-Step Ratios",
  );
  await expect(
    page.getByRole("link", { name: "date seed coffee", exact: true }),
  ).toHaveAttribute("href", "/date-seed-coffee");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "How to make coffee from date seeds, step by step",
  );
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Can you roast date seeds for coffee at home?",
    }),
  ).toBeVisible();
  await expect(
    page.getByText(/BAL does not publish its roast settings/),
  ).toBeVisible();
  await expect(page.getByText(/350–400°F/).first()).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Roasting at home vs a bag" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Closed Loop Cooking" }),
  ).toHaveAttribute(
    "href",
    "https://closedloopcooking.com/caffeine-free-date-seed-coffee/",
  );
  await expect(page.getByRole("link", { name: "PlantYou" })).toHaveAttribute(
    "href",
    "https://plantyou.com/date-seed-coffee/",
  );
  await expect(
    page.getByRole("link", { name: "Tasting Table" }),
  ).toHaveAttribute(
    "href",
    "https://www.tastingtable.com/1588489/roast-date-seeds-coffee/",
  );
  await expect(
    page.getByRole("link", { name: "Green Prophet" }),
  ).toHaveAttribute(
    "href",
    "https://www.greenprophet.com/2025/08/brew-a-cup-of-delicious-date-seed-coffee/",
  );
  const jsonLd = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("\n");
  expect(jsonLd).toContain("How do you roast date seeds for coffee?");
  expect(jsonLd).toContain("How many date pits make a cup?");
  expect(jsonLd).toContain("not BAL's roast settings");
});

test("café drinks stay hidden", async ({ page }) => {
  const response = await page.goto("/drinks");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Page not found",
  );
  await expect(page.getByRole("link", { name: "Drinks" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Café drinks" })).toHaveCount(0);
});

test("product page does not offer a fake subscription", async ({ page }) => {
  await page.goto("/products/datespresso");
  await expect(page.getByText(/subscribe & save/i)).toHaveCount(0);
  await expect(page.getByText(/free shipping/i)).toHaveCount(0);
  await expect(
    page
      .getByText(
        /US shipping:? \$9\.99 for one bag, \$12\.99 for 2(\+| or more)/i,
      )
      .first(),
  ).toBeVisible();
  const canonical = page.locator('link[rel="canonical"]');
  await expect(canonical).toHaveAttribute("href", /\/products\/datespresso$/);
  const jsonLd = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("\n");
  expect(jsonLd).toContain('"@type":"Product"');
  expect(jsonLd).toContain('"@type":"Organization"');
  expect(jsonLd).not.toContain("aggregateRating");
  expect(jsonLd).not.toContain("842");
  await expect(page.getByText("842")).toHaveCount(0);
  await expect(page.getByText("Sarah M.")).toHaveCount(0);
  await expect(page.getByText("James L.")).toHaveCount(0);
  await expect(page.getByText("Priya K.")).toHaveCount(0);
  await expect(page.getByText(/what our customers say/i)).toHaveCount(0);
  await expect(page.getByText(/prebiotic/i)).toHaveCount(0);
  await expect(page.getByText(/gut health/i)).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Ingredients" }),
  ).toBeVisible();
  const image = page.locator("img[alt*='DateSpresso']").first();
  await expect(image).toBeVisible();
  const widthAttr = Number((await image.getAttribute("width")) || 0);
  const rendered = (await image.boundingBox())?.width ?? 0;
  expect(Math.max(widthAttr, rendered)).toBeGreaterThan(0);
  if (widthAttr) {
    expect(widthAttr).toBeLessThan(2000);
  }
});

test("gift guide is indexable and uses approved shipping copy", async ({
  page,
  request,
}) => {
  const response = await page.goto("/caffeine-free-coffee-gift-guide");
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(
    "Gifts for Decaf Coffee Lovers: Caffeine-Free Guide | BAL",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Gift ideas for decaf coffee lovers: caffeine-free date seed coffee for espresso, drip or a Turkish-style cup. 100% date seeds, $26.99 a bag. Ships from Houston.",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/caffeine-free-coffee-gift-guide$/,
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Gifts for decaf coffee lovers: a caffeine-free date seed coffee gift guide",
  );
  await expect(
    page
      .getByText(
        "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
      )
      .first(),
  ).toBeVisible();
  await expect(
    page
      .getByText("US shipping is $9.99 for one bag, $12.99 for 2 or more bags.")
      .first(),
  ).toBeVisible();
  await expect(page.getByText("judy@")).toHaveCount(0);
  await expect(page.getByText(/2–3 business days/)).toHaveCount(0);
  await expect(page.getByText(/calculated at checkout/i)).toHaveCount(0);
  await expect(page.getByText(/free shipping/i)).toHaveCount(0);
  await expect(page.getByText(/\borganic\b/i)).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Frequently asked questions" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Is date seed coffee the same as decaf coffee?",
    }),
  ).toBeVisible();
  const jsonLd = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("\n");
  expect(jsonLd).toContain('"@type":"WebPage"');
  expect(jsonLd).toContain('"@type":"Article"');
  expect(jsonLd).toContain('"@type":"BreadcrumbList"');
  expect(jsonLd).toContain('"@type":"FAQPage"');
  expect(jsonLd).toContain("/caffeine-free-coffee-gift-guide#webpage");
  expect(jsonLd).not.toContain('"@type":"Product"');
  expect(jsonLd).not.toContain("judy@");
  expect(jsonLd).toContain(
    "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
  );
  const hero = page.getByRole("img", {
    name: "Three BAL date seed coffee bags, DateSpresso, GrounDate and Eastern Brew, with dates in front",
  });
  await expect(hero).toBeVisible();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("/caffeine-free-coffee-gift-guide");
  await expect(
    page.getByRole("link", { name: "Caffeine-free gift guide" }).first(),
  ).toHaveAttribute("href", "/caffeine-free-coffee-gift-guide");
});

test("coffee alternatives page is indexable and uses approved shipping copy", async ({
  page,
  request,
}) => {
  const response = await page.goto("/coffee-alternatives");
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(
    "Caffeine-Free Coffee Alternatives to Buy | BAL",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Buy a caffeine-free coffee alternative made from 100% roasted date seeds. Acid-free, brewed like coffee. $26.99 per 12 oz bag. Ships from Houston.",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/coffee-alternatives$/,
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Caffeine-free coffee alternatives you can buy",
  );
  await expect(
    page.getByText(
      "BAL date seed coffee is a caffeine-free coffee alternative made from 100% roasted date seeds.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "date seed coffee", exact: true }),
  ).toHaveAttribute("href", "/date-seed-coffee");
  await expect(
    page.getByRole("link", { name: "shop the 12 oz bags", exact: true }),
  ).toHaveAttribute("href", "/products");
  await expect(
    page
      .getByText(
        "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
      )
      .first(),
  ).toBeVisible();
  await expect(
    page
      .getByText(
        "US shipping is $9.99 for one bag, $12.99 for 2 or more bags. Those rates are US-only.",
      )
      .first(),
  ).toBeVisible();
  await expect(
    page
      .getByText(
        "International shipping is charged at the carrier's actual cost, calculated at checkout.",
      )
      .first(),
  ).toBeVisible();
  await expect(page.getByText("judy@")).toHaveCount(0);
  await expect(page.getByText(/free shipping/i)).toHaveCount(0);
  await expect(page.getByText(/\borganic\b/i)).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Frequently asked questions" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Is decaf coffee caffeine-free?",
    }),
  ).toBeVisible();
  const jsonLd = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("\n");
  expect(jsonLd).toContain('"@type":"WebPage"');
  expect(jsonLd).toContain('"@type":"Article"');
  expect(jsonLd).toContain('"@type":"BreadcrumbList"');
  expect(jsonLd).toContain('"@type":"FAQPage"');
  expect(jsonLd).toContain("/coffee-alternatives#webpage");
  expect(jsonLd).not.toContain('"@type":"Product"');
  expect(jsonLd).not.toContain("judy@");
  expect(jsonLd).toContain(
    "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
  );
  const hero = page.getByRole("img", {
    name: "A prepared cup of DateSpresso date seed coffee beside the bag, a pitcher of milk, and dates",
  });
  await expect(hero).toBeVisible();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain("/coffee-alternatives");
  await expect(
    page
      .locator("footer")
      .getByRole("link", { name: "Coffee alternatives", exact: true }),
  ).toHaveAttribute("href", "/coffee-alternatives");
});

test("Bing site verification file is served", async ({ request }) => {
  const response = await request.get("/BingSiteAuth.xml");
  expect(response.status()).toBe(200);
  expect(await response.text()).toBe(
    '<?xml version="1.0"?>\n<users>\n\t<user>6F96F76FD609A410CE8E8B7AF7F271D3</user>\n</users>\n',
  );
});

test("llms.txt is plain text with approved claims and no judy@", async ({
  request,
}) => {
  const response = await request.get("/llms.txt");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"] ?? "").toMatch(/text\/plain/);
  const body = await response.text();
  expect(body).toContain("info@balcoffee.com");
  expect(body).not.toContain("judy@");
  expect(body).toContain("https://www.balcoffee.com/products/datespresso");
  expect(body).toContain("https://www.balcoffee.com/products/eastern-brew");
  expect(body).toContain("https://www.balcoffee.com/#sample");
  expect(body).toMatch(/US shipping is \$9\.99/);
  expect(body).toMatch(/\$12\.99/);
  expect(body).toMatch(/Those rates are US-only/);
  expect(body).toMatch(/carrier's actual cost, calculated at checkout/);
  expect(body).not.toMatch(/free shipping/i);
  expect(body).not.toMatch(/\borganic\b/i);
});
