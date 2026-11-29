/**
 * Quoted US bag shipping used on the cart and product pages.
 * Rates match the Shopify "12 oz bags" profile: $9.99 for one bag,
 * $12.99 for two or more, based on bag quantity (samples excluded).
 */
export const BAG_SHIPPING_ONE = 9.99;
export const BAG_SHIPPING_MULTI = 12.99;

export const PDP_SHIPPING_LINE =
  "Ships in 1–2 business days. US shipping $9.99 for one bag, $12.99 for 2+. All sales are final.";

export const HOMEPAGE_SHIPPING_LINE =
  "US shipping: $9.99 for one bag, $12.99 for 2 or more. Ships in 1–2 business days; most orders arrive in 2–5 business days.";

export type MoneyLike = { amount: string; currencyCode: string };

/** Shipping charged for bags in the cart. Samples are not counted. */
export function bagShippingAmount(bagQuantity: number): number {
  if (bagQuantity >= 2) return BAG_SHIPPING_MULTI;
  if (bagQuantity >= 1) return BAG_SHIPPING_ONE;
  return 0;
}

export function bagShippingLabel(bagQuantity: number): string | null {
  const amount = bagShippingAmount(bagQuantity);
  if (amount === 0) return null;
  return `$${amount.toFixed(2)}`;
}

/** Merchandise subtotal plus the quoted bag shipping, tax still at checkout. */
export function totalWithBagShipping(
  subtotal: MoneyLike | undefined,
  bagQuantity: number,
): MoneyLike | undefined {
  if (!subtotal) return undefined;
  const amount = Number(subtotal.amount);
  if (!Number.isFinite(amount)) return subtotal;
  return {
    amount: (amount + bagShippingAmount(bagQuantity)).toFixed(2),
    currencyCode: subtotal.currencyCode,
  };
}
