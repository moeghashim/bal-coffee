/**
 * Visible copy for /caffeine-free-coffee-for-ramadan. The page, Article
 * JSON-LD, and FAQPage JSON-LD all read this module.
 *
 * Allowed claims only: 100% date seeds, acid-free, naturally caffeine-free,
 * small-batch roasted, no additives or preservatives. No organic, health,
 * fasting-benefit, hydration, or free-shipping wording. Reasons to skip
 * caffeine at suhoor stay about sleep and personal preference. Public email
 * is info@balcoffee.com. The brand is not positioned as Houston-only.
 */

import type { RichText } from "./rich-text";

export const path = "/caffeine-free-coffee-for-ramadan";

export const crumbs = [
  { name: "Home", path: "/" },
  { name: "Date seed coffee", path: "/date-seed-coffee" },
  { name: "Caffeine-free coffee for Ramadan", path },
] as const;

export const SHIPPING_TIMING =
  "Ships in 1–2 business days; most orders arrive in 2–5 business days.";

export const SHIPPING_RATES =
  "US shipping is $9.99 for one bag, $12.99 for 2 or more bags. Those rates are US-only.";

export const SHIPPING_INTERNATIONAL =
  "International shipping is charged at the carrier's actual cost, calculated at checkout.";

export const PUBLIC_EMAIL = "info@balcoffee.com";

export const intro: RichText = [
  "If coffee is part of your suhoor or iftar, a caffeine-free cup lets you keep the ritual through Ramadan. BAL's ",
  { href: "/date-seed-coffee", label: "date seed coffee" },
  " is brewed like coffee from 100% roasted date seeds, not coffee beans, so it's naturally caffeine-free. It works as a warm cup before the fast at suhoor, a coffee-style drink after iftar, or a gift for Eid.",
];

export const heroActions = [
  {
    href: "/products",
    label: "Shop date seed coffee",
    variant: "solid",
  },
  {
    href: "/#sample",
    label: "Try a 20g sample",
    variant: "outline",
  },
] as const;

export const heroPhoto = {
  src: "/gift-guide/eastern-brew-cezve.jpg",
  alt: "BAL Eastern Brew date seed coffee with a copper cezve being poured into a small cup",
  width: 2000,
  height: 1333,
} as const;

export const datesTitle = "Ramadan 2027 dates";

export const datesBody: RichText[] = [
  [
    "Ramadan 2027 is expected to begin on Monday, February 8, 2027, and Eid al-Fitr is expected around Tuesday, March 9, 2027. Both dates depend on the sighting of the new moon, so the official start can differ by a day from place to place.",
  ],
];

export const whyTitle = "Why some people skip caffeine at suhoor";

export const whyBody: RichText[] = [
  [
    "Suhoor is the meal before dawn, and many people go back to sleep for a while afterward. Some worry that a strong cup of coffee at that hour will keep them awake, so they switch to something without caffeine for the month. Others simply prefer a gentler cup, or want to cut back on caffeine during Ramadan.",
  ],
  [
    "Everyone's routine is different, and this is a matter of preference, not a rule. If you'd like the taste and ritual of coffee at suhoor without the caffeine, date seed coffee is one option: it brews a dark, roasted cup and is naturally caffeine-free. It isn't decaf. Decaf starts with coffee beans and has most of the caffeine removed, while date seeds never had caffeine to begin with. ",
    {
      href: "/date-seed-coffee-vs-coffee",
      label: "See how date seed coffee compares with coffee and decaf",
    },
    ".",
  ],
];

export const whenTitle = "Suhoor and iftar: when to drink it";

export const whenItems: { lead: string; rest: RichText }[] = [
  {
    lead: "At suhoor:",
    rest: [
      " brew a cup to go with your meal, or add warm milk for a latte-style drink. If you usually have coffee before dawn, it can take the same place in the routine.",
    ],
  },
  {
    lead: "After iftar:",
    rest: [
      " serve it in small cups with dates, the way Arabic coffee is often served to guests. A warm cup in the evening doesn't come with caffeine.",
    ],
  },
  {
    lead: "When hosting:",
    rest: [
      " keep a cezve or pot ready for guests after iftar or taraweeh. Guests who skip caffeine still get a coffee-style cup.",
    ],
  },
  {
    lead: "Iced, on warmer days:",
    rest: [
      " make GrounDate cold brew ahead of time and pour it over ice after iftar.",
    ],
  },
];

