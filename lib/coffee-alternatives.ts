/**
 * Visible copy for /coffee-alternatives. The page, Article JSON-LD, and
 * FAQPage JSON-LD all read this module.
 *
 * Allowed BAL claims only: 100% date seeds, acid-free, naturally caffeine-free,
 * small-batch roasted, no additives or preservatives. No disallowed health, disease, energy, or free-shipping wording. Public email is info@balcoffee.com.
 * Facts about other drinks are kept general or tied to a cited source.
 */

import type { RichText } from "./rich-text";

export const path = "/coffee-alternatives";

export const crumbs = [
  { name: "Home", path: "/" },
  { name: "Date seed coffee", path: "/date-seed-coffee" },
  { name: "Coffee alternatives", path },
] as const;

export const SHIPPING_TIMING =
  "Ships in 1–2 business days; most orders arrive in 2–5 business days.";

export const SHIPPING_RATES =
  "US shipping is $9.99 for one bag, $12.99 for 2 or more bags. Those rates are US-only.";

export const SHIPPING_INTERNATIONAL =
  "International shipping is charged at the carrier's actual cost, calculated at checkout.";

export const PUBLIC_EMAIL = "info@balcoffee.com";

export const intro: RichText = [
  "BAL date seed coffee is a caffeine-free coffee alternative made from 100% roasted date seeds. It is naturally caffeine-free and acid-free, and you brew it like regular coffee. A 12 oz bag is $26.99 and ships from Houston. Read about ",
  { href: "/date-seed-coffee", label: "date seed coffee" },
  ", or ",
  { href: "/products", label: "shop the 12 oz bags" },
  ".",
];

const comparisonIntro =
  "People search for a coffee alternative for different reasons. Some want a cup that still brews like coffee, without caffeine. Some want a lower-acid cup. Some want a shot that works in an espresso machine, or a Turkish-style brew in a cezve. This page compares the caffeine-free options that are actually used as coffee stand-ins — date seed coffee, chicory, dandelion, mushroom blends, roasted grains, carob and rooibos — and includes decaf as a reference, because decaf is still coffee. Date seed coffee is the one BAL makes: 100% roasted date seeds, naturally caffeine-free and acid-free, ground for espresso, for drip and French press, or for a Turkish-style cup.";

export const heroActions = [
  {
    href: "#compare",
    label: "See the comparison",
    variant: "solid",
  },
  {
    href: "/products",
    label: "Shop date seed coffee",
    variant: "outline",
  },
] as const;

export const heroPhoto = {
  src: "/coffee-alternatives/hero-cup.jpg",
  alt: "A prepared cup of DateSpresso date seed coffee beside the bag, a pitcher of milk, and dates",
  width: 2000,
  height: 1333,
} as const;

export const brewPhoto = {
  src: "/coffee-alternatives/pour-over.jpg",
  alt: "GrounDate date seed coffee brewing in a pour-over dripper, with a dark cup collecting in the carafe",
  width: 2400,
  height: 1600,
} as const;

export const whatPeopleMeanTitle = "What people mean by coffee alternative";

export const whatPeopleMean: RichText[] = [
  [comparisonIntro],
  [
    "The phrase covers more than one job. A tea, a turmeric latte or a cacao drink can replace the morning ritual, but they don't taste or brew like coffee. This guide focuses on drinks that are used as a coffee stand-in: roasted and brewed, or meant to stand in for a coffee-style cup, and usually sold as caffeine-free. Decaf sits to the side, because it starts with coffee beans.",
  ],
  [
    "If you already know you want date seed coffee, start with ",
    { href: "/date-seed-coffee", label: "what date seed coffee is" },
    " or ",
    {
      href: "/date-seed-coffee-vs-coffee",
      label: "how it compares with regular coffee",
    },
    ". The sections below place it next to the other common options.",
  ],
];

export const compareTitle = "Caffeine-free coffee alternatives at a glance";

export const compareIntro =
  "Caffeine figures for coffee and decaf come from the U.S. Food and Drug Administration. Brew and caffeine notes for chicory, mushroom blends and rooibos come from the Cleveland Clinic and Healthline, cited at the bottom of this page. BAL's date seed coffee is naturally caffeine-free and acid-free; we don't apply those labels to other products unless a source is cited.";

