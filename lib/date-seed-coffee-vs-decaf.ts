/**
 * Visible copy for /date-seed-coffee-vs-decaf. The page, Article JSON-LD,
 * and FAQPage JSON-LD all read this module.
 *
 * Search intent: a head-to-head of date seed coffee and decaf coffee.
 * /date-seed-coffee-vs-coffee owns "date seed coffee vs coffee" and the
 * general "decaf vs caffeine-free" question; this page links back to it.
 *
 * Allowed BAL claims only: 100% date seeds, acid-free, naturally
 * caffeine-free, small-batch roasted, no additives or preservatives.
 * Facts about decaf are tied to the cited sources at the bottom.
 */

import type { RichText } from "./rich-text";

export const path = "/date-seed-coffee-vs-decaf";

export const crumbs = [
  { name: "Home", path: "/" },
  { name: "Date seed coffee", path: "/date-seed-coffee" },
  { name: "vs decaf", path },
] as const;

export const intro =
  "Decaf is coffee with most of its caffeine removed. Date seed coffee is made from roasted date seeds, which never had caffeine, so it is naturally caffeine-free. Both are brewed like coffee, but they differ in caffeine, taste, acidity and price. This page compares them side by side, using the FDA and the National Coffee Association for the facts about decaf, and tells you when each one makes sense. BAL's date seed coffee is 100% roasted date seeds, acid-free, small-batch roasted, with no additives or preservatives.";

