import type { Metadata } from "next";
import { organizationCommerceFields } from "lib/merchant-listing";
import { ORGANIZATION_SAME_AS } from "lib/social";

export {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  howToJsonLd,
  itemListJsonLd,
  webPageJsonLd,
} from "./structured-data";
export { plainText } from "./plain-text";
export { productJsonLd } from "./product-json-ld";

/**
 * One primary intent per URL so the pages do not compete for the same query.
 * /date-seed-coffee owns "date seed coffee", "date pit coffee" and buying
 * intent. /how-to-make-date-seed-coffee owns recipe and how-to intent (make
 * coffee from date seeds, roast date seeds) and links to the buy page with the
 * "date seed coffee" anchor near the top of the page.
 * /date-seed-coffee-vs-coffee owns the comparison with regular coffee and
 * decaf. /coffee-alternatives owns buying intent for a caffeine-free coffee
 * alternative and the broader comparison. The homepage is the brand
 * page. /products is the shop page. /faq is support. Each coffee title starts
 * with DateSpresso, GrounDate, or Eastern Brew and then names the brew method.
 */
export const pageSeo = {
  home: {
    primary: "BAL Coffee; caffeine-free coffee alternative",
    intent:
      "Brand page for BAL Coffee. The caffeine-free coffee alternatives comparison lives on /coffee-alternatives. The date seed coffee explainer lives on /date-seed-coffee.",
    title: "BAL Coffee | Caffeine-Free Coffee Alternative from Houston",
    description:
      "A naturally caffeine-free coffee alternative roasted from 100% date seeds. Acid-free, no additives, three 12 oz bags. Shipped from Houston, TX.",
  },
  dateSeedCoffee: {
    primary: "date seed coffee",
    intent:
      "Owns the head term date seed coffee and date pit coffee, plus buying intent: what it is, the three bags, price, shipping, and the sample.",
    title: "Date Seed Coffee (Date Pit Coffee): Buy Caffeine-Free | BAL",
    description:
      "Date seed coffee (date pit coffee): roasted date seeds brewed like coffee, caffeine-free and acid-free. BAL 12 oz bags, $26.99 each, shipped internationally.",
    h1: "Date seed coffee: what it is, and where to buy it in the US",
  },
  dateSeedCoffeeVsCoffee: {
    primary: "date seed coffee vs coffee",
    intent:
      "Compare date seed coffee with regular coffee and decaf, then send readers back to the explainer and the bags.",
    title: "Does Date Seed Coffee Have Caffeine? Taste vs Coffee | BAL",
    description:
      "No, date seed coffee is naturally caffeine-free. Compare taste and acidity with regular coffee and decaf. 100% date seeds, acid-free, brewed like coffee.",
    h1: "Date seed vs regular coffee: what's actually different",
  },
  howToMakeDateSeedCoffee: {
    primary: "how to make coffee from date seeds",
    intent:
      "Recipe page: step-by-step ratios for drip, French press, espresso, and a Turkish cezve, plus roasting date pits at home from published recipes. Amounts that are not printed on the bag stay as adjust to taste. BAL's own roast settings are not disclosed. The intro links to /date-seed-coffee with the exact anchor date seed coffee.",
    title: "How to Make Date Seed Coffee: Step-by-Step Ratios",
    description:
      "Step-by-step ratios for drip, French press, espresso, and Turkish cezve. Naturally caffeine-free date seed coffee, brewed like regular coffee.",
    h1: "How to make coffee from date seeds, step by step",
  },
  caffeineFreeLatte: {
    primary: "caffeine-free latte",
    intent:
      "Hot and iced latte steps with DateSpresso. The product page stays the buy URL.",
    title: "Caffeine-Free Latte Recipe: Hot, Iced, No Machine | BAL",
    description:
      "Make a caffeine-free latte at home, hot or iced, with DateSpresso. No coffee beans and no caffeine. No espresso machine? A GrounDate option is included.",
    h1: "How to make a caffeine-free latte at home",
  },
  giftGuide: {
    primary: "gifts for decaf coffee lovers",
    intent:
      "Help shoppers pick a caffeine-free date seed coffee gift (decaf coffee gifts, gifts for decaf coffee lovers) by how the person brews.",
    title: "Gifts for Decaf Coffee Lovers: Caffeine-Free Guide | BAL",
    description:
      "Gift ideas for decaf coffee lovers: caffeine-free date seed coffee for espresso, drip or a Turkish-style cup. 100% date seeds, $26.99 a bag. Ships from Houston.",
    h1: "Gifts for decaf coffee lovers: a caffeine-free date seed coffee gift guide",
  },
  ramadan: {
    primary: "caffeine-free coffee for Ramadan",
    intent:
      "Seasonal landing page for people who want a caffeine-free, coffee-style cup at suhoor or iftar, and for Ramadan and Eid gifting. Links to the bags and the sample offer.",
    title: "Caffeine-Free Coffee for Ramadan: Suhoor & Iftar | BAL",
    description:
      "Caffeine-free coffee for Ramadan from 100% roasted date seeds. Brewing tips for suhoor and iftar, serving ideas with dates and cardamom, and Eid gift ideas.",
    h1: "Caffeine-free coffee for Ramadan: a cup for suhoor and iftar",
  },
  coffeeAlternatives: {
    primary: "caffeine-free coffee alternatives",
    intent:
      "Buying page for a caffeine-free coffee alternative and caffeine-free coffee alternatives. The opening answer states what BAL date seed coffee is, the price, and that it ships from Houston, then links to /date-seed-coffee and /products. The rest of the page compares the other options.",
    title: "Caffeine-Free Coffee Alternatives to Buy | BAL",
    description:
      "Buy a caffeine-free coffee alternative made from 100% roasted date seeds. Acid-free, brewed like coffee. $26.99 per 12 oz bag. Ships from Houston.",
    h1: "Caffeine-free coffee alternatives you can buy",
  },
  dateSeedCoffeeVsDecaf: {
    primary: "date seed coffee vs decaf",
    intent:
      "Head-to-head of date seed coffee and decaf coffee: caffeine, how decaf is made, taste, acidity, brewing and price, then the sample and the bags. /date-seed-coffee-vs-coffee keeps the regular-coffee comparison and the general decaf vs caffeine-free question.",
    title: "Date Seed Coffee vs Decaf Coffee: How They Differ | BAL",
    description:
      "Date seed coffee vs decaf coffee: how decaf is made, why it still has a little caffeine, and how the two compare on taste, brewing and price.",
    h1: "Date seed coffee vs decaf: what's different",
  },
  dateSeedCoffeeVsChicory: {
    primary: "date seed coffee vs chicory coffee",
    intent:
      "Head-to-head of two caffeine-free coffee alternatives, date seed coffee and chicory coffee, then the sample and the bags. /coffee-alternatives keeps the broad alternatives comparison and links here.",
    title: "Date Seed Coffee vs Chicory Coffee: Taste and Brewing | BAL",
    description:
      "Date seed coffee vs chicory coffee: two caffeine-free coffee alternatives compared on taste, how each is made, brewing, acidity and price.",
    h1: "Date seed coffee vs chicory coffee: how they compare",
  },
  // /date-seed-coffee-vs-decaf owns the head-to-head "date seed coffee vs decaf".
  // /date-seed-coffee-vs-chicory owns "date seed coffee vs chicory coffee".
  products: {
    primary: "buy date seed coffee",
    intent: "Shop the three bags by brew method.",
    title: "Shop Date Seed Coffee: DateSpresso, GrounDate & Eastern Brew",
    description:
      "Shop date seed coffee from BAL: DateSpresso for espresso, GrounDate for drip and French press, Eastern Brew for a Turkish-style cup. $26.99 per 12 oz bag.",
  },
  datespresso: {
    primary: "date seed espresso alternative",
    intent: "Buy the espresso-style bag.",
    title: "DateSpresso | Date Seed Espresso, Caffeine-Free | BAL Coffee",
    description:
      "DateSpresso is date espresso from 100% roasted date seeds, for espresso machines and lattes. Naturally caffeine-free, acid-free, no additives. 12 oz, $26.99.",
    h1: "DateSpresso: roasted date seed coffee for espresso",
    brewHeading: "How to make DateSpresso",
    brewLink: "DateSpresso, for espresso",
    brewNote:
      "DateSpresso is caffeine-free date espresso: 100% roasted date seeds ground for an espresso machine, with no coffee beans and no additives or preservatives.",
  },
  groundate: {
    primary: "drip and French press date seed coffee",
    intent:
      "Buy the everyday drip, French press, and pour-over bag. Title and meta lead with GrounDate: the page already ranks near position 2 and needs a clearer snippet.",
    title: "GrounDate | Caffeine-Free Drip Date Seed Coffee | BAL",
    description:
      "GrounDate is date seed coffee for drip, French press, pour-over, and cold brew. Naturally caffeine-free, acid-free, 100% date seeds. 12 oz bag, $26.99.",
    h1: "GrounDate: roasted date seed coffee for drip and French press",
    brewHeading: "How to make GrounDate",
    brewLink: "GrounDate, for drip and French press",
    brewNote:
      "GrounDate is the everyday bag for drip, French press, pour-over, and cold brew. It is 100% roasted date seeds, naturally caffeine-free and acid-free.",
  },
  "eastern-brew": {
    primary: "Turkish-style date seed coffee",
    intent: "Buy the fine grind for a cezve.",
    title: "Eastern Brew | Turkish-Style Coffee, Caffeine-Free | BAL",
    description:
      "Eastern Brew is Turkish-style coffee made from roasted date seeds for a cezve. Naturally caffeine-free, acid-free, 100% date seeds. 12 oz bag, $26.99.",
    h1: "Eastern Brew: roasted date seed coffee for Turkish-style brewing",
    brewHeading: "How to make Eastern Brew",
    brewLink: "Eastern Brew, for a Turkish-style cup",
    brewNote:
      "Eastern Brew is Turkish-style coffee ground from roasted date seeds for a cezve or dallah. It is 100% date seeds, naturally caffeine-free and acid-free.",
  },
  faq: {
    primary: "BAL Coffee orders and shipping",
    intent:
      "Support page for orders, shipping, and tracking, plus short answers on caffeine and brewing.",
    title: "BAL Coffee FAQ: Orders, Shipping, Caffeine & Brewing",
    description:
      "Questions about ordering, shipping and tracking BAL Coffee, plus quick answers on caffeine and brewing date seed coffee.",
    h1: "BAL Coffee FAQ",
  },
  about: {
    primary: "BAL Coffee founder",
    intent:
      "Tell Judy Ghashim's story for shoppers who want to know who makes it.",
    title: "About BAL Coffee | Judy Ghashim's Date Seed Coffee",
    description:
      "Judy Ghashim started BAL Coffee in Houston to roast date seed coffee. 100% date seeds, naturally caffeine-free, acid-free, and roasted in small batches.",
  },
  shipping: {
    primary: "US shipping for 12 oz bags",
    intent:
      "Explain that US shipping is $9.99 for one bag, $12.99 for 2 or more, and most orders arrive in 2–5 business days.",
    title: "Shipping & Delivery | BAL Coffee",
    description:
      "How BAL Coffee ships date seed coffee across the US and internationally. US shipping is $9.99 for one bag, $12.99 for 2 or more. International shipping is at the carrier's cost.",
  },
  returns: {
    primary: "all sales are final",
    intent:
      "State that BAL does not accept returns, and how to write about a damaged or wrong item.",
    title: "Returns & Exchanges | BAL Coffee",
    description:
      "All sales are final. BAL Coffee does not accept returns. If an item arrives damaged or isn't what you ordered, contact us and include a photo if you have one.",
  },
  contact: {
    primary: "contact BAL Coffee",
    intent: "Reach the company about an order, tracking, or wholesale.",
    title: "Contact BAL Coffee | Orders, Tracking, and Wholesale",
    description:
      "Email info@balcoffee.com about a BAL Coffee order, tracking, or wholesale. Date seed coffee ships from Houston. Most US orders arrive in 2-5 business days.",
  },
} as const;