export const compareHeaders = [
  "Alternative",
  "Caffeine",
  "Taste",
  "Brew methods",
  "Acidity",
] as const;

export const compareRows = [
  [
    "Date seed coffee (BAL)",
    "None. Naturally caffeine-free",
    "Roasted, smooth and earthy; coffee-inspired, not a copy",
    "Espresso machine, drip, French press, pour-over, cold brew or cezve, depending on the grind",
    "BAL's date seed coffee is acid-free",
  ],
  [
    "Chicory root",
    "None. Naturally caffeine-free",
    "Dark, slightly bitter, often described as coffee-like",
    "Typically brewed like coffee, including drip, French press or an espresso machine",
    "Varies by product; not cited here",
  ],
  [
    "Dandelion root",
    "None. Naturally caffeine-free",
    "Earthy and a little herbal, often a milder bitterness than chicory",
    "Often steeped or brewed like coffee, and frequently blended with chicory",
    "Varies by product; not cited here",
  ],
  [
    "Mushroom blends",
    "Often yes, if the blend includes coffee. Coffee-free versions exist",
    "Coffee-like when the blend still contains coffee; otherwise roasty or earthy",
    "Follow the label: coffee-based blends use ordinary coffee methods",
    "Varies by product; not cited here",
  ],
  [
    "Roasted grains (barley, rye)",
    "None. Naturally caffeine-free",
    "Toasty and mild, sometimes compared to a lighter cup of coffee",
    "Often drip, stovetop or steeped, including Italian-style barley coffee",
    "Varies by product; not cited here",
  ],
  [
    "Carob",
    "None. Naturally caffeine-free",
    "Mildly sweet, with a cocoa-like note; often used in blends",
    "Usually steeped or blended with other roasted roots and grains",
    "Varies by product; not cited here",
  ],
  [
    "Rooibos",
    "None. Naturally caffeine-free",
    "Typically a tea-like cup; some products are made to taste closer to espresso",
    "Usually steeped; some rooibos is sold ground for espresso machines",
    "Varies by product; not cited here",
  ],
  [
    "Decaf coffee (for reference)",
    "Typically 2–15 mg per 8 fl oz, according to the FDA. Not caffeine-free",
    "Tastes like coffee, because it is coffee with most of the caffeine removed",
    "Every coffee method",
    "Varies by bean and roast, as with regular coffee",
  ],
] as const;

export const whereItFitsTitle = "Where date seed coffee fits";

export const whereItFits: RichText[] = [
  [
    "Date seed coffee is a good fit when you want a coffee-style cup with no caffeine, a single ingredient, and the option to use the gear you already own. BAL roasts 100% date seeds in small batches, with no additives or preservatives, and grinds them three ways.",
  ],
  [
    {
      href: "/products/datespresso",
      label: "DateSpresso",
    },
    " is ground for espresso machines, for shots and ",
    { href: "/caffeine-free-latte", label: "caffeine-free lattes" },
    ". ",
    { href: "/products/groundate", label: "GrounDate" },
    " is the everyday bag for drip, French press, pour-over and cold brew. ",
    { href: "/products/eastern-brew", label: "Eastern Brew" },
    " is a fine grind for a cezve or dallah, if you want a Turkish-style coffee alternative without caffeine. Brewing steps are in ",
    {
      href: "/how-to-make-date-seed-coffee",
      label: "how to make date seed coffee",
    },
    ".",
  ],
  [
    "It tastes roasted, smooth and earthy. It is coffee-inspired rather than a copy of coffee: you still get a dark cup and a toasty aroma, but it drinks smoother than most coffee. It isn't sweet, because it's made from the seed, not the fruit.",
  ],
];

export const optionsTitle = "The main caffeine-free options, in brief";

export const optionsIntro =
  "Each of these can be a fair choice. The right one depends on the taste you want and how you like to brew.";

export type AlternativeSection = {
  id: string;
  title: string;
  body: RichText[];
};