export const brewTitle = "How to brew BAL date seed coffee for Ramadan";

export const brewIntro: RichText = [
  "Each BAL bag is ground for a different way of brewing. Pick the one that matches your kitchen, or see the full ",
  {
    href: "/how-to-make-date-seed-coffee",
    label: "brewing guide for date seed coffee",
  },
  ".",
];

export const brewMethods: {
  id: string;
  title: string;
  href: string;
  cta: string;
  body: RichText;
}[] = [
  {
    id: "eastern-brew",
    title: "Turkish-style cup in a cezve: Eastern Brew",
    href: "/products/eastern-brew",
    cta: "Shop Eastern Brew, $26.99",
    body: [
      {
        href: "/products/eastern-brew",
        label: "Eastern Brew",
      },
      " is a fine grind for a cezve or dallah. Heat one small 2 oz cup of water per serving. Just before it boils, add one heaping teaspoon of Eastern Brew per serving and stir. Let it boil for 1–2 minutes, then serve right away. Cardamom goes well with it, which makes it a natural fit for a Ramadan table.",
    ],
  },
  {
    id: "groundate",
    title: "Drip, pour-over, French press or cold brew: GrounDate",
    href: "/products/groundate",
    cta: "Shop GrounDate, $26.99",
    body: [
      {
        href: "/products/groundate",
        label: "GrounDate",
      },
      " goes in a coffee machine, pour-over or French press the same way you'd use regular ground coffee, so a pot for the family at suhoor is easy. For cold brew, use 1 part GrounDate to 4 parts water, steep 12–24 hours, then strain.",
    ],
  },
  {
    id: "datespresso",
    title: "Espresso and lattes: DateSpresso",
    href: "/products/datespresso",
    cta: "Shop DateSpresso, $26.99",
    body: [
      {
        href: "/products/datespresso",
        label: "DateSpresso",
      },
      " works in any espresso machine. A dual-wall filter, or a stronger setting than you'd use for fresh-ground espresso, gives the best result. Serve it as a shot or turn it into a latte with warm milk. Our ",
      { href: "/caffeine-free-latte", label: "caffeine-free latte guide" },
      " has the steps for hot and iced lattes.",
    ],
  },
];

export const brewTip =
  "Date seed coffee often brews lighter than coffee, so judge it by taste, not color. If you want it stronger, add more grounds rather than brewing longer.";

export const servingTitle = "Serving ideas with dates and cardamom";

export const servingIntro =
  "A few simple ways to serve date seed coffee during Ramadan:";

export const servingIdeas: { lead: string; rest: string }[] = [
  {
    lead: "Dates and small cups.",
    rest: " Serve Eastern Brew in small cups with a plate of dates on the side, the classic pairing for guests after iftar.",
  },
  {
    lead: "Cardamom.",
    rest: " Add a pinch of ground cardamom, or a lightly crushed pod, to the cezve with the grounds for a warm, spiced cup.",
  },
  {
    lead: "A touch of sweetness.",
    rest: " Date seed coffee is made from the seed, not the fruit, so it isn't sweet on its own. Add a little date syrup or honey if you like.",
  },
  {
    lead: "With milk.",
    rest: " Add warm milk to a brewed cup, or make a latte with DateSpresso, for a softer drink at suhoor.",
  },
  {
    lead: "Cinnamon.",
    rest: " A light dusting of cinnamon on top of a milk drink adds a little warmth.",
  },
];

export const sampleTitle = "Try it before Ramadan with a 20g sample";

export const sampleBody: RichText[] = [
  [
    "Not sure if date seed coffee is for you? A 20g sample of each blend is $0; you pay shipping at checkout. One sample of each blend per customer. Pick a sample from the ",
    { href: "/#sample", label: "sample offer on the homepage" },
    ". Ordering early gives you time to try it before Ramadan begins.",
  ],
];

export const eidTitle = "Gifting date seed coffee for Ramadan and Eid";

