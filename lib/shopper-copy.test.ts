import assert from "node:assert/strict";
import test from "node:test";
import { htmlToLines } from "./plain-text.ts";
import { productJsonLd } from "./product-json-ld.ts";
import { products } from "./products.ts";
import { shopperDescriptionLines, shopperIngredients } from "./shopper-copy.ts";

const datespressoHtml = [
  "<p>DateSpresso is BAL Coffee’s caffeine-free espresso alternative made from 100% roasted date seeds.</p>",
  "<p><strong>How to make:</strong><br>Your DateSpresso can be used in any espresso machine. We recommend using a dual-wall filter or a stronger setting than you would for fresh ground espresso. DateSpresso pairs well with oat milk. Enjoy!</p>",
  "<p><strong>Ingredients:</strong><br>100% roasted date seeds</p>",
  "<p><strong>Size:</strong><br>12 oz</p>",
  "<p><strong>Why You’ll Love It:</strong><br>Caffeine-free<br>Coffee bean-free<br>Acid-free</p>",
].join("");

test("shopper description drops brew and ingredient repeats and leaves schema lines intact", () => {
  const lines = htmlToLines(datespressoHtml);
  const datespresso = products.find((item) => item.slug === "datespresso");
  assert.ok(datespresso);
  const visible = shopperDescriptionLines(
    lines,
    datespresso.brewSteps.map((step) => step.body),
  );

  assert.equal(visible.includes("How to make:"), false);
  assert.equal(
    visible.some((line) => line.includes("dual-wall filter")),
    false,
  );
  assert.equal(visible.includes("Ingredients:"), false);
  assert.equal(visible.includes("100% roasted date seeds"), false);
  assert.equal(visible.includes("Size:"), true);
  assert.equal(visible.includes("12 oz"), true);
  assert.equal(visible.includes("Why You’ll Love It:"), true);
  assert.equal(visible.includes("Caffeine-free"), true);
  assert.equal(visible.includes("Acid-free"), true);
  assert.equal(visible[0]?.startsWith("DateSpresso is BAL Coffee"), true);

  const data = productJsonLd(
    {
      ...datespresso,
      descriptionLines: lines,
      priceAmount: 26.99,
      currencyCode: "USD",
      availableForSale: true,
    },
    "https://www.balcoffee.com/products/datespresso",
  );
  assert.match(String(data.description), /How to make:/);
  assert.match(String(data.description), /100% roasted date seeds/);
  assert.deepEqual(data.brand, { "@type": "Brand", name: "BAL Coffee" });
  assert.equal(
    data.offers && typeof data.offers === "object" && "@type" in data.offers,
    true,
  );
});

test("shopper ingredients is a single no-coffee-beans sentence", () => {
  assert.equal(
    shopperIngredients("Roasted date seeds."),
    "Roasted date seeds. No coffee beans.",
  );
  assert.equal(
    shopperIngredients("Roasted date seeds. No coffee beans."),
    "Roasted date seeds. No coffee beans.",
  );
  assert.equal(
    shopperIngredients("100% roasted date seeds"),
    "100% roasted date seeds. No coffee beans.",
  );
});
