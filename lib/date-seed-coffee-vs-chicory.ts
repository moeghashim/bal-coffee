/**
 * Visible copy for /date-seed-coffee-vs-chicory. The page, Article JSON-LD,
 * and FAQPage JSON-LD all read this module.
 *
 * Search intent: a head-to-head of date seed coffee and chicory coffee.
 * /coffee-alternatives owns the broad comparison of caffeine-free coffee
 * alternatives and links here for the deeper chicory comparison.
 *
 * Allowed BAL claims only: 100% date seeds, acid-free, naturally
 * caffeine-free, small-batch roasted, no additives or preservatives.
 * Facts about chicory are tied to the cited sources at the bottom.
 */

import type { RichText } from "./rich-text";

export const path = "/date-seed-coffee-vs-chicory";

export const crumbs = [
  { name: "Home", path: "/" },
  { name: "Coffee alternatives", path: "/coffee-alternatives" },
  { name: "Date seed coffee vs chicory", path },
] as const;

export const intro =
  "Date seed coffee and chicory coffee are both caffeine-free drinks that you brew like coffee, but they come from different plants. Date seed coffee is made from roasted date seeds, the pit inside a date. Chicory coffee is made from the roasted root of the chicory plant. This page compares the two on taste, caffeine, acidity, how each is made, brewing and price, using the Cleveland Clinic and Healthline for the facts about chicory. BAL's date seed coffee is 100% roasted date seeds, acid-free, small-batch roasted, with no additives or preservatives.";

export const introLinks: RichText = [
  "Weighing more options, such as dandelion, mushroom blends or roasted grains? See our comparison of ",
  {
    href: "/coffee-alternatives",
    label: "caffeine-free coffee alternatives",
  },
  ".",
];

export const heroActions = [
  {
    href: "#compare",
    label: "See the comparison",
    variant: "solid",
  },
  {
    href: "/#sample",
    label: "Try a free 20g sample",
    variant: "outline",
  },
] as const;

export const compareTitle = "Date seed coffee vs chicory coffee at a glance";

export const compareIntro =
  "Notes on chicory come from the Cleveland Clinic and Healthline, cited at the bottom of this page.";

export const compareHeaders = [
  "",
  "Date seed coffee (BAL)",
  "Chicory coffee",
] as const;

export const compareRows = [
  [
    "Made from",
    "Roasted date seeds (the pit inside a date). 100% date seeds",
    "Roasted chicory root, ground. Sometimes blended with coffee",
  ],
  [
    "Caffeine",
    "None. Naturally caffeine-free",
    "None when it is pure chicory root. Blends with coffee still have caffeine",
  ],
  [
    "Taste",
    "Roasted, smooth and earthy; coffee-inspired, not a copy of coffee",
    "Bitter and coffee-like, often with a roasted, nutty note",
  ],
  [
    "Acidity",
    "BAL's date seed coffee is acid-free",
    "Varies by product; not cited here",
  ],
  [
    "Brewing",
    "Espresso machine, drip, French press, pour-over, cold brew or cezve, depending on the grind",
    "Brewed like coffee grounds, including a filter coffee maker, French press or espresso machine",
  ],
  [
    "Price",
    "$26.99 per 12 oz bag",
    "Varies by brand and bag size; pure roasted chicory is often sold for less per ounce",
  ],
] as const;

export type CompareSection = {
  id: string;
  title: string;
  body: RichText[];
  points?: { lead: string; rest: RichText }[];
};

