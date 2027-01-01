/**
 * Visible copy for /caffeine-free-coffee-gift-guide. The page, Article
 * JSON-LD, and FAQPage JSON-LD all read this module.
 *
 * Allowed claims only: 100% date seeds, acid-free, naturally caffeine-free,
 * small-batch roasted, no additives or preservatives. No organic, health,
 * or free-shipping wording. Public email is info@balcoffee.com.
 */

import type { RichText } from "./rich-text";

export const path = "/caffeine-free-coffee-gift-guide";

export const crumbs = [
  { name: "Home", path: "/" },
  { name: "Date seed coffee", path: "/date-seed-coffee" },
  { name: "Gift guide", path },
] as const;

export const SHIPPING_TIMING =
  "Ships in 1–2 business days; most orders arrive in 2–5 business days.";

export const SHIPPING_RATES =
  "US shipping is $9.99 for one bag, $12.99 for 2 or more bags.";

export const PUBLIC_EMAIL = "info@balcoffee.com";

export const intro: RichText = [
  "Looking for gifts for a decaf coffee lover, or anyone who loves the ritual of coffee but skips caffeine? ",
  { href: "/date-seed-coffee", label: "Date seed coffee" },
  " makes a thoughtful gift. It's brewed like coffee, from roasted date seeds instead of coffee beans, so it's naturally caffeine-free. It isn't decaf: there are no coffee beans, so there's no caffeine to remove. BAL roasts 100% date seeds in small batches and grinds them three ways: for an espresso machine, for drip and French press, and for a Turkish-style cup. Each 12 oz bag is $26.99 and ships from Houston to addresses across the US and internationally.",
];

export const heroActions = [
  {
    href: "/products",
    label: "Shop all three bags",
    variant: "solid",
  },
] as const;

export const heroPhoto = {
  src: "/gift-guide/hero-bags.jpg",
  alt: "Three BAL date seed coffee bags, DateSpresso, GrounDate and Eastern Brew, with dates in front",
  width: 2400,
  height: 1600,
} as const;

export const goodGift: readonly { lead: string; rest: RichText }[] = [
  {
    lead: "100% date seeds.",
    rest: [
      " The only ingredient is roasted date seeds. No coffee beans, no additives or preservatives.",
    ],
  },
  {
    lead: "Naturally caffeine-free.",
    rest: [
      " There's no caffeine to take out, which is different from decaf. ",
      {
        href: "/date-seed-coffee-vs-coffee",
        label: "See how it compares with coffee and decaf",
      },
      ".",
    ],
  },
  { lead: "Acid-free.", rest: [] },
  { lead: "Roasted in small batches.", rest: [] },
  {
    lead: "Fits the gear they already own.",
    rest: [" Pick the bag that matches how they make coffee now."],
  },
];

export type GiftBag = {
  id: string;
  title: string;
  href: string;
  cta: string;
  image: { src: string; alt: string; width: number; height: number };
  body: RichText;
  goodFor: string;
  giftIdea?: RichText;
};

export const bags: readonly GiftBag[] = [
  {
    id: "datespresso",
    title: "For the espresso lover: DateSpresso",
    href: "/products/datespresso",
    cta: "Shop DateSpresso, $26.99",
    image: {
      src: "/gift-guide/datespresso-cup.jpg",
      alt: "DateSpresso bag beside a cup of date seed coffee with milk, dates, and a small pitcher of milk",
      width: 2000,
      height: 1333,
    },
    body: [
      {
        href: "/products/datespresso",
        label: "DateSpresso",
      },
      " is ground for espresso machines, for shots, lattes and iced drinks. It works in any espresso machine. A dual-wall filter, or a stronger setting than you'd use for fresh-ground espresso, gives the best result. It pairs well with oat milk.",
    ],
    goodFor:
      "the friend with a home espresso machine, or the person who orders a latte every afternoon.",
    giftIdea: [
      "tuck in a printed card with our ",
      {
        href: "/caffeine-free-latte",
        label: "caffeine-free latte recipe",
      },
      ".",
    ],
  },
  {
    id: "groundate",
    title: "For the everyday drip or French press drinker: GrounDate",
    href: "/products/groundate",
    cta: "Shop GrounDate, $26.99",
    image: {
      src: "/gift-guide/groundate-pour-over.jpg",
      alt: "BAL GrounDate date seed coffee bag beside a pour-over dripper",
      width: 2000,
      height: 1333,
    },
    body: [
      {
        href: "/products/groundate",
        label: "GrounDate",
      },
      " is ground for traditional coffee machines, pour-over and French press, and it works as cold brew too: 1 part grounds to 4 parts water, steeped 12–24 hours. It tastes smooth, balanced and mellow, and it's an easy swap into a morning or after-dinner routine.",
    ],
    goodFor: "the parent, coworker or neighbor who brews a pot every day.",
  },
  {
    id: "eastern-brew",
    title: "For the Turkish or Arabic coffee lover: Eastern Brew",
    href: "/products/eastern-brew",
    cta: "Shop Eastern Brew, $26.99",
    image: {
      src: "/gift-guide/eastern-brew-cezve.jpg",
      alt: "BAL Eastern Brew date seed coffee with a copper cezve being poured into a small cup",
      width: 2000,
      height: 1333,
    },
    body: [
      {
        href: "/products/eastern-brew",
        label: "Eastern Brew",
      },
      " is a fine grind for a Turkish-style cup in a cezve or dallah. Heat one small 2 oz cup of water per serving. Just before it boils, add one heaping teaspoon of Eastern Brew per serving and stir. Let it boil for 1–2 minutes, then serve right away.",
    ],
    goodFor:
      "anyone who grew up with a cezve on the stove, or who hosts guests with small cups after dinner.",
    giftIdea: ["pair it with a cezve or a set of small coffee cups."],
  },
];

