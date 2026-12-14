import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as latte from "./caffeine-free-latte.ts";
import * as alternatives from "./coffee-alternatives.ts";
import * as gift from "./gift-guide.ts";
import * as howTo from "./how-to-make-date-seed-coffee.ts";
import * as vs from "./date-seed-coffee-vs-coffee.ts";
import {
  methodSchema,
  stepLead,
  stepVisibleText,
  type CopyStep,
  type MethodSection,
} from "./rich-text.ts";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  howToJsonLd,
  webPageJsonLd,
} from "./structured-data.ts";

const url = "https://www.balcoffee.com";

const forbidden =
  /\borganic\b|free shipping|best seller|prebiotic|digestion|\bdigest\b|\bgut\b|pregnan|blood sugar|antioxidant|\bvegan\b|weight loss|cholesterol|reflux|\breviews?\b|\[CONFIRM\]|1-2 tsp|1 to 2 teaspoons?|18 to 20 grams|6 oz|\$\d/i;

const titles = [
  ["Does Date Seed Coffee Have Caffeine? Taste vs Coffee | BAL", 58],
  ["How to Make Date Seed Coffee: Step-by-Step Ratios", 49],
  ["Caffeine-Free Latte Recipe: Hot, Iced, No Machine | BAL", 55],
] as const;

const descriptions = [
  [
    "No, date seed coffee is naturally caffeine-free. Compare taste and acidity with regular coffee and decaf. 100% date seeds, acid-free, brewed like coffee.",
    153,
  ],
  [
    "Step-by-step ratios for drip, French press, espresso, and Turkish cezve. Naturally caffeine-free date seed coffee, brewed like regular coffee.",
    142,
  ],
  [
    "Make a caffeine-free latte at home, hot or iced, with DateSpresso. No coffee beans and no caffeine. No espresso machine? A GrounDate option is included.",
    152,
  ],
] as const;

