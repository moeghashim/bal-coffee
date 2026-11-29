import { PDP_SHIPPING_LINE } from "lib/commerce/bag-shipping";
import {
  BRAND_NAME,
  CONDITION_LABEL,
  gtinFromBarcode,
  stockLabel,
  weightLabel,
} from "lib/merchant-listing";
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

export function ProductMerchantFacts({ product }: { product: Product }) {
  const weight = weightLabel(product.weight, product.weightUnit);
  const gtin = gtinFromBarcode(product.barcode);
  const facts = [
    stockLabel(product.availableForSale),
    product.size ? `Size ${product.size}` : undefined,
    weight ? `Weight ${weight.label}` : undefined,
    product.format ? `Format ${product.format}` : undefined,
    `Condition ${CONDITION_LABEL}`,
    `Brand ${BRAND_NAME}`,
    gtin ? `GTIN ${gtin.value}` : undefined,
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
