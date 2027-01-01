import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { IN_STOCK } from "./merchant-listing.ts";
import {
  brewRows,
  brewTip,
  caffeine,
  cardSummaries,
  chooseIntro,
  chooseNote,
  closeBody,
  facts,
  faqs,
  ingredientsLine,
  intro,
  makeSteps,
  tasteBullets,
  tasteClose,
  tasteIntro,
  whatIs,
  whereToBuy,
  whereToBuyTitle,
} from "./date-seed-coffee.ts";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  itemListJsonLd,
  webPageJsonLd,
} from "./structured-data.ts";

const seoSource = readFileSync(new URL("./seo.ts", import.meta.url), "utf8");

const pageSeo = {
  home: {
    primary: "BAL Coffee; caffeine-free coffee alternative",
    title: "BAL Coffee | Caffeine-Free Coffee Alternative from Houston",
    description:
      "A naturally caffeine-free coffee alternative roasted from 100% date seeds. Acid-free, no additives, three 12 oz bags. Shipped from Houston, TX.",
  },
  dateSeedCoffee: {
    primary: "date seed coffee",
    title: "Date Seed Coffee (Date Pit Coffee): Buy Caffeine-Free | BAL",
    description:
      "Date seed coffee (date pit coffee): roasted date seeds brewed like coffee, caffeine-free and acid-free. BAL 12 oz bags, $26.99 each, shipped internationally.",
    h1: "Date seed coffee: what it is, and where to buy it in the US",
  },
  products: {
    primary: "buy date seed coffee",
    title: "Shop Date Seed Coffee: DateSpresso, GrounDate & Eastern Brew",
    description:
      "Shop date seed coffee from BAL: DateSpresso for espresso, GrounDate for drip and French press, Eastern Brew for a Turkish-style cup. $26.99 per 12 oz bag.",
  },
  faq: {
    title: "BAL Coffee FAQ: Orders, Shipping, Caffeine & Brewing",
    description:
      "Questions about ordering, shipping and tracking BAL Coffee, plus quick answers on caffeine and brewing date seed coffee.",
    h1: "BAL Coffee FAQ",
  },
  datespresso: {
    title: "DateSpresso | Date Seed Espresso, Caffeine-Free | BAL Coffee",
  },
  groundate: {
    title: "GrounDate | Caffeine-Free Drip Date Seed Coffee | BAL",
  },
  "eastern-brew": {
    title: "Eastern Brew | Turkish-Style Coffee, Caffeine-Free | BAL",
  },
  giftGuide: {
    primary: "gifts for decaf coffee lovers",
    title: "Gifts for Decaf Coffee Lovers: Caffeine-Free Guide | BAL",
    description:
      "Gift ideas for decaf coffee lovers: caffeine-free date seed coffee for espresso, drip or a Turkish-style cup. 100% date seeds, $26.99 a bag. Ships from Houston.",
    h1: "Gifts for decaf coffee lovers: a caffeine-free date seed coffee gift guide",
  },
} as const;

const forbidden =
  /\borganic\b|free shipping|best seller|prebiotic|digestion|\bgut\b|pregnan|blood sugar|antioxidant|\bvegan\b|weight loss|cholesterol/i;