export const options: readonly AlternativeSection[] = [
  {
    id: "date-seed-coffee",
    title: "Date seed coffee",
    body: [
      [
        "Date seed coffee is made by roasting and grinding the seed inside a date, also called the date pit. There are no coffee beans in it, so it is naturally caffeine-free. BAL's bags are 100% date seeds, acid-free, and roasted in small batches. ",
        {
          href: "/date-seed-coffee",
          label: "Read more about date seed coffee",
        },
        ".",
      ],
    ],
  },
  {
    id: "chicory",
    title: "Chicory",
    body: [
      [
        "Roasted chicory root is one of the oldest coffee substitutes still in wide use. The Cleveland Clinic describes it as a caffeine-free drink that is brewed like coffee and has a similar bitter taste. Healthline notes that ground chicory can be brewed in a filter coffee maker, a French press or an espresso machine. It is often sold on its own or mixed into herbal blends. ",
        {
          href: "/date-seed-coffee-vs-chicory",
          label: "Compare date seed coffee vs chicory coffee",
        },
        ".",
      ],
    ],
  },
  {
    id: "dandelion",
    title: "Dandelion root",
    body: [
      [
        "Roasted dandelion root is commonly sold as a caffeine-free coffee-style drink. It tends to taste earthier and a little more herbal than chicory, and the two roots are often blended together. Some products are instant; others brew like coffee grounds.",
      ],
    ],
  },
  {
    id: "mushroom",
    title: "Mushroom blends",
    body: [
      [
        "Many drinks sold as mushroom coffee are regular coffee mixed with mushroom powder, so they still contain caffeine. The Cleveland Clinic describes mushroom coffee that way. Coffee-free mushroom drinks also exist, sometimes built on chicory, dandelion or roasted grains. If you need a cup with no caffeine, check the label before you buy.",
      ],
    ],
  },
  {
    id: "grains",
    title: "Roasted grains, including barley",
    body: [
      [
        "Roasted barley, rye and similar grains have a long history as coffee substitutes, including Italian caffè d'orzo. They are naturally caffeine-free and usually taste toasty and mild. Barley and rye contain gluten, which matters if you are avoiding gluten. Some grain drinks are brewed like coffee; others are steeped more like a tea.",
      ],
    ],
  },
  {
    id: "carob",
    title: "Carob",
    body: [
      [
        "Roasted carob is naturally caffeine-free and often used in herbal coffee blends for a mildly sweet, cocoa-like note. On its own it is less of a straight coffee stand-in than chicory or date seed coffee, and more often part of a blend.",
      ],
    ],
  },
  {
    id: "rooibos",
    title: "Rooibos",
    body: [
      [
        "Rooibos, sometimes called red tea, is a naturally caffeine-free drink from South Africa. Healthline lists it among coffee alternatives. Most rooibos is steeped like tea. A smaller set of products is ground so it can be pulled as a caffeine-free espresso-style shot. The taste is usually tea-like unless the product is made specifically to mimic espresso.",
      ],
    ],
  },
  {
    id: "decaf",
    title: "Decaf coffee, for reference",
    body: [
      [
        'Decaf is still coffee. The FDA is clear that "decaffeinated" does not mean caffeine-free, and that an 8-fluid-ounce cup of decaf coffee typically has 2 to 15 milligrams of caffeine. If you want the taste of coffee and only a little caffeine, decaf may be enough. If you want a cup with no caffeine and no coffee beans, date seed coffee and the other caffeine-free options above are built for that. ',
        {
          href: "/date-seed-coffee-vs-coffee",
          label: "See date seed coffee vs coffee and decaf",
        },
        ", or the side-by-side ",
        {
          href: "/date-seed-coffee-vs-decaf",
          label: "date seed coffee vs decaf comparison",
        },
        ".",
      ],
    ],
  },
];

export const brewMethodsTitle = "If you brew espresso, drip, or Turkish-style";

export const brewMethods: RichText[] = [
  [
    "This is where date seed coffee is unusually practical, because BAL already grinds it for those methods.",
  ],
];