export const sections: readonly CompareSection[] = [
  {
    id: "made-from",
    title: "How each one is made",
    body: [
      [
        "Date seed coffee starts with the hard pit inside a date. The seeds are roasted, ground and brewed the way coffee is. BAL's bags have one ingredient, roasted date seeds, roasted in small batches with no additives or preservatives. ",
        {
          href: "/date-seed-coffee",
          label: "Read more about what date seed coffee is",
        },
        ".",
      ],
      [
        "Chicory is a blue-flowered herb in the dandelion family. The Cleveland Clinic describes chicory coffee as made from the ground-up roots of the chicory plant, and says it has been used as a coffee substitute for hundreds of years. Healthline notes that chicory root, like coffee beans, can be roasted, ground and brewed into a hot drink. Chicory is sold on its own as pure roasted chicory, and also mixed with coffee, for example in New Orleans-style coffee and chicory.",
      ],
    ],
  },
  {
    id: "caffeine",
    title: "Caffeine",
    body: [
      [
        "Both drinks are naturally caffeine-free when the chicory is pure. The Cleveland Clinic says chicory coffee doesn't have any caffeine, and Healthline describes chicory root as caffeine-free. Neither date seeds nor chicory root contain caffeine, so neither drink needs a decaffeination step.",
      ],
      [
        "The thing to check with chicory is the label. A coffee and chicory blend still contains coffee, and so still contains caffeine. BAL's date seed coffee is 100% date seeds, with nothing mixed in.",
      ],
    ],
  },
  {
    id: "taste",
    title: "Taste",
    body: [
      [
        "The Cleveland Clinic says chicory is brewed just like traditional coffee and offers a similar bitter taste. Healthline says it tastes very similar to coffee.",
      ],
      [
        "Date seed coffee is coffee-inspired rather than a copy. It tastes roasted, smooth and earthy, with a dark cup and a toasty aroma. It isn't sweet, because it is made from the seed, not the fruit. Each BAL bag leans a different way: DateSpresso is rich and bold, GrounDate is smooth and mellow, and Eastern Brew is warm and roasted for a Turkish-style cup. Taste is personal, so the best comparison is a side-by-side cup.",
      ],
    ],
  },
  {
    id: "acidity",
    title: "Acidity",
    body: [
      [
        "BAL's date seed coffee is acid-free. The only ingredient is roasted date seeds. We don't have a cited source for the acidity of chicory, so this page doesn't compare the two on acidity beyond that.",
      ],
    ],
  },
  {
    id: "brewing",
    title: "Brewing",
    body: [
      [
        "Healthline says ground chicory can be brewed like regular coffee grounds, in a filter coffee maker, a French press or an espresso machine. Date seed coffee also uses the coffee gear you already own. The thing to match is the grind, and BAL grinds each bag for one method:",
      ],
    ],
    points: [
      {
        lead: "Espresso machine:",
        rest: [
          " ",
          { href: "/products/datespresso", label: "DateSpresso" },
          ", for shots and ",
          { href: "/caffeine-free-latte", label: "caffeine-free lattes" },
          ".",
        ],
      },
      {
        lead: "Drip machine, French press, pour-over or cold brew:",
        rest: [" ", { href: "/products/groundate", label: "GrounDate" }, "."],
      },
      {
        lead: "Cezve or dallah (Turkish coffee pot):",
        rest: [
          " ",
          { href: "/products/eastern-brew", label: "Eastern Brew" },
          ", a fine grind for a Turkish-style cup.",
        ],
      },
    ],
  },
  {
    id: "price",
    title: "Price",
    body: [
      [
        "Each BAL 12 oz bag is $26.99. Chicory prices vary by brand and bag size, and pure roasted chicory is often sold for less per ounce than specialty coffee alternatives. Prices change often, so check current listings. US shipping for BAL is $9.99 for one bag and $12.99 for 2 or more bags. Ships in 1–2 business days; most orders arrive in 2–5 business days.",
      ],
    ],
  },
  {
    id: "which",
    title: "Which one should you choose?",
    body: [
      [
        "If you like a bitter, coffee-like cup and want a long-standing coffee substitute, chicory is a fair choice. If you want a single-ingredient drink from roasted date seeds, ground for your espresso machine, drip or French press, or a cezve, date seed coffee is built for that. Either way, check that what you buy is pure chicory if you want no caffeine.",
      ],
    ],
  },
];

export const tryTitle = "Try date seed coffee before you buy a bag";

export const tryBody: RichText[] = [
  [
    "The easiest way to compare is to taste it. A 20g sample of each blend is $0; you pay shipping at checkout. Each sample is 20g, enough for one cup. One sample of each blend per customer. ",
    { href: "/#sample", label: "Get a free 20g sample" },
    ".",
  ],
  [
    "Ready for a full bag? Pick the one that matches how you brew: ",
    { href: "/products/datespresso", label: "DateSpresso" },
    " for espresso machines, ",
    { href: "/products/groundate", label: "GrounDate" },
    " for drip, French press, pour-over and cold brew, or ",
    { href: "/products/eastern-brew", label: "Eastern Brew" },
    " for a Turkish-style cup. Or see ",
    { href: "/products", label: "all three bags" },
    ".",
  ],
];