export type CoffeeSlug = "datespresso" | "groundate" | "eastern-brew";

export function coffeeSeo(slug: string) {
  if (
    slug === "datespresso" ||
    slug === "groundate" ||
    slug === "eastern-brew"
  ) {
    return pageSeo[slug];
  }
  return undefined;
}

export function brewLinkLabel(slug: string) {
  return coffeeSeo(slug)?.brewLink;
}

const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image",
  alt: "BAL Coffee roasted date seed coffee bags from Houston",
};

export function pageMetadata({
  title,
  description,
  path,
  index = true,
  openGraphType = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  openGraphType?: "website" | "article";
  image?: { url: string; alt: string };
}): Metadata {
  const shareImage = image ?? DEFAULT_SHARE_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: { index, follow: true },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "BAL Coffee",
      locale: "en_US",
      type: openGraphType,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}

/** High-resolution BAL Coffee wordmark for Organization JSON-LD. */
export const ORGANIZATION_LOGO_PATH = "/brand/bal-coffee-logo.png";

export function organizationJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name: "BAL Coffee",
    url,
    email: "info@balcoffee.com",
    logo: {
      "@type": "ImageObject",
      url: `${url}${ORGANIZATION_LOGO_PATH}`,
      contentUrl: `${url}${ORGANIZATION_LOGO_PATH}`,
      caption: "BAL Coffee",
    },
    sameAs: [...ORGANIZATION_SAME_AS],
    description:
      "BAL Coffee makes roasted date seed coffee, a caffeine-free coffee alternative, and ships across the United States and internationally from Houston, Texas.",
    founder: {
      "@type": "Person",
      name: "Judy Ghashim",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Houston",
      addressRegion: "TX",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "info@balcoffee.com",
    },
    ...organizationCommerceFields(url),
  };
}

export function websiteJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BAL Coffee",
    url,
    publisher: { "@id": `${url}/#organization` },
  };
}

export function collectionJsonLd(
  url: string,
  products: { name: string; slug: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Shop roasted date seed coffee",
    url: `${url}/products`,
    isPartOf: { "@type": "WebSite", name: "BAL Coffee", url },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: `${url}/products/${product.slug}`,
      })),
    },
  };
}

export function aboutPageJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: pageSeo.about.title,
    url: `${url}/about`,
    about: { "@id": `${url}/#organization` },
  };
}

export function contactPageJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: pageSeo.contact.title,
    url: `${url}/contact`,
    about: { "@id": `${url}/#organization` },
  };
}