export const brewMethodPoints: { lead: string; rest: RichText }[] = [
  {
    lead: "Espresso machine.",
    rest: [
      " ",
      { href: "/products/datespresso", label: "DateSpresso" },
      " is ground for espresso machines and works for shots and lattes. Chicory can also be used in an espresso machine, according to Healthline. Some rooibos is sold specifically for espresso-style shots. Many herbal blends are made for drip or instant use, so check the grind and the directions.",
    ],
  },
  {
    lead: "Drip, French press, pour-over or cold brew.",
    rest: [
      " ",
      { href: "/products/groundate", label: "GrounDate" },
      " is the BAL bag for everyday brewing. Chicory, dandelion, grain coffees and many herbal blends also work in these methods.",
    ],
  },
  {
    lead: "Cezve or dallah.",
    rest: [
      " ",
      { href: "/products/eastern-brew", label: "Eastern Brew" },
      " is a fine grind for a Turkish-style cup. Traditional caffeine-free cezve drinks also include menengiç (terebinth) coffee. Most herbal coffee blends are not ground this fine, so they may not behave the same way in a cezve.",
    ],
  },
];

export const pickTitle = "Pick the BAL bag that matches how you brew";

export const pickIntro =
  "Every bag is 12 oz of 100% roasted date seeds, $26.99, naturally caffeine-free and acid-free, roasted in small batches with no additives or preservatives.";

export const bags: {
  href: string;
  name: string;
  text: string;
  cta: string;
}[] = [
  {
    href: "/products/datespresso",
    name: "DateSpresso",
    text: "for espresso machines, lattes and iced drinks.",
    cta: "Shop DateSpresso, $26.99",
  },
  {
    href: "/products/groundate",
    name: "GrounDate",
    text: "for drip, French press, pour-over and cold brew.",
    cta: "Shop GrounDate, $26.99",
  },
  {
    href: "/products/eastern-brew",
    name: "Eastern Brew",
    text: "a fine grind for a Turkish-style cup in a cezve or dallah.",
    cta: "Shop Eastern Brew, $26.99",
  },
];

export const moreGuidesTitle = "More from BAL";

export const moreGuides: { href: string; label: string; rest: string }[] = [
  {
    href: "/date-seed-coffee",
    label: "What is date seed coffee?",
    rest: " The explainer, including taste and how it is made.",
  },
  {
    href: "/how-to-make-date-seed-coffee",
    label: "How to make date seed coffee",
    rest: " Step-by-step brewing for each grind.",
  },
  {
    href: "/caffeine-free-latte",
    label: "Caffeine-free latte",
    rest: " Hot and iced lattes with DateSpresso.",
  },
  {
    href: "/date-seed-coffee-vs-coffee",
    label: "Date seed coffee vs coffee",
    rest: " A closer comparison with regular coffee and decaf.",
  },
  {
    href: "/date-seed-coffee-vs-decaf",
    label: "Date seed coffee vs decaf",
    rest: " A side-by-side of date seed coffee and decaf coffee.",
  },
  {
    href: "/date-seed-coffee-vs-chicory",
    label: "Date seed coffee vs chicory coffee",
    rest: " A side-by-side of two caffeine-free coffee alternatives.",
  },
  {
    href: "/caffeine-free-coffee-gift-guide",
    label: "Caffeine-free gift guide",
    rest: " How to pick a bag as a gift.",
  },
  {
    href: "/caffeine-free-coffee-for-ramadan",
    label: "Caffeine-free coffee for Ramadan",
    rest: " Date seed coffee for suhoor and iftar, and Eid gift ideas.",
  },
];

export const orderingTitle = "Ordering and shipping";