function read(relativePath: string) {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

function visibleSteps(sections: readonly MethodSection[]) {
  return sections.flatMap((section) =>
    section.steps.map((step) => ({
      section: section.title,
      name: stepLead(step) || section.title,
      text: stepVisibleText(step),
    })),
  );
}

function schemaSteps(data: ReturnType<typeof howToJsonLd>) {
  return data.step.flatMap((section) =>
    section.itemListElement.map((step) => ({
      section: section.name,
      name: step.name,
      text: step.text,
    })),
  );
}

function assertFaqMatches(
  faqs: readonly { question: string; answer: string }[],
) {
  const faq = faqPageJsonLd(faqs);
  assert.equal(faq["@type"], "FAQPage");
  assert.deepEqual(
    faq.mainEntity.map((item) => item.name),
    faqs.map((item) => item.question),
  );
  assert.deepEqual(
    faq.mainEntity.map((item) => item.acceptedAnswer.text),
    faqs.map((item) => item.answer),
  );
  return faq;
}

function assertLeadStepsStartWithLead(steps: readonly CopyStep[]) {
  for (const step of steps) {
    if (!("lead" in step)) continue;
    assert.equal(
      stepVisibleText(step).startsWith(step.lead.trim()),
      true,
      stepVisibleText(step),
    );
  }
}

test("new page titles and meta stay within the snippet limits", () => {
  const seoSource = read("./seo.ts");
  for (const [title, length] of titles) {
    assert.equal(title.length, length);
    assert.equal(title.length <= 60, true, title);
    assert.equal(seoSource.includes(title), true, title);
  }
  for (const [description, length] of descriptions) {
    assert.equal(description.length, length);
    assert.equal(description.length <= 160, true);
    assert.equal(seoSource.includes(description), true, description);
  }
  assert.equal(descriptions[0][0].length <= 155, true);
  assert.equal(descriptions[1][0].length <= 155, true);
});

test("new page copy avoids banned claims and unconfirmed amounts", () => {
  for (const [label, copy] of [
    ["vs", vs],
    ["how-to", howTo],
    ["latte", latte],
  ] as const) {
    const serialized = JSON.stringify(copy);
    assert.equal(
      forbidden.test(serialized),
      false,
      `${label} ${serialized.match(forbidden)?.[0]}`,
    );
    assert.equal(serialized.includes("18 to 20 grams"), false, label);
    assert.equal(serialized.includes("1 to 2 teaspoons"), false, label);
    assert.equal(serialized.includes("1-2 tsp"), false, label);
  }
});

test("official brew amounts appear only where Moe confirmed them", () => {
  const groundRow = howTo.brewerRows[1];
  const easternRow = howTo.brewerRows[2];
  assert.equal(groundRow?.bag, "GrounDate for drip and French press");
  assert.match(groundRow?.start ?? "", /regular ground coffee/i);
  assert.match(groundRow?.start ?? "", /1:4/);
  assert.match(groundRow?.start ?? "", /12-24 hours/);
  assert.doesNotMatch(
    groundRow?.start ?? "",
    /1-2 tsp|1 to 2 teaspoon|just off the boil/i,
  );
  assert.equal(easternRow?.bag, "Eastern Brew for Turkish-style coffee");
  assert.match(easternRow?.start ?? "", /heaping teaspoon/i);
  assert.match(easternRow?.start ?? "", /2 oz/);
  assert.match(easternRow?.start ?? "", /1-2 minutes/);

  for (const id of ["drip", "french-press", "pour-over"]) {
    const section = howTo.methodSections.find((item) => item.id === id);
    assert.ok(section, id);
    assert.doesNotMatch(
      JSON.stringify(section),
      /teaspoon|1-2 tsp|18 to 20|just off the boil|minutes?/i,
      id,
    );
  }

  const french = howTo.methodSections.find(
    (item) => item.id === "french-press",
  );
  assert.match(stepVisibleText(french!.steps[0]!), /regular ground coffee/i);
  assert.doesNotMatch(stepVisibleText(french!.steps[0]!), /steep \d|minutes?/i);

  const cold = howTo.methodSections.find((item) => item.id === "cold-brew");
  assert.ok(cold);
  assert.match(JSON.stringify(cold), /1:4/);
  assert.match(JSON.stringify(cold), /12-24 hours/);

  const cezve = howTo.methodSections.find((item) => item.id === "cezve");
  assert.ok(cezve);
  assert.match(JSON.stringify(cezve), /2 oz/);
  assert.match(JSON.stringify(cezve), /heaping teaspoon/);
  assert.match(JSON.stringify(cezve), /1-2 minutes/);

  const dose = howTo.faqs[0];
  assert.doesNotMatch(dose?.answer ?? "", /18 to 20 grams/);
  assert.match(dose?.answer ?? "", /regular ground coffee/i);
  assert.match(dose?.answer ?? "", /1:4/);
  assert.match(dose?.answer ?? "", /heaping teaspoon/);
  assert.match(dose?.answer ?? "", /1-2 minutes/);

  const hotMilk = latte.methodSections.find((item) => item.id === "hot")
    ?.steps[1];
  const icedMilk = latte.methodSections.find((item) => item.id === "iced")
    ?.steps[1];
  assert.ok(hotMilk && icedMilk);
  assert.match(stepVisibleText(hotMilk), /adjust the amount to taste/i);
  assert.match(stepVisibleText(icedMilk), /adjust the amount to taste/i);
  assert.doesNotMatch(stepVisibleText(hotMilk), /\d|\boz\b/i);
  assert.doesNotMatch(stepVisibleText(icedMilk), /\d|\boz\b/i);
  assert.doesNotMatch(
    JSON.stringify(howTo.methodSections[0]),
    /18 to 20 grams/,
  );
  assert.match(JSON.stringify(howTo.methodSections[0]), /dual-wall/);
});

test("FAQ JSON-LD matches the visible FAQ copy", () => {
  assertFaqMatches(vs.faqs);
  assertFaqMatches(howTo.faqs);
  assertFaqMatches(latte.faqs);
  assertFaqMatches(gift.faqs);
  assertFaqMatches(alternatives.faqs);
  assert.equal(vs.faqs.length, 5);
  assert.equal(howTo.faqs.length, 8);
  assert.equal(latte.faqs.length, 5);
  assert.equal(gift.faqs.length, 5);
  assert.equal(alternatives.faqs.length, 7);
});

test("HowTo JSON-LD matches the visible brew and latte steps", () => {
  const pages = [
    {
      name: "How to make coffee from date seeds, step by step",
      description: descriptions[1][0],
      path: howTo.path,
      sections: howTo.methodSections,
    },
    {
      name: "How to make a caffeine-free latte at home",
      description: descriptions[2][0],
      path: latte.path,
      sections: latte.methodSections,
    },
  ];

  for (const page of pages) {
    const visible = visibleSteps(page.sections);
    const schema = schemaSteps(
      howToJsonLd(
        url,
        {
          name: page.name,
          description: page.description,
          path: page.path,
        },
        methodSchema(page.sections),
      ),
    );
    assert.deepEqual(schema, visible);
    assert.equal(schema.length > 0, true);
    for (const section of page.sections) {
      assertLeadStepsStartWithLead(section.steps);
    }
  }

  const latteSchema = JSON.stringify(methodSchema(latte.methodSections));
  for (const step of [...latte.flavors, ...latte.needs]) {
    assert.equal(latteSchema.includes(stepVisibleText(step)), false);
  }
  assert.equal(JSON.stringify(latte).includes("eastern-brew"), false);
  assert.equal(JSON.stringify(latte).includes("Eastern Brew"), false);

  assert.deepEqual(
    howTo.methodSections.map((section) => section.cta?.href),
    [
      "/products/datespresso",
      undefined,
      undefined,
      undefined,
      "/products/groundate",
      "/products/eastern-brew",
    ],
  );
  assert.equal(howTo.methodSections[5]?.cta?.secondary, true);
  assert.deepEqual(
    vs.tasteBags.map((bag) => bag.href),
    ["/products/datespresso", "/products/groundate", "/products/eastern-brew"],
  );
});

test("comparison page schema is article, webpage, breadcrumb, and FAQ", () => {
  const page = {
    name: "Date seed vs regular coffee: what's actually different",
    description: descriptions[0][0],
    path: vs.path,
  };
  const webpage = webPageJsonLd(url, {
    ...page,
    about: "Date seed coffee vs coffee",
  });
  const article = articleJsonLd(url, page);
  const crumbs = breadcrumbJsonLd(
    vs.crumbs.map((crumb) => ({
      name: crumb.name,
      url: crumb.path === "/" ? url : `${url}${crumb.path}`,
    })),
  );
  const faq = assertFaqMatches(vs.faqs);

  assert.equal(webpage["@id"], `${url}${vs.path}#webpage`);
  assert.equal(webpage.url, `${url}${vs.path}`);
  assert.equal(article["@type"], "Article");
  assert.equal(article.headline, page.name);
  assert.equal(article.mainEntityOfPage, `${url}${vs.path}`);
  assert.equal(crumbs.itemListElement.at(-1)?.item, `${url}${vs.path}`);
  assert.deepEqual(
    crumbs.itemListElement.map((item) => item.name),
    ["Home", "Date seed coffee", "vs coffee"],
  );

  const serialized = JSON.stringify({ webpage, article, crumbs, faq });
  assert.equal(serialized.includes('"@type":"Product"'), false);
  assert.equal(serialized.includes('"@type":"Review"'), false);
  assert.equal(serialized.includes("aggregateRating"), false);
  assert.equal(serialized.includes("HowTo"), false);
});

test("page files render the same copy the schema is built from", () => {
  const ui = read("../components/bal/content-page.tsx");
  assert.match(ui, /stepVisibleText\(step\)/);
  assert.match(ui, /function ContentFaq/);
  assert.match(ui, /faqs\.map/);

  const pages = [
    ["../app/date-seed-coffee-vs-coffee/page.tsx", "articleJsonLd"],
    ["../app/how-to-make-date-seed-coffee/page.tsx", "howToJsonLd"],
    ["../app/caffeine-free-latte/page.tsx", "howToJsonLd"],
  ] as const;

  for (const [file, schema] of pages) {
    const source = read(file);
    assert.match(source, new RegExp(schema));
    assert.match(source, /faqPageJsonLd\(faqs\)/);
    assert.match(source, /<ContentFaq faqs=\{faqs\}/);
    assert.match(source, /webPageJsonLd/);
    assert.match(source, /breadcrumbJsonLd/);
    assert.doesNotMatch(source, /use client/);
    assert.doesNotMatch(
      source,
      /productJsonLd|aggregateRating|CustomerReviews/,
    );
    assert.doesNotMatch(source, /\[CONFIRM\]|teaspoon|6 oz|\$\d/);
    if (schema === "howToJsonLd") {
      assert.match(source, /methodSchema\(methodSections\)/);
      assert.match(source, /<MethodSections/);
    }
  }

  const howPage = read("../app/how-to-make-date-seed-coffee/page.tsx");
  const lattePage = read("../app/caffeine-free-latte/page.tsx");
  for (const faq of [...howTo.faqs, ...latte.faqs, ...vs.faqs]) {
    assert.equal(howPage.includes(faq.question), false);
    assert.equal(lattePage.includes(faq.question), false);
  }

  const sitemap = read("../lib/sitemap-entries.ts");
  const guide = read("../app/date-seed-coffee/page.tsx");
  const faqPage = read("../app/faq/page.tsx");
  const productPage = read("../app/products/[slug]/page.tsx");
  for (const route of [vs.path, howTo.path, latte.path]) {
    assert.equal(sitemap.includes(`"${route}"`), true, route);
    assert.match(guide, new RegExp(`href="${route}"`));
    assert.match(faqPage, new RegExp(`href="${route}"`));
  }
  assert.match(productPage, /href="\/how-to-make-date-seed-coffee"/);
  assert.match(productPage, /how to make date seed coffee/);
  assert.match(productPage, /href="\/date-seed-coffee"/);
});

test("gift guide titles and meta stay within the snippet limits", () => {
  const seoSource = read("./seo.ts");
  const title = "Gifts for Decaf Coffee Lovers: Caffeine-Free Guide | BAL";
  const description =
    "Gift ideas for decaf coffee lovers: caffeine-free date seed coffee for espresso, drip or a Turkish-style cup. 100% date seeds, $26.99 a bag. Ships from Houston.";
  assert.equal(title.length, 56);
  assert.equal(title.length <= 60, true);
  assert.equal(description.length, 160);
  assert.equal(description.length <= 160, true);
  assert.equal(seoSource.includes(title), true);
  assert.equal(seoSource.includes(description), true);
  assert.equal(
    seoSource.includes(
      "Gifts for decaf coffee lovers: a caffeine-free date seed coffee gift guide",
    ),
    true,
  );
});

test("gift guide copy uses the approved contact and shipping wording", () => {
  const serialized = JSON.stringify(gift);
  assert.equal(serialized.includes("judy@"), false);
  assert.equal(serialized.includes("judy@balcoffee.com"), false);
  assert.equal(serialized.includes("info@balcoffee.com"), true);
  assert.equal(
    serialized.includes(
      "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
    ),
    true,
  );
  assert.equal(
    serialized.includes(
      "US shipping is $9.99 for one bag, $12.99 for 2 or more bags.",
    ),
    true,
  );
  assert.equal(serialized.includes("2–3 business days"), false);
  assert.equal(serialized.includes("2-3 business days"), false);
  assert.equal(serialized.includes("calculated at checkout"), false);
  assert.equal(/\borganic\b|free shipping/i.test(serialized), false);
  assert.equal(
    /pregnan|blood sugar|antioxidant|weight loss|cholesterol|reflux|prebiotic|digestion|\bgut\b|energy boost|heart disease/i.test(
      serialized,
    ),
    false,
  );
  assert.equal(/\breviews?\b/i.test(serialized), false);
});

test("gift guide schema is article, webpage, breadcrumb, and FAQ", () => {
  const page = {
    name: "Gifts for decaf coffee lovers: a caffeine-free date seed coffee gift guide",
    description:
      "Gift ideas for decaf coffee lovers: caffeine-free date seed coffee for espresso, drip or a Turkish-style cup. 100% date seeds, $26.99 a bag. Ships from Houston.",
    path: gift.path,
  };
  const webpage = webPageJsonLd(url, {
    ...page,
    about: "Caffeine-free coffee gift guide",
  });
  const article = articleJsonLd(url, page);
  const crumbs = breadcrumbJsonLd(
    gift.crumbs.map((crumb) => ({
      name: crumb.name,
      url: crumb.path === "/" ? url : `${url}${crumb.path}`,
    })),
  );
  const faq = assertFaqMatches(gift.faqs);

  assert.equal(webpage["@id"], `${url}${gift.path}#webpage`);
  assert.equal(webpage.url, `${url}${gift.path}`);
  assert.equal(article["@type"], "Article");
  assert.equal(article.headline, page.name);
  assert.equal(article.mainEntityOfPage, `${url}${gift.path}`);
  assert.equal(crumbs.itemListElement.at(-1)?.item, `${url}${gift.path}`);
  assert.deepEqual(
    crumbs.itemListElement.map((item) => item.name),
    ["Home", "Date seed coffee", "Gift guide"],
  );

  const serialized = JSON.stringify({ webpage, article, crumbs, faq });
  assert.equal(serialized.includes('"@type":"Product"'), false);
  assert.equal(serialized.includes('"@type":"Review"'), false);
  assert.equal(serialized.includes("aggregateRating"), false);
  assert.equal(serialized.includes("judy@"), false);
  assert.equal(
    serialized.includes(
      "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
    ),
    true,
  );
});

test("gift guide page renders the same copy the schema is built from", () => {
  const source = read("../app/caffeine-free-coffee-gift-guide/page.tsx");
  assert.match(source, /articleJsonLd/);
  assert.match(source, /faqPageJsonLd\(faqs\)/);
  assert.match(source, /<ContentFaq faqs=\{faqs\}/);
  assert.match(source, /webPageJsonLd/);
  assert.match(source, /breadcrumbJsonLd/);
  assert.doesNotMatch(source, /use client/);
  assert.doesNotMatch(source, /productJsonLd|aggregateRating|CustomerReviews/);
  assert.equal(source.includes("judy@"), false);

  for (const faq of gift.faqs) {
    assert.equal(source.includes(faq.question), false);
    assert.equal(source.includes(faq.answer), false);
  }

  const sitemap = read("../lib/sitemap-entries.ts");
  assert.equal(sitemap.includes(`"${gift.path}"`), true);
  const footer = read("../components/bal/footer.tsx");
  assert.match(footer, /href: "\/caffeine-free-coffee-gift-guide"/);

  const hrefs = [
    "/products/datespresso",
    "/products/groundate",
    "/products/eastern-brew",
    "/products",
    "/date-seed-coffee",
    "/how-to-make-date-seed-coffee",
    "/caffeine-free-latte",
    "/date-seed-coffee-vs-coffee",
    "/shipping",
    "/returns",
  ];
  const copy = JSON.stringify(gift);
  for (const href of hrefs) {
    assert.equal(copy.includes(`"${href}"`) || copy.includes(href), true, href);
    const appPath =
      href === "/products"
        ? "../app/products/page.tsx"
        : href.startsWith("/products/")
          ? "../app/products/[slug]/page.tsx"
          : `../app${href}/page.tsx`;
    assert.equal(read(appPath).length > 0, true, appPath);
  }
});

test("coffee alternatives titles and meta stay within the snippet limits", () => {
  const seoSource = read("./seo.ts");
  const title = "Caffeine-Free Coffee Alternatives to Buy | BAL";
  const description =
    "Buy a caffeine-free coffee alternative made from 100% roasted date seeds. Acid-free, brewed like coffee. $26.99 per 12 oz bag. Ships from Houston.";
  assert.equal(title.length, 46);
  assert.equal(title.length <= 60, true);
  assert.equal(description.length, 146);
  assert.equal(description.length <= 155, true);
  assert.equal(seoSource.includes(title), true);
  assert.equal(seoSource.includes(description), true);
  assert.equal(
    seoSource.includes("Caffeine-free coffee alternatives you can buy"),
    true,
  );
});

test("coffee alternatives copy uses approved claims, contact, and shipping wording", () => {
  const serialized = JSON.stringify(alternatives);
  assert.equal(serialized.includes("judy@"), false);
  assert.equal(serialized.includes("judy@balcoffee.com"), false);
  assert.equal(serialized.includes("info@balcoffee.com"), true);
  assert.equal(
    serialized.includes(
      "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
    ),
    true,
  );
  assert.equal(
    serialized.includes(
      "US shipping is $9.99 for one bag, $12.99 for 2 or more bags. Those rates are US-only.",
    ),
    true,
  );
  assert.equal(
    serialized.includes(
      "International shipping is charged at the carrier's actual cost, calculated at checkout.",
    ),
    true,
  );
  assert.equal(serialized.includes("2–3 business days"), false);
  assert.equal(serialized.includes("2-3 business days"), false);
  assert.equal(/\borganic\b|free shipping/i.test(serialized), false);
  assert.equal(
    /pregnan|blood sugar|antioxidant|weight loss|cholesterol|reflux|prebiotic|digestion|\bgut\b|energy boost|heart disease/i.test(
      serialized,
    ),
    false,
  );
  assert.equal(/\breviews?\b/i.test(serialized), false);
  assert.equal(
    serialized.includes("100% date seeds") ||
      serialized.includes("100% roasted date seeds"),
    true,
  );
  assert.match(serialized, /naturally caffeine-free/i);
  assert.match(serialized, /acid-free/i);
  assert.match(serialized, /small-batch roasted|roasted in small batches/i);
  assert.match(serialized, /no additives or preservatives/i);
  assert.match(serialized, /\$26\.99/);
  assert.match(serialized, /ships from Houston/);
  assert.match(serialized, /"href":"\/date-seed-coffee"/);
  assert.match(serialized, /"label":"date seed coffee"/);
  assert.match(serialized, /"href":"\/products"/);
  assert.match(serialized, /shop the 12 oz bags/);
});

test("coffee alternatives schema is article, webpage, breadcrumb, and FAQ", () => {
  const page = {
    name: "Caffeine-free coffee alternatives you can buy",
    description:
      "Caffeine-free coffee alternatives compared: date seed coffee, chicory, dandelion, grains, carob and rooibos. See caffeine, taste, brew methods and acidity.",
    path: alternatives.path,
  };
  const webpage = webPageJsonLd(url, {
    ...page,
    about: "Caffeine-free coffee alternatives",
  });
  const article = articleJsonLd(url, page);
  const crumbs = breadcrumbJsonLd(
    alternatives.crumbs.map((crumb) => ({
      name: crumb.name,
      url: crumb.path === "/" ? url : `${url}${crumb.path}`,
    })),
  );
  const faq = assertFaqMatches(alternatives.faqs);

  assert.equal(webpage["@id"], `${url}${alternatives.path}#webpage`);
  assert.equal(webpage.url, `${url}${alternatives.path}`);
  assert.equal(article["@type"], "Article");
  assert.equal(article.headline, page.name);
  assert.equal(article.mainEntityOfPage, `${url}${alternatives.path}`);
  assert.equal(
    crumbs.itemListElement.at(-1)?.item,
    `${url}${alternatives.path}`,
  );
  assert.deepEqual(
    crumbs.itemListElement.map((item) => item.name),
    ["Home", "Date seed coffee", "Coffee alternatives"],
  );

  const serialized = JSON.stringify({ webpage, article, crumbs, faq });
  assert.equal(serialized.includes('"@type":"Product"'), false);
  assert.equal(serialized.includes('"@type":"Review"'), false);
  assert.equal(serialized.includes("aggregateRating"), false);
  assert.equal(serialized.includes("judy@"), false);
  assert.equal(
    serialized.includes(
      "Ships in 1–2 business days; most orders arrive in 2–5 business days.",
    ),
    true,
  );
});

test("coffee alternatives page renders the same copy the schema is built from", () => {
  const source = read("../app/coffee-alternatives/page.tsx");
  assert.match(source, /articleJsonLd/);
  assert.match(source, /faqPageJsonLd\(faqs\)/);
  assert.match(source, /<ContentFaq faqs=\{faqs\}/);
  assert.match(source, /webPageJsonLd/);
  assert.match(source, /breadcrumbJsonLd/);
  assert.doesNotMatch(source, /use client/);
  assert.doesNotMatch(source, /productJsonLd|aggregateRating|CustomerReviews/);
  assert.equal(source.includes("judy@"), false);

  for (const faq of alternatives.faqs) {
    assert.equal(source.includes(faq.question), false);
    assert.equal(source.includes(faq.answer), false);
  }

  const sitemap = read("../lib/sitemap-entries.ts");
  assert.equal(sitemap.includes(`"${alternatives.path}"`), true);
  const footer = read("../components/bal/footer.tsx");
  assert.match(footer, /href: "\/coffee-alternatives"/);

  const hrefs = [
    "/products/datespresso",
    "/products/groundate",
    "/products/eastern-brew",
    "/products",
    "/date-seed-coffee",
    "/how-to-make-date-seed-coffee",
    "/caffeine-free-latte",
    "/date-seed-coffee-vs-coffee",
    "/caffeine-free-coffee-gift-guide",
    "/shipping",
    "/returns",
  ];
  const copy = JSON.stringify(alternatives);
  for (const href of hrefs) {
    assert.equal(copy.includes(`"${href}"`) || copy.includes(href), true, href);
    const appPath =
      href === "/products"
        ? "../app/products/page.tsx"
        : href.startsWith("/products/")
          ? "../app/products/[slug]/page.tsx"
          : `../app${href}/page.tsx`;
    assert.equal(read(appPath).length > 0, true, appPath);
  }

  const guide = read("../app/date-seed-coffee/page.tsx");
  assert.match(guide, /href="\/coffee-alternatives"/);
  const process = read("../components/bal/process.tsx");
  assert.match(process, /href="\/coffee-alternatives"/);
});

test("home-roast steps are credited to published recipes and hide BAL roast settings", () => {
  assert.equal(
    howTo.roastTitle,
    "Can you roast date seeds for coffee at home?",
  );
  assert.equal(howTo.roastId, "roast-date-seeds-at-home");
  const roast = JSON.stringify({
    intro: howTo.roastIntro,
    steps: howTo.roastSteps,
    sources: howTo.roastSources,
    lead: howTo.roastSourcesLead,
    compare: howTo.roastCompareRows,
    close: howTo.roastClose,
    faqs: howTo.faqs,
  });
  assert.match(roast, /350–400°F/);
  assert.match(roast, /25–45 minutes/);
  assert.match(roast, /heavy-duty/);
  assert.match(roast, /25–30 smaller pits/);
  assert.match(roast, /BAL does not publish its roast settings/);
  assert.match(
    roast,
    /not BAL's own roast profile|not BAL's roast method|not BAL's roast settings/,
  );
  assert.equal(roast.includes("free shipping"), false);
  assert.equal(/\borganic\b/i.test(roast), false);

  const hrefs = howTo.roastSources.map((source) => source.href);
  assert.deepEqual(hrefs, [
    "https://closedloopcooking.com/caffeine-free-date-seed-coffee/",
    "https://plantyou.com/date-seed-coffee/",
    "https://www.tastingtable.com/1588489/roast-date-seeds-coffee/",
    "https://www.greenprophet.com/2025/08/brew-a-cup-of-delicious-date-seed-coffee/",
  ]);

  const roastFaq = howTo.faqs.find((item) => item.id === "faq-roast");
  const pitsFaq = howTo.faqs.find((item) => item.id === "faq-how-many-pits");
  assert.equal(roastFaq?.question, "How do you roast date seeds for coffee?");
  assert.equal(pitsFaq?.question, "How many date pits make a cup?");
  assert.match(roastFaq?.answer ?? "", /not BAL's roast settings/);
  assert.match(pitsFaq?.answer ?? "", /25–30 smaller pits/);

  const howPage = read("../app/how-to-make-date-seed-coffee/page.tsx");
  assert.match(howPage, /id=\{roastId\}/);
  assert.match(howPage, /roastSources/);
  assert.match(howPage, /roastCompareTitle/);
  const pillarLink = howTo.intro.find(
    (part) => typeof part !== "string" && part.href === "/date-seed-coffee",
  );
  assert.ok(pillarLink && typeof pillarLink !== "string");
  assert.equal(pillarLink.label, "date seed coffee");
  assert.equal(howTo.intro.indexOf(pillarLink) <= 1, true);
  assert.equal(howTo.closeHref, "/date-seed-coffee");
  assert.equal(howTo.fromScratchCta.href, "/date-seed-coffee");
});

test("BingSiteAuth.xml is the exact Webmaster Tools verification file", () => {
  const xml = read("../public/BingSiteAuth.xml");
  assert.equal(
    xml,
    '<?xml version="1.0"?>\n<users>\n\t<user>6F96F76FD609A410CE8E8B7AF7F271D3</user>\n</users>\n',
  );
});