export const eidBody: RichText[] = [
  [
    "A bag of date seed coffee makes a thoughtful Ramadan or Eid gift for family, friends, hosts and coworkers, especially anyone who loves coffee but skips caffeine. Eastern Brew suits someone who brews in a cezve or dallah, GrounDate suits the everyday drip or French press drinker, and DateSpresso suits the latte lover. If you don't know how they brew, a bag of each lets them try all three.",
  ],
  [
    "Pair a bag with a box of dates, a cezve, or a set of small cups. Our ",
    {
      href: "/caffeine-free-coffee-gift-guide",
      label: "caffeine-free coffee gift guide",
    },
    " has more ideas for picking a bag.",
  ],
];

export const orderingTitle = "Ordering and shipping";

export const ordering = {
  price: { lead: "Price: ", rest: " each 12 oz bag is $26.99." },
  shipping: {
    lead: "US shipping: ",
    rest: " $9.99 for one bag, $12.99 for 2 or more bags. Those rates are US-only.",
  },
  international: {
    lead: "International: ",
    rest: " charged at the carrier's actual cost, calculated at checkout.",
  },
  timing: {
    lead: "Timing: ",
    rest: ` orders ship from Houston, Texas. ${SHIPPING_TIMING} Order ahead if a gift needs to arrive before Ramadan or Eid.`,
  },
  returns: {
    lead: "Returns: ",
    rest: [
      " all sales are final. If an item arrives damaged or isn't what you ordered, email ",
      PUBLIC_EMAIL,
      ", with a photo if you have one. ",
      { href: "/returns", label: "Returns policy" },
      ".",
    ] as RichText,
  },
  ratesLink: { href: "/shipping", label: "Full shipping policy" },
} as const;

export const faqs = [
  {
    id: "faq-caffeine-free",
    question: "Is date seed coffee caffeine-free?",
    answer:
      "Yes. BAL's date seed coffee is made from 100% roasted date seeds, which are naturally caffeine-free. There are no coffee beans in it.",
  },
  {
    id: "faq-decaf",
    question: "Is date seed coffee the same as decaf?",
    answer:
      "No. Decaf starts with coffee beans and has most of the caffeine removed. Date seed coffee has no coffee beans, so there was never any caffeine to remove.",
  },
  {
    id: "faq-when",
    question: "Can I drink date seed coffee at suhoor or after iftar?",
    answer:
      "Yes. It's brewed like coffee, so it fits either time: a warm cup with your suhoor meal, or small cups with dates after iftar. Because it's naturally caffeine-free, it's an option for people who prefer to skip caffeine during Ramadan.",
  },
  {
    id: "faq-taste",
    question: "What does date seed coffee taste like?",
    answer:
      "It's coffee-inspired rather than a copy of coffee. It brews a dark cup with a roasted aroma and tastes roasted, smooth and earthy. It's made from the seed, not the fruit, so it isn't sweet.",
  },
  {
    id: "faq-cardamom",
    question: "Can I add cardamom to date seed coffee?",
    answer:
      "Yes. Cardamom goes well with Eastern Brew in a cezve. Add a pinch of ground cardamom, or a lightly crushed pod, with the grounds.",
  },
  {
    id: "faq-dates",
    question: "When does Ramadan 2027 start?",
    answer:
      "Ramadan 2027 is expected to begin on Monday, February 8, 2027, and Eid al-Fitr is expected around Tuesday, March 9, 2027. The exact dates depend on the sighting of the new moon.",
  },
  {
    id: "faq-gift",
    question: "Is date seed coffee a good Eid gift?",
    answer:
      "It can be a thoughtful gift for someone who enjoys coffee but skips caffeine. Match the bag to how they brew: DateSpresso for espresso and lattes, GrounDate for drip and French press, or Eastern Brew for a Turkish-style cup.",
  },
  {
    id: "faq-shipping",
    question: "How much is shipping, and how long does it take?",
    answer: `Each 12 oz bag is $26.99. ${SHIPPING_RATES} ${SHIPPING_INTERNATIONAL} ${SHIPPING_TIMING} All sales are final.`,
  },
] as const;

export const closeTitle = "Get ready for Ramadan";
export const closeLabel = "Shop all three bags";
export const closeHref = "/products";
export const closeBody: RichText = [
  "Each 12 oz bag is $26.99. ",
  SHIPPING_RATES,
  " ",
  SHIPPING_TIMING,
  " Want to try it first? A 20g sample of each blend is $0; you pay shipping at checkout. See the ",
  { href: "/#sample", label: "sample offer" },
  ".",
];