export const ordering = {
  price: {
    lead: "Price:",
    rest: " each 12 oz bag is $26.99.",
  },
  shipping: {
    lead: "US shipping:",
    rest: SHIPPING_RATES,
  },
  international: {
    lead: "International:",
    rest: SHIPPING_INTERNATIONAL,
  },
  timing: {
    lead: "Timing:",
    rest: ` orders ship from Houston, Texas. ${SHIPPING_TIMING}`,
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
  ratesLink: {
    href: "/shipping",
    label: "Full shipping policy",
  },
};

export const faqs = [
  {
    id: "faq-what-is",
    question: "What is a coffee alternative?",
    answer:
      "It's any drink people use in place of coffee. Some still have caffeine, such as tea or many mushroom coffees. The options on this page are the caffeine-free ones that are used as a coffee-style cup, plus decaf as a reference. Date seed coffee is one of those options: roasted date seeds, brewed like coffee, with no coffee beans.",
  },
  {
    id: "faq-caffeine-free",
    question: "Is date seed coffee caffeine-free?",
    answer:
      "Yes. Date seeds don't contain caffeine, so BAL's date seed coffee is naturally caffeine-free. That's different from decaf, which starts with coffee beans and still has a little caffeine.",
  },
  {
    id: "faq-decaf",
    question: "Is decaf coffee caffeine-free?",
    answer:
      "No. The FDA says decaffeinated does not mean caffeine-free, and that an 8-fluid-ounce cup of decaf coffee typically has 2 to 15 milligrams of caffeine. A 12-fluid-ounce cup of regular brewed coffee is typically 113 to 247 milligrams.",
  },
  {
    id: "faq-espresso",
    question:
      "Can I use a caffeine-free coffee alternative in an espresso machine?",
    answer:
      "Some, yes. DateSpresso is ground for espresso machines and lattes. Chicory can also be brewed in an espresso machine, and some rooibos is sold for espresso-style shots. Instant herbal blends and loose teas are not made for an espresso machine. Match the grind to the machine, and follow the product's directions.",
  },
  {
    id: "faq-acid",
    question: "Is date seed coffee a low-acid or acid-free coffee alternative?",
    answer:
      "BAL's date seed coffee is acid-free. The only ingredient is roasted date seeds. Acidity varies for chicory, dandelion, grain drinks and decaf, and we don't apply the acid-free label to those products here.",
  },
  {
    id: "faq-chicory",
    question:
      "How is date seed coffee different from chicory or herbal blends?",
    answer:
      "Date seed coffee is made from roasted date seeds. Chicory is made from roasted chicory root, and many herbal coffees are blends of chicory, dandelion, carob or roasted grains. BAL uses one ingredient, 100% date seeds, and grinds it for espresso, for drip and French press, and for a Turkish-style cezve.",
  },
  {
    id: "faq-shipping",
    question: "How much is shipping for BAL date seed coffee?",
    answer: `Orders ship from Houston. ${SHIPPING_RATES} ${SHIPPING_INTERNATIONAL} ${SHIPPING_TIMING} All sales are final.`,
  },
] as const;

export const sourcesTitle = "Sources";

export const sourcesIntro =
  "Caffeine numbers and a few brew notes on this page come from the sources below. BAL product claims (100% date seeds, naturally caffeine-free, acid-free, small-batch roasted, no additives or preservatives) are about BAL Coffee, not about other brands.";

export const sources: { href: string; label: string; rest: string }[] = [
  {
    href: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much",
    label:
      "U.S. Food and Drug Administration, “Spilling the Beans: How Much Caffeine is Too Much?”",
    rest: " Decaffeinated does not mean caffeine-free. Decaf coffee typically has 2 to 15 milligrams of caffeine in an 8-fluid-ounce cup. Regular brewed coffee is typically 113 to 247 milligrams in a 12-fluid-ounce cup.",
  },
  {
    href: "https://health.clevelandclinic.org/coffee-alternatives",
    label:
      "Cleveland Clinic, “Coffee Alternatives and Why You Should Try Them.”",
    rest: " Chicory is a caffeine-free coffee substitute that is brewed like coffee. Mushroom coffee is typically regular coffee blended with mushroom powder.",
  },
  {
    href: "https://www.healthline.com/nutrition/coffee-alternatives",
    label:
      "Healthline, “9 Alternatives to Coffee (And Why You Should Try Them).”",
    rest: " Chicory can be brewed in a filter coffee maker, French press or espresso machine. Rooibos is a caffeine-free beverage.",
  },
];

export const closeTitle = "Shop date seed coffee";
export const closeLabel = "Shop all three bags";
export const closeHref = "/products";
export const closeBody: RichText = [
  "Each 12 oz bag is $26.99 and ships from Houston. ",
  SHIPPING_RATES,
  " ",
  SHIPPING_INTERNATIONAL,
  " ",
  SHIPPING_TIMING,
];