export const introLinks: RichText = [
  "Comparing date seed coffee with regular coffee instead? See ",
  {
    href: "/date-seed-coffee-vs-coffee",
    label: "date seed coffee vs regular coffee",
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

export const compareTitle = "Date seed coffee vs decaf at a glance";

export const compareIntro =
  "Caffeine figures and the decaffeination notes come from the FDA and the National Coffee Association, cited at the bottom of this page.";

export const compareHeaders = [
  "",
  "Date seed coffee (BAL)",
  "Decaf coffee",
] as const;

export const compareRows = [
  [
    "Made from",
    "Roasted date seeds (the pit inside a date). 100% date seeds",
    "Roasted coffee beans that have had most of their caffeine removed",
  ],
  [
    "Caffeine",
    "None. Naturally caffeine-free",
    "A little. Typically 2–15 mg per 8 fl oz cup, according to the FDA",
  ],
  [
    "Taste",
    "Roasted, smooth and earthy; coffee-inspired, not a copy of coffee",
    "Tastes like coffee, because it is coffee",
  ],
  [
    "Acidity",
    "BAL's date seed coffee is acid-free",
    "Varies by bean and roast, as with regular coffee",
  ],
  [
    "Brewing",
    "Espresso machine, drip, French press, pour-over, cold brew or cezve, depending on the grind",
    "Every coffee method",
  ],
  [
    "Price",
    "$26.99 per 12 oz bag",
    "Varies by brand, roast and store; grocery-shelf 12 oz bags are often listed around $7–$15",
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
        "Date seed coffee starts with the hard pit inside a date. The seeds are roasted, ground and brewed the way coffee is. BAL's bags have one ingredient, roasted date seeds, roasted in small batches with no additives or preservatives. There are no coffee beans in them. ",
        {
          href: "/date-seed-coffee",
          label: "Read more about what date seed coffee is",
        },
        ".",
      ],
      [
        "Decaf starts with green, unroasted coffee beans. The National Coffee Association explains that the beans are warmed and soaked so the caffeine can be drawn out, and that decaffeination typically removes around 97% of the caffeine. The University of Queensland describes three main ways this is done: chemical solvents, liquid carbon dioxide, or water with filters (often called the water or Swiss water process). After that, the beans are dried and roasted like any other coffee.",
      ],
    ],
  },
  {
    id: "caffeine",
    title: "Caffeine: a little versus none",
    body: [
      [
        'The FDA says "decaffeinated" does not mean caffeine-free, and that an 8-fluid-ounce cup of decaf coffee typically has 2 to 15 milligrams of caffeine. For most people that is a small amount. If you are cutting caffeine completely, though, decaf is not zero.',
      ],
      [
        "Date seed coffee never had caffeine to begin with, because date seeds don't contain it. That is why it is called naturally caffeine-free rather than decaffeinated. For the wider difference between the two ideas, see ",
        {
          href: "/date-seed-coffee-vs-coffee",
          label: "date seed coffee vs regular coffee",
        },
        ", which also covers decaf vs caffeine-free.",
      ],
    ],
  },
  {
    id: "taste",
    title: "Taste",
    body: [
      [
        "Decaf tastes like coffee, because it is coffee. The roast, the bean and the brewing method shape the cup the same way they do for regular coffee.",
      ],
      [
        "Date seed coffee is coffee-inspired rather than a copy. It tastes roasted, smooth and earthy, with a dark cup and a toasty aroma. It isn't sweet, because it is made from the seed, not the fruit. Each BAL bag leans a different way: DateSpresso is rich and bold, GrounDate is smooth and mellow, and Eastern Brew is warm and roasted for a Turkish-style cup. It goes well with oat milk, whole milk, cinnamon, cardamom or vanilla.",
      ],
    ],
  },
  {
    id: "acidity",
    title: "Acidity",
    body: [
      [
        "BAL's date seed coffee is acid-free. The only ingredient is roasted date seeds. Decaf is still coffee, so its acidity varies with the bean and the roast, just as it does with regular coffee.",
      ],
    ],
  },
  {
    id: "brewing",
    title: "Brewing",
    body: [
      [
        "Decaf is brewed exactly like regular coffee, with any method. Date seed coffee also uses the coffee gear you already own. The thing to match is the grind, and BAL grinds each bag for one method:",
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
          ".",
        ],
      },
    ],
  },
  {
    id: "price",
    title: "Price",
    body: [
      [
        "Each BAL 12 oz bag is $26.99. Decaf prices vary widely by brand, roast and store; grocery-shelf 12 oz bags of ground decaf are often listed somewhere around $7 to $15, and specialty decaf can cost more. Prices change often, so check current shelf prices. US shipping for BAL is $9.99 for one bag and $12.99 for 2 or more bags. Ships in 1–2 business days; most orders arrive in 2–5 business days.",
      ],
    ],
  },
  {
    id: "which",
    title: "Which one should you choose?",
    body: [
      [
        "If you want the taste of coffee and only a little caffeine, decaf may be all you need. If you want a warm, coffee-style cup with no caffeine at all and no coffee beans, date seed coffee is built for that. Some people keep both: decaf when they want coffee flavor, date seed coffee for the evening cup or any time they want zero caffeine.",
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
    href: "/date-seed-coffee-vs-coffee",
    label: "Date seed coffee vs regular coffee",
    rest: " How date seed coffee compares with regular coffee, and decaf vs caffeine-free.",
  },
  {
    href: "/date-seed-coffee-vs-chicory",
    label: "Date seed coffee vs chicory coffee",
    rest: " Two caffeine-free coffee alternatives compared side by side.",
  },
  {
    href: "/coffee-alternatives",
    label: "Caffeine-free coffee alternatives",
    rest: " Date seed coffee, chicory, dandelion, grains, carob and rooibos compared.",
  },
  {
    href: "/how-to-make-date-seed-coffee",
    label: "How to make date seed coffee",
    rest: " Step-by-step brewing for each grind.",
  },
  {
    href: "/caffeine-free-coffee-gift-guide",
    label: "Caffeine-free gift guide",
    rest: " Gift ideas for decaf coffee lovers.",
  },
];

export const faqs = [
  {
    id: "faq-same",
    question: "Is date seed coffee the same as decaf?",
    answer:
      "No. Decaf is coffee with most of its caffeine removed. Date seed coffee is made from roasted date seeds, not coffee beans, and is naturally caffeine-free.",
  },
  {
    id: "faq-decaf-caffeine",
    question: "Does decaf coffee have caffeine?",
    answer:
      "Yes, a little. The FDA says decaffeinated does not mean caffeine-free, and that an 8-fluid-ounce cup of decaf coffee typically has 2 to 15 milligrams of caffeine.",
  },
  {
    id: "faq-how-decaf",
    question: "How is decaf coffee made?",
    answer:
      "Green, unroasted coffee beans are warmed and soaked so the caffeine can be drawn out. The University of Queensland describes three main methods: chemical solvents, liquid carbon dioxide, or water with filters. The National Coffee Association says decaffeination typically removes around 97% of the caffeine.",
  },
  {
    id: "faq-taste",
    question: "Does date seed coffee taste like decaf?",
    answer:
      "Not exactly. Decaf tastes like coffee. Date seed coffee is coffee-inspired: roasted, smooth and earthy, with a dark cup and a toasty aroma.",
  },
  {
    id: "faq-acid",
    question: "Is date seed coffee acidic?",
    answer:
      "BAL's date seed coffee is acid-free. The only ingredient is roasted date seeds. The acidity of decaf varies by bean and roast.",
  },
  {
    id: "faq-brew",
    question: "Can I brew date seed coffee like decaf?",
    answer:
      "Yes, as long as the grind matches the method. Use GrounDate in a drip machine, French press, pour-over or as cold brew, DateSpresso in an espresso machine, and Eastern Brew in a cezve or dallah.",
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
  "Facts about decaf on this page come from the sources below. BAL product claims (100% date seeds, naturally caffeine-free, acid-free, small-batch roasted, no additives or preservatives) are about BAL Coffee, not about other products.";

export const sources: { href: string; label: string; rest: string }[] = [
  {
    href: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much",
    label:
      "U.S. Food and Drug Administration, “Spilling the Beans: How Much Caffeine is Too Much?”",
    rest: " Decaffeinated does not mean caffeine-free. Decaf coffee typically has 2 to 15 milligrams of caffeine in an 8-fluid-ounce cup.",
  },
  {
    href: "https://www.aboutcoffee.org/beans/decaf-coffee/",
    label: "National Coffee Association, “Decaf coffee.”",
    rest: " Decaffeination typically removes around 97% of the caffeine. Green beans are warmed and soaked to remove caffeine, then dried and roasted.",
  },
  {
    href: "https://public-health.uq.edu.au/article/2023/11/how-decaf-coffee-made-and-it-really-caffeine-free",
    label:
      "University of Queensland School of Public Health, “How is decaf coffee made? And is it really caffeine-free?”",
    rest: " Three main methods remove caffeine from green coffee beans: chemical solvents, liquid carbon dioxide, or water with filters.",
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
