import { PDP_SHIPPING_LINE } from "lib/commerce/bag-shipping";
import { stockLabel } from "lib/merchant-listing";
import type { Product } from "lib/products";

export function ProductShippingNote() {
  return (
    <p className="bal-product-shipping-line">
      {PDP_SHIPPING_LINE} <a href="/shipping">Shipping</a>
      {" · "}
      <a href="/returns">Returns</a>
    </p>
  );
}

/**
 * Shopper-facing stock and size. Condition, brand, GTIN, weight, and format
 * stay in product JSON-LD (lib/product-json-ld.ts) and are not repeated here.
 */
export function ProductMerchantFacts({ product }: { product: Product }) {
  const facts = [
    stockLabel(product.availableForSale),
    product.size ? `Size ${product.size}` : undefined,
  ].filter((fact): fact is string => Boolean(fact));

  return (
    <div className="bal-product-facts">
      <p className="bal-product-merchant-facts">{facts.join(" · ")}</p>
    </div>
  );
}

/** @deprecated Prefer ProductShippingNote + ProductMerchantFacts. */
export function ProductFacts({ product }: { product: Product }) {
  return (
    <div className="bal-product-facts" style={{ marginTop: 12 }}>
      <ProductMerchantFacts product={product} />
      <ProductShippingNote />
    </div>
  );
}
