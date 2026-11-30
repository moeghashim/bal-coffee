import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { CONTENT_PATHS } from "./sitemap-entries.ts";
import {
  LLMS_LINK_PATHS,
  LLMS_ORIGIN,
  LLMS_TXT,
  llmsTxtLinks,
} from "./llms-txt.ts";

const forbidden =
  /\borganic\b|free shipping|best seller|prebiotic|digestion|\bgut\b|pregnan|blood sugar|antioxidant|\bvegan\b|weight loss|cholesterol|judy@/i;

const PRODUCT_PATHS = new Set([
  "/products/datespresso",
  "/products/groundate",
  "/products/eastern-brew",
]);

test("llms.txt uses allowed claims, info@, and US-only bag rates", () => {
  assert.equal(forbidden.test(LLMS_TXT), false);
  assert.match(LLMS_TXT, /info@balcoffee\.com/);
  assert.equal(LLMS_TXT.includes("judy@"), false);
  assert.match(LLMS_TXT, /100% date seeds/);
  assert.match(LLMS_TXT, /acid-free/i);
  assert.match(LLMS_TXT, /naturally caffeine-free/);
  assert.match(LLMS_TXT, /small-batch roasted/);
  assert.match(LLMS_TXT, /no additives or preservatives/);
  assert.match(
    LLMS_TXT,
    /Ships in 1–2 business days; most orders arrive in 2–5 business days\./,
  );
  assert.match(
    LLMS_TXT,
    /US shipping is \$9\.99 for one 12 oz bag, and \$12\.99 for 2 or more bags\. Those rates are US-only\./,
  );
  assert.match(
    LLMS_TXT,
    /International shipping is charged at the carrier's actual cost, calculated at checkout\./,
  );
  assert.match(LLMS_TXT, /There is no flat international rate/);
  assert.match(LLMS_TXT, /All sales are final/);
  assert.equal(LLMS_TXT.includes("free shipping"), false);
});

test("every llms.txt link is a real www route", () => {
  const links = llmsTxtLinks();
  assert.equal(links.length > 0, true);
  const allowed = new Set<string>([
    ...CONTENT_PATHS.filter((path) => path !== "").map(
      (path) => `${LLMS_ORIGIN}${path}`,
    ),
    ...[...PRODUCT_PATHS].map((path) => `${LLMS_ORIGIN}${path}`),
    `${LLMS_ORIGIN}/#sample`,
  ]);
  for (const href of links) {
    assert.equal(allowed.has(href), true, href);
    assert.equal(href.startsWith(LLMS_ORIGIN), true, href);
  }
  for (const path of LLMS_LINK_PATHS) {
    assert.equal(links.includes(`${LLMS_ORIGIN}${path}`), true, path);
  }
  assert.equal(
    links.some((href) => href.includes("/products/arabica")),
    false,
  );
});

test("linked HTML routes exist in the app", () => {
  const root = new URL("../", import.meta.url);
  assert.equal(existsSync(new URL("app/products/page.tsx", root)), true);
  assert.equal(existsSync(new URL("app/products/[slug]/page.tsx", root)), true);
  assert.equal(
    existsSync(new URL("components/bal/sample-section.tsx", root)),
    true,
  );
  const sample = readFileSync(
    new URL("components/bal/sample-section.tsx", root),
    "utf8",
  );
  assert.match(sample, /id=["']sample["']/);
  for (const path of [
    "app/date-seed-coffee/page.tsx",
    "app/how-to-make-date-seed-coffee/page.tsx",
    "app/caffeine-free-latte/page.tsx",
    "app/date-seed-coffee-vs-coffee/page.tsx",
    "app/caffeine-free-coffee-gift-guide/page.tsx",
    "app/shipping/page.tsx",
    "app/returns/page.tsx",
    "app/about/page.tsx",
    "app/faq/page.tsx",
    "app/contact/page.tsx",
    "app/llms.txt/route.ts",
  ]) {
    assert.equal(existsSync(new URL(path, root)), true, path);
  }
});