export const moreGuidesTitle = "Related comparisons and guides";

export const moreGuides: { href: string; label: string; rest: string }[] = [
  {
    href: "/coffee-alternatives",
    label: "Caffeine-free coffee alternatives",
    rest: " Date seed coffee, chicory, dandelion, grains, carob and rooibos compared.",
  },
  {
    href: "/date-seed-coffee-vs-decaf",
    label: "Date seed coffee vs decaf",
    rest: " Why decaf still has a little caffeine, and how the two compare.",
  },
  {
    href: "/date-seed-coffee-vs-coffee",
    label: "Date seed coffee vs regular coffee",
    rest: " How date seed coffee compares with regular coffee.",
  },
  {
    href: "/how-to-make-date-seed-coffee",
    label: "How to make date seed coffee",
    rest: " Step-by-step brewing for each grind.",
  },
];

export const faqs = [
  {
    id: "faq-difference",
    question:
      "What is the difference between date seed coffee and chicory coffee?",
    answer:
      "They come from different plants. Date seed coffee is made from roasted date seeds, the pit inside a date. Chicory coffee is made from roasted chicory root. Both are naturally caffeine-free when the chicory is pure.",
  },
  {
    id: "faq-chicory-caffeine",
    question: "Does chicory coffee have caffeine?",
    answer:
      "Pure chicory root coffee is caffeine-free, according to the Cleveland Clinic and Healthline. Chicory that is blended with coffee still has caffeine from the coffee, so check the label.",
  },
  {
    id: "faq-taste",
    question: "Does chicory coffee taste like date seed coffee?",
    answer:
      "They are similar but not the same. Chicory is often described as bitter and coffee-like. Date seed coffee tastes roasted, smooth and earthy, and is coffee-inspired rather than a copy of coffee.",
  },
  {
    id: "faq-brew",
    question: "Can I brew date seed coffee and chicory the same way?",
    answer:
      "Mostly, yes. Healthline says ground chicory can be brewed in a filter coffee maker, French press or espresso machine. For date seed coffee, match the grind to the method: GrounDate for drip, French press, pour-over or cold brew, DateSpresso for espresso, and Eastern Brew for a cezve or dallah.",
  },
  {
    id: "faq-acid",
    question: "Is date seed coffee acidic?",
    answer:
      "BAL's date seed coffee is acid-free. The only ingredient is roasted date seeds.",
  },
  {
    id: "faq-sample",
    question: "Can I try date seed coffee before buying a bag?",
    answer:
      "Yes. A 20g sample of each blend is $0; you pay shipping at checkout. Each sample is enough for one cup. One sample of each blend per customer.",
  },
] as const;

export const sourcesTitle = "Sources";

export const sourcesIntro =
  "Facts about chicory on this page come from the sources below. BAL product claims (100% date seeds, naturally caffeine-free, acid-free, small-batch roasted, no additives or preservatives) are about BAL Coffee, not about other products.";

export const sources: { href: string; label: string; rest: string }[] = [
  {
    href: "https://health.clevelandclinic.org/coffee-alternatives",
    label:
      "Cleveland Clinic, “Coffee Alternatives and Why You Should Try Them.”",
    rest: " Chicory coffee is made from the ground-up roots of the chicory plant, is brewed like traditional coffee with a similar bitter taste, and doesn't have any caffeine.",
  },
  {
    href: "https://www.healthline.com/nutrition/coffee-alternatives",
    label:
      "Healthline, “9 Alternatives to Coffee (And Why You Should Try Them).”",
    rest: " Chicory root can be roasted, ground and brewed, tastes very similar to coffee, is caffeine-free, and can be brewed in a filter coffee maker, French press or espresso machine.",
  },
];

export const closeTitle = "Try date seed coffee for yourself";
export const closeBody: RichText = [
  "A 20g sample of each blend is $0; you pay shipping. Full bags are 12 oz of 100% roasted date seeds, $26.99 each.",
];
export const closeHref = "/#sample";
export const closeLabel = "Try a free 20g sample";
export const closeSecondary = {
  href: "/products",
  label: "Shop all three bags",
} as const;