test("landing page copy stays inside the allowed claims", () => {
  const copy = JSON.stringify({
    intro,
    whatIs,
    whereToBuy,
    whereToBuyTitle,
    tasteIntro,
    tasteBullets,
    tasteClose,
    makeSteps,
    ingredientsLine,
    caffeine,
    chooseIntro,
    chooseNote,
    cardSummaries,
    facts,
    brewRows,
    brewTip,
    faqs,
    closeBody,
  });
  assert.equal(forbidden.test(copy), false);
  assert.equal(facts.includes("Acid-free"), true);
  assert.equal(facts.includes("100% date seeds"), true);
  assert.match(intro, /^Date seed coffee, also called date pit coffee/);
  assert.match(intro, /naturally caffeine-free and acid-free/);
  assert.match(intro, /Three 12 oz bags, \$26\.99 each/);
  assert.match(JSON.stringify(whatIs), /date pit coffee/);
  assert.match(whereToBuyTitle, /Where to buy date seed coffee/);
  assert.match(whereToBuyTitle, /price/);
  assert.doesNotMatch(brewRows[0].brief, /18 to 20 grams/);
  assert.match(brewRows[0].brief, /dual-wall/);
  assert.match(brewRows[1].brief, /1:4/);
  assert.match(brewRows[1].brief, /12-24 hours/);
  assert.doesNotMatch(brewRows[1].brief, /1 to 2 teaspoons|just off the boil/);
  assert.match(brewRows[2].brief, /heaping teaspoon/);
  assert.match(brewRows[2].brief, /2 oz/);
  assert.equal(brewRows[2].slug, "eastern-brew");
  assert.match(
    JSON.stringify(whereToBuy),
    /Ships in 1–2 business days; most orders arrive in 2–5 business days\./,
  );
  assert.match(
    JSON.stringify(whereToBuy),
    /International shipping is charged at the carrier's actual cost at checkout/,
  );
  assert.match(JSON.stringify(whereToBuy), /#sample/);
  assert.match(
    JSON.stringify(whereToBuy),
    /how-to-make-date-seed-coffee#roast-date-seeds-at-home/,
  );
});

test("organization JSON-LD spreads the shared merchant return policy", () => {
  assert.match(seoSource, /\.\.\.organizationCommerceFields\(url\)/);
  assert.match(
    seoSource,
    /export function organizationJsonLd[\s\S]*"@type": "Organization"/,
  );
});

test("organization JSON-LD uses the brand logo asset and sameAs profiles", async () => {
  const { ORGANIZATION_SAME_AS } = await import("./social.ts");
  assert.match(
    seoSource,
    /ORGANIZATION_LOGO_PATH = "\/brand\/bal-coffee-logo\.png"/,
  );
  assert.match(seoSource, /sameAs:\s*\[\.\.\.ORGANIZATION_SAME_AS\]/);
  assert.match(seoSource, /from "lib\/social"/);
  assert.doesNotMatch(seoSource, /logo:\s*`\$\{url\}\/favicon\.ico`/);
  assert.equal(ORGANIZATION_SAME_AS.length >= 3, true);
  assert.ok(ORGANIZATION_SAME_AS.every((href) => href.startsWith("https://")));
});

test("approved titles are the strings shipped in lib/seo.ts", () => {
  for (const value of [
    pageSeo.home.title,
    pageSeo.home.description,
    pageSeo.home.primary,
    pageSeo.dateSeedCoffee.title,
    pageSeo.dateSeedCoffee.description,
    pageSeo.dateSeedCoffee.h1,
    pageSeo.dateSeedCoffee.primary,
    pageSeo.products.title,
    pageSeo.products.description,
    pageSeo.products.primary,
    pageSeo.faq.title,
    pageSeo.faq.description,
    pageSeo.faq.h1,
    pageSeo.datespresso.title,
    pageSeo.groundate.title,
    pageSeo["eastern-brew"].title,
    pageSeo.giftGuide.title,
    pageSeo.giftGuide.description,
    pageSeo.giftGuide.h1,
    pageSeo.giftGuide.primary,
  ]) {
    assert.equal(seoSource.includes(value), true, value);
  }
});

test("date seed coffee metadata matches the approved title and description", () => {
  assert.equal(
    pageSeo.dateSeedCoffee.title,
    "Date Seed Coffee (Date Pit Coffee): Buy Caffeine-Free | BAL",
  );
  assert.equal(pageSeo.dateSeedCoffee.title.length, 59);
  assert.equal(
    pageSeo.dateSeedCoffee.description,
    "Date seed coffee (date pit coffee): roasted date seeds brewed like coffee, caffeine-free and acid-free. BAL 12 oz bags, $26.99 each, shipped internationally.",
  );
  assert.equal(pageSeo.dateSeedCoffee.description.length, 157);
  assert.equal(
    pageSeo.dateSeedCoffee.h1,
    "Date seed coffee: what it is, and where to buy it in the US",
  );
  assert.equal(pageSeo.dateSeedCoffee.primary, "date seed coffee");
});

test("home, shop, and faq titles are retargeted and product titles stay", () => {
  assert.equal(
    pageSeo.home.title,
    "BAL Coffee | Caffeine-Free Coffee Alternative from Houston",
  );
  assert.equal(pageSeo.home.title.length, 58);
  assert.equal(
    pageSeo.home.description,
    "A naturally caffeine-free coffee alternative roasted from 100% date seeds. Acid-free, no additives, three 12 oz bags. Shipped from Houston, TX.",
  );
  assert.equal(pageSeo.home.description.length, 143);
  assert.equal(
    pageSeo.home.primary,
    "BAL Coffee; caffeine-free coffee alternative",
  );

  assert.equal(
    pageSeo.products.title,
    "Shop Date Seed Coffee: DateSpresso, GrounDate & Eastern Brew",
  );
  assert.equal(pageSeo.products.title.length, 60);
  assert.equal(
    pageSeo.products.description,
    "Shop date seed coffee from BAL: DateSpresso for espresso, GrounDate for drip and French press, Eastern Brew for a Turkish-style cup. $26.99 per 12 oz bag.",
  );
  assert.equal(pageSeo.products.description.length, 154);
  assert.equal(pageSeo.products.primary, "buy date seed coffee");

  assert.equal(
    pageSeo.faq.title,
    "BAL Coffee FAQ: Orders, Shipping, Caffeine & Brewing",
  );
  assert.equal(pageSeo.faq.title.length, 52);
  assert.equal(
    pageSeo.faq.description,
    "Questions about ordering, shipping and tracking BAL Coffee, plus quick answers on caffeine and brewing date seed coffee.",
  );
  assert.equal(pageSeo.faq.description.length, 120);
  assert.equal(pageSeo.faq.h1, "BAL Coffee FAQ");

  assert.equal(
    pageSeo.datespresso.title,
    "DateSpresso | Date Seed Espresso, Caffeine-Free | BAL Coffee",
  );
  assert.equal(
    pageSeo.groundate.title,
    "GrounDate | Caffeine-Free Drip Date Seed Coffee | BAL",
  );
  assert.equal(
    pageSeo["eastern-brew"].title,
    "Eastern Brew | Turkish-Style Coffee, Caffeine-Free | BAL",
  );
});

test("landing JSON-LD is WebPage, breadcrumb, item list, and FAQ only", () => {
  const url = "https://www.balcoffee.com";
  const webpage = webPageJsonLd(url, {
    name: pageSeo.dateSeedCoffee.h1,
    description: pageSeo.dateSeedCoffee.description,
  });
  assert.equal(webpage["@type"], "WebPage");
  assert.equal(
    webpage["@id"],
    "https://www.balcoffee.com/date-seed-coffee#webpage",
  );
  assert.equal(webpage.name, pageSeo.dateSeedCoffee.h1);
  assert.equal(webpage.description, pageSeo.dateSeedCoffee.description);
  assert.deepEqual(webpage.about, {
    "@type": "Thing",
    name: "Date seed coffee",
  });
  assert.deepEqual(webpage.publisher, {
    "@id": "https://www.balcoffee.com/#organization",
  });

  const crumbs = breadcrumbJsonLd([
    { name: "Home", url },
    { name: "Date seed coffee", url: `${url}/date-seed-coffee` },
  ]);
  assert.equal(crumbs["@type"], "BreadcrumbList");
  assert.equal(crumbs.itemListElement.length, 2);
  assert.equal(crumbs.itemListElement[1].name, "Date seed coffee");

  const list = itemListJsonLd([
    {
      name: "DateSpresso",
      url: `${url}/products/datespresso`,
      offer: {
        price: "26.99",
        priceCurrency: "USD",
        availability: IN_STOCK,
        url: `${url}/products/datespresso`,
      },
    },
    {
      name: "GrounDate",
      url: `${url}/products/groundate`,
      offer: {
        price: "26.99",
        priceCurrency: "USD",
        availability: IN_STOCK,
        url: `${url}/products/groundate`,
      },
    },
    {
      name: "Eastern Brew",
      url: `${url}/products/eastern-brew`,
      offer: {
        price: "26.99",
        priceCurrency: "USD",
        availability: IN_STOCK,
        url: `${url}/products/eastern-brew`,
      },
    },
  ]);
  assert.equal(list["@type"], "ItemList");
  assert.equal(list.itemListElement.length, 3);
  assert.equal(list.itemListElement[0].url, `${url}/products/datespresso`);
  assert.deepEqual(list.itemListElement[0].offers, {
    "@type": "Offer",
    price: "26.99",
    priceCurrency: "USD",
    availability: IN_STOCK,
    url: `${url}/products/datespresso`,
  });
  assert.equal(
    list.itemListElement.some((item) =>
      JSON.stringify(item).includes("Product"),
    ),
    false,
  );

  const faq = faqPageJsonLd(faqs);
  assert.equal(faq["@type"], "FAQPage");
  assert.equal(faq.mainEntity.length, 8);
  assert.deepEqual(
    faq.mainEntity.map((item) => item.name),
    faqs.map((item) => item.question),
  );
  assert.deepEqual(
    faq.mainEntity.map((item) => item.acceptedAnswer.text),
    faqs.map((item) => item.answer),
  );

  const serialized = JSON.stringify({ webpage, crumbs, list, faq });
  assert.equal(serialized.includes("aggregateRating"), false);
  assert.equal(serialized.includes('"@type":"Product"'), false);
  assert.equal(serialized.includes('"@type":"Review"'), false);
});

test("gift guide title and description stay within snippet limits", () => {
  assert.equal(
    pageSeo.giftGuide.title,
    "Gifts for Decaf Coffee Lovers: Caffeine-Free Guide | BAL",
  );
  assert.equal(pageSeo.giftGuide.title.length, 56);
  assert.equal(
    pageSeo.giftGuide.description,
    "Gift ideas for decaf coffee lovers: caffeine-free date seed coffee for espresso, drip or a Turkish-style cup. 100% date seeds, $26.99 a bag. Ships from Houston.",
  );
  assert.equal(pageSeo.giftGuide.description.length, 160);
  assert.equal(
    pageSeo.giftGuide.h1,
    "Gifts for decaf coffee lovers: a caffeine-free date seed coffee gift guide",
  );
  assert.equal(pageSeo.giftGuide.primary, "gifts for decaf coffee lovers");
});
