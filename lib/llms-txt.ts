/**
 * Plain-text summary of BAL Coffee for AI crawlers and assistants.
 * Served at /llms.txt. Links must point at real www routes. Public email
 * is info@balcoffee.com only. US shipping rates are US-only; do not state
 * a flat international rate.
 */

export const LLMS_ORIGIN = "https://www.balcoffee.com";

export const LLMS_TXT = `# BAL Coffee

> A naturally caffeine-free coffee alternative roasted from 100% date seeds. Acid-free, no additives or preservatives, small-batch roasted in Houston, Texas.

BAL Coffee is an online-only US brand at ${LLMS_ORIGIN}. It sells roasted date seed coffee: a coffee-style drink made from date seeds, not coffee beans, so it is naturally caffeine-free. Orders ship from Houston, Texas.

## Contact

- Email: info@balcoffee.com

## Products

Three 12 oz bags, $26.99 each. Every bag is 100% date seeds, acid-free, naturally caffeine-free, small-batch roasted, with no additives or preservatives. The difference is the grind.

- [DateSpresso](${LLMS_ORIGIN}/products/datespresso): $26.99 · 12 oz · ground for espresso machines and lattes
- [GrounDate](${LLMS_ORIGIN}/products/groundate): $26.99 · 12 oz · ground for drip, French press, pour-over, and cold brew
- [Eastern Brew](${LLMS_ORIGIN}/products/eastern-brew): $26.99 · 12 oz · a fine grind for Turkish-style coffee in a cezve or dallah
- [Free 20g sample](${LLMS_ORIGIN}/#sample): a 20g sample of each blend is $0; you pay shipping. One sample of each blend per customer.
- [Shop all three bags](${LLMS_ORIGIN}/products)

## Guides

- [Buy date seed coffee](${LLMS_ORIGIN}/date-seed-coffee): where to buy date seed coffee (date pit coffee) in the US
- [How to make date seed coffee](${LLMS_ORIGIN}/how-to-make-date-seed-coffee): step-by-step ratios for drip, French press, espresso, and a Turkish cezve
- [How to make a caffeine-free latte](${LLMS_ORIGIN}/caffeine-free-latte)
- [Date seed coffee vs coffee](${LLMS_ORIGIN}/date-seed-coffee-vs-coffee): does date seed coffee have caffeine, plus taste and acidity vs regular coffee and decaf
- [Caffeine-free gift guide](${LLMS_ORIGIN}/caffeine-free-coffee-gift-guide)
- [Caffeine-free coffee alternatives](${LLMS_ORIGIN}/coffee-alternatives): caffeine-free coffee alternatives to buy, including BAL date seed coffee at $26.99 per 12 oz bag
- [Date seed coffee vs decaf](${LLMS_ORIGIN}/date-seed-coffee-vs-decaf)
- [Date seed coffee vs chicory coffee](${LLMS_ORIGIN}/date-seed-coffee-vs-chicory)
- [Caffeine-free coffee for Ramadan](${LLMS_ORIGIN}/caffeine-free-coffee-for-ramadan): date seed coffee for suhoor and iftar, serving ideas, and Eid gifts

## Shipping

Ships in 1–2 business days; most orders arrive in 2–5 business days. Orders ship from Houston, Texas (warehouse ZIP 77043).

US shipping is $9.99 for one 12 oz bag, and $12.99 for 2 or more bags. Those rates are US-only.

International shipping is charged at the carrier's actual cost, calculated at checkout. There is no flat international rate, and shipping is never free.

- [Shipping policy](${LLMS_ORIGIN}/shipping)

## Returns

All sales are final. BAL Coffee does not accept returns. If an item arrives damaged or is the wrong item, email info@balcoffee.com and include a photo if you have one.

- [Returns policy](${LLMS_ORIGIN}/returns)

## Also

- [About](${LLMS_ORIGIN}/about)
- [FAQ](${LLMS_ORIGIN}/faq)
- [Contact](${LLMS_ORIGIN}/contact)
`;

/** Pathnames (including /#sample) that llms.txt is allowed to link to. */
export const LLMS_LINK_PATHS = [
  "/products/datespresso",
  "/products/groundate",
  "/products/eastern-brew",
  "/#sample",
  "/products",
  "/date-seed-coffee",
  "/how-to-make-date-seed-coffee",
  "/caffeine-free-latte",
  "/date-seed-coffee-vs-coffee",
  "/caffeine-free-coffee-gift-guide",
  "/coffee-alternatives",
  "/date-seed-coffee-vs-decaf",
  "/date-seed-coffee-vs-chicory",
  "/caffeine-free-coffee-for-ramadan",
  "/shipping",
  "/returns",
  "/about",
  "/faq",
  "/contact",
] as const;

export function llmsTxtLinks(body: string = LLMS_TXT) {
  const links: string[] = [];
  const pattern = /\]\((https:\/\/www\.balcoffee\.com[^)]*)\)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(body)) !== null) {
    const href = match[1];
    if (href) links.push(href);
  }
  return links;
}
