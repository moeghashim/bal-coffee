"use client";

import {
  AddToCartButton,
  type AddToCartProduct,
} from "components/bal/add-to-cart-button";

export function StickyProductAtc({
  product,
  priceLabel,
}: {
  product: AddToCartProduct;
  priceLabel: string;
}) {
  return (
    <div className="bal-sticky-atc" role="region" aria-label="Add to cart">
      <p className="serif bal-sticky-atc-price">{priceLabel}</p>
      <div className="bal-sticky-atc-button">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
