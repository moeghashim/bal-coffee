import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  bagShippingAmount,
  bagShippingLabel,
  totalWithBagShipping,
} from "./commerce/bag-shipping.ts";

describe("bagShippingAmount", () => {
  it("is 0 with no bags", () => {
    assert.equal(bagShippingAmount(0), 0);
    assert.equal(bagShippingLabel(0), null);
  });

  it("is $9.99 for one bag", () => {
    assert.equal(bagShippingAmount(1), 9.99);
    assert.equal(bagShippingLabel(1), "$9.99");
  });

  it("is $12.99 for two or more bags", () => {
    assert.equal(bagShippingAmount(2), 12.99);
    assert.equal(bagShippingAmount(3), 12.99);
    assert.equal(bagShippingLabel(2), "$12.99");
  });
});

describe("totalWithBagShipping", () => {
  it("adds $9.99 to a one-bag subtotal", () => {
    const total = totalWithBagShipping(
      { amount: "26.99", currencyCode: "USD" },
      1,
    );
    assert.deepEqual(total, { amount: "36.98", currencyCode: "USD" });
  });

  it("adds $12.99 to a two-bag subtotal", () => {
    const total = totalWithBagShipping(
      { amount: "53.98", currencyCode: "USD" },
      2,
    );
    assert.deepEqual(total, { amount: "66.97", currencyCode: "USD" });
  });

  it("leaves a sample-only subtotal unchanged", () => {
    const total = totalWithBagShipping(
      { amount: "0.0", currencyCode: "USD" },
      0,
    );
    assert.deepEqual(total, { amount: "0.00", currencyCode: "USD" });
  });
});