export const allThree: RichText[] = [
  [
    "If you don't know how they brew, a bag of each lets them try espresso, drip and Turkish-style. All three are $26.99 per 12 oz bag. ",
    { href: "/products", label: "Compare the three bags" },
    ".",
  ],
];

export const pairings = [
  {
    lead: "For DateSpresso:",
    rest: " a milk frother, a jar of vanilla or caramel syrup, or a pair of glass latte cups.",
  },
  {
    lead: "For GrounDate:",
    rest: " a French press, a cold brew pitcher, or a jar of cinnamon or cardamom.",
  },
  {
    lead: "For Eastern Brew:",
    rest: " a copper cezve, small demitasse cups, or a box of dates to serve alongside.",
  },
] as const;

export const pairingClose: RichText = [
  "For any bag: a handwritten card with the ",
  {
    href: "/how-to-make-date-seed-coffee",
    label: "brewing guide",
  },
  " link so they can start right away.",
];

export const whoItsForIntro = "Date seed coffee makes a good gift for:";

export const whoItsFor: readonly RichText[] = [
  ["Coffee lovers who have cut out caffeine and miss the ritual."],
  ["People who want a warm, coffee-style cup in the evening without caffeine."],
  ["Hosts who want a caffeine-free option for guests after dinner."],
  [
    "Anyone curious about a coffee-style drink made from roasted date seeds. ",
    { href: "/date-seed-coffee", label: "Buy date seed coffee" },
    ".",
  ],
  [
    "Family and friends celebrating Ramadan or Eid. See ",
    {
      href: "/caffeine-free-coffee-for-ramadan",
      label: "caffeine-free coffee for Ramadan",
    },
    ".",
  ],
];

export const ordering = {
  price: { lead: "Price:", rest: " $26.99 per 12 oz bag." },
  shipping: {
    lead: "Shipping:",
    rest: [
      " from Houston to addresses across the US and internationally. ",
      SHIPPING_RATES,
      " ",
      SHIPPING_TIMING,
      " ",
      { href: "/shipping", label: "Shipping details" },
      ".",
    ] as RichText,
  },
  timing: {
    lead: "Holiday timing:",
    rest: " carriers get busy in December, so order early if the gift needs to arrive by a certain day.",
  },
  returns: {
    lead: "Returns:",
    rest: [
      " all sales are final. If an item arrives damaged or isn't what you ordered, email ",
      PUBLIC_EMAIL,
      ", with a photo if you have one. ",
      { href: "/returns", label: "Returns policy" },
      ".",
    ] as RichText,
  },
} as const;

export const faqs = [
  {
    id: "faq-decaf",
    question: "Is date seed coffee the same as decaf coffee?",
    answer:
      "No. Decaf starts with coffee beans and has most of the caffeine removed. Date seed coffee has no coffee beans at all. It's made from 100% roasted date seeds, which are naturally caffeine-free.",
  },
  {
    id: "faq-which-bag",
    question: "Which BAL bag should I give?",
    answer:
      "Match it to how they brew now. DateSpresso is for espresso machines, GrounDate is for drip, pour-over and French press, and Eastern Brew is for a Turkish-style cup in a cezve or dallah.",
  },
  {
    id: "faq-taste",
    question: "Does it taste like coffee?",
    answer:
      "It's coffee-inspired rather than a copy of coffee. It brews a dark cup with a roasted aroma and tastes roasted, smooth and earthy. It's made from the seed, not the fruit, so it isn't sweet.",
  },
  {
    id: "faq-shipping",
    question: "How much does it cost and how fast does it ship?",
    answer: `Each 12 oz bag is $26.99. Orders ship from Houston. ${SHIPPING_RATES} ${SHIPPING_TIMING}`,
  },
  {
    id: "faq-returns",
    question: "Can the gift be returned?",
    answer: `All sales are final. If an item arrives damaged or isn't what was ordered, email ${PUBLIC_EMAIL}, with a photo if you have one.`,
  },
] as const;

export const closeTitle = "Shop the bags";
export const closeLabel = "Shop all three bags";
export const closeHref = "/products";
export const closeBody: RichText = [
  "Each 12 oz bag is $26.99 and ships from Houston. ",
  SHIPPING_RATES,
  " ",
  SHIPPING_TIMING,
  " For a wider look at caffeine-free options, see our ",
  { href: "/coffee-alternatives", label: "coffee alternatives comparison" },
  ".",
];
