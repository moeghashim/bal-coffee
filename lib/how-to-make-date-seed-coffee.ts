/**
 * Visible copy for /how-to-make-date-seed-coffee. The page, HowTo JSON-LD,
 * and FAQPage JSON-LD all read this module.
 *
 * Home-roast steps are a generic summary of published recipes, with those
 * sources linked on the page. Do not publish BAL's own roast settings.
 *
 * Official brew copy from Moe (21 Nov 2026). Unconfirmed amounts stay out:
 * - GrounDate hot brew has no dose. Use it like regular ground coffee in a
 *   traditional coffee machine or pour-over. No unsourced water temperature
 *   or French press steep time.
 * - GrounDate cold brew: 1:4 (treated as 1 part grounds to 4 parts water by
 *   volume) and steep 12-24 hours.
 * - DateSpresso has no gram dose. A dual-wall filter or a stronger setting
 *   than for fresh ground espresso is recommended. It pairs well with oat milk.
 * - Eastern Brew: one small 2 oz cup of water and one heaping teaspoon per
 *   serving, boiled 1-2 minutes, in a cezve, dallah, or any small pot.
 * - No latte milk ratio.
 */

import type { MethodSection, RichText } from "./rich-text";

export const path = "/how-to-make-date-seed-coffee";

export const crumbs = [
  { name: "Home", path: "/" },
  { name: "Date seed coffee", path: "/date-seed-coffee" },
  { name: "How to make", path },
] as const;

export const intro = [
  "Brew ",
  { href: "/date-seed-coffee", label: "date seed coffee" },
  " with step-by-step ratios for drip, French press, espresso, and a Turkish cezve. It is naturally caffeine-free. You can roast and grind date pits yourself, or brew a bag of roasted, ground date seeds the same way you brew coffee, using the grind made for your method. Use an espresso grind (DateSpresso) in an espresso machine, a drip grind (GrounDate) in a traditional coffee machine, pour-over or as cold brew, and a fine grind (Eastern Brew) in a cezve or dallah. It brews a little lighter in color than coffee, so judge it by taste.",
] as const;

export const heroActions = [
  {
    href: "/date-seed-coffee",
    label: "Buy date seed coffee",
    variant: "solid",
  },
  {
    href: "#roast-date-seeds-at-home",
    label: "Roast pits at home",
    variant: "outline",
  },
] as const;

export const grindIntro =
  "Grind matters more than anything else. Espresso machines need a grind that holds up under pressure, drip and French press need a medium grind, and a cezve or dallah needs a very fine one. BAL roasts 100% date seeds in small batches and mills each bag for one method, so you don't have to grind anything.";

export const brewerHeaders = ["Your brewer", "Bag", "Start with"] as const;

export const brewerRows = [
  {
    brewer: "Espresso machine",
    href: "/products/datespresso",
    bag: "DateSpresso for date espresso",
    start:
      "Any espresso machine; a dual-wall filter or a stronger setting than for fresh ground espresso",
  },
  {
    brewer: "Traditional coffee machine, French press, pour-over, or cold brew",
    href: "/products/groundate",
    bag: "GrounDate for drip and French press",
    start:
      "Use like regular ground coffee in a machine or pour-over. For cold brew, 1:4 grounds to water, steep 12-24 hours",
  },
  {
    brewer: "Cezve, dallah, or any small pot",
    href: "/products/eastern-brew",
    bag: "Eastern Brew for Turkish-style coffee",
    start:
      "One small 2 oz cup of water and one heaping teaspoon per serving; boil 1-2 minutes",
  },
] as const;

export const methodSections: readonly MethodSection[] = [
  {
    id: "espresso",
    title: "How to make date seed coffee in an espresso machine (DateSpresso)",
    steps: [
      {
        lead: "Use",
        rest: "Your DateSpresso can be used in any espresso machine.",
      },
      {
        lead: "Filter or setting",
        rest: "We recommend using a dual-wall (pressurized) filter basket or a stronger setting than you would for fresh ground espresso.",
      },
      {
        lead: "Enjoy",
        rest: "DateSpresso pairs well with oat milk. Enjoy!",
      },
    ],
    note: [
      "Drink it straight, or turn it into a latte or iced drink. See ",
      {
        href: "/caffeine-free-latte",
        label: "how to make a caffeine-free latte",
      },
      ".",
    ],
    cta: {
      href: "/products/datespresso",
      label: "Shop DateSpresso for date espresso",
    },
  },
  {
    id: "drip",
    title: "How to make date seed coffee in a drip machine (GrounDate)",
    steps: [
      {
        text: "Use your BAL Coffee grounds in any traditional coffee machine, the same way you'd use regular ground coffee. Enjoy!",
      },
    ],
    note: [
      "The bag for drip, French press, and pour-over is ",
      {
        href: "/products/groundate",
        label: "GrounDate for drip and French press",
      },
      ".",
    ],
  },
  {
    id: "french-press",
    title: "How to make date seed coffee in a French press (GrounDate)",
    steps: [
      {
        text: "Use GrounDate in a French press the same way you'd use regular ground coffee. Press and pour. Enjoy!",
      },
    ],
  },
  {
    id: "pour-over",
    title: "Pour-over or reusable filter (GrounDate)",
    steps: [
      {
        text: "Use your BAL Coffee grounds in a pour-over, the same way you'd use regular ground coffee. Enjoy!",
      },
    ],
  },
  {
    id: "cold-brew",
    title: "How to make GrounDate cold brew",
    steps: [
      {
        lead: "Ratio",
        rest: "Use a 1:4 ratio (1 part GrounDate grounds to 4 parts water).",
      },
      {
        lead: "Steep",
        rest: "Steep 12-24 hours, then strain and enjoy.",
      },
    ],
    cta: {
      href: "/products/groundate",
      label: "Shop GrounDate for drip and cold brew",
    },
  },
  {
    id: "cezve",
    title:
      "How to make Turkish-style date seed coffee in a cezve (Eastern Brew)",
    steps: [
      {
        lead: "Heat",
        rest: "Heat one small 2 oz cup of water per serving in a cezve or dallah (or any small pot).",
      },
      {
        lead: "Add",
        rest: "Just before it comes to a boil, add one heaping teaspoon of BAL Coffee Eastern Brew per serving and stir.",
      },
      {
        lead: "Boil and serve",
        rest: "Allow to boil for 1-2 minutes, then serve immediately. Enjoy!",
      },
    ],
    note: [
      "The bag is ground fine for exactly this cup. Cardamom, cinnamon or your favorite sweetener all go well with it.",
    ],
    cta: {
      href: "/products/eastern-brew",
      label: "Shop Eastern Brew for Turkish-style coffee",
      secondary: true,
    },
  },
];

export const withMilk: RichText[] = [
  [
    "Date seed coffee goes well with oat milk or whole milk. Brew a cup by any method above and add warm milk, or use DateSpresso shots for a proper latte. Our ",
    { href: "/caffeine-free-latte", label: "caffeine-free latte guide" },
    " covers hot and iced lattes step by step.",
  ],
];

export const strengthTips = [
  {
    lead: "Go by taste, not color",
    rest: "Date seed coffee often brews lighter than coffee, so a lighter cup isn't necessarily a weak one.",
  },
  {
    lead: "For more strength, add more grounds",
    rest: "rather than brewing longer. For GrounDate cold brew, stay within 12-24 hours.",
  },
  {
    lead: "To sweeten it,",
    rest: "add a little date syrup, honey or vanilla. It's made from the seed, not the fruit, so it isn't sweet on its own.",
  },
] as const;

export const storage: RichText[] = [
  [
    "Store it in a cool, dry place and seal the bag tightly after each use. Each BAL bag holds 12 oz and is resealable.",
  ],
];

export const roastId = "roast-date-seeds-at-home";

export const roastTitle = "Can you roast date seeds for coffee at home?";

export const roastIntro: RichText[] = [
  [
    "Yes. You can clean, dry, roast and grind date pits in a home oven, then brew them like coffee. The steps below are a generic summary of published home recipes, not BAL's own roast profile. BAL does not publish its roast settings. If you'd rather skip the roasting and grinding, you can ",
    { href: "/date-seed-coffee", label: "buy date seed coffee" },
    " already roasted and ground for your brew method.",
  ],
];

export const roastSteps = [
  {
    lead: "Clean and dry.",
    rest: " After you eat the dates, scrub the pits to remove any fruit, then dry them completely. Published recipes suggest rinsing, patting dry, and saving pits in the freezer until you have enough.",
  },
  {
    lead: "Roast.",
    rest: " Spread the dry pits in a single layer on a baking sheet (parchment helps). Oven-roast at about 350–400°F (175–205°C) for roughly 25–45 minutes, stirring a few times, until the pits are dark and smell nutty, not blackened. Cool them before grinding.",
  },
  {
    lead: "Grind.",
    rest: " Date seeds are very hard. Use a heavy-duty coffee or spice grinder, or a mortar and pestle. Grind to match your brewer: coarser for a French press, medium for drip, finer for espresso or a cezve.",
  },
  {
    lead: "Brew.",
    rest: " Published recipes vary. Closed Loop Cooking uses 2–3 tablespoons of grounds with 2 cups of water in a French press. Other recipes use about 8–10 pits per cup, or about 25–30 smaller pits for 2 cups. Adjust to taste. Date seed coffee often brews a little lighter in color than coffee, so judge it by taste.",
  },
] as const;

export const roastSourcesLead =
  "This is a generic summary of home recipes, not BAL's roast method. Sources:";

export const roastSources = [
  {
    href: "https://closedloopcooking.com/caffeine-free-date-seed-coffee/",
    label: "Closed Loop Cooking",
  },
  {
    href: "https://plantyou.com/date-seed-coffee/",
    label: "PlantYou",
  },
  {
    href: "https://www.tastingtable.com/1588489/roast-date-seeds-coffee/",
    label: "Tasting Table",
  },
  {
    href: "https://www.greenprophet.com/2025/08/brew-a-cup-of-delicious-date-seed-coffee/",
    label: "Green Prophet",
  },
] as const;

export const roastCompareTitle = "Roasting at home vs a bag";

export const roastCompareHeaders = [
  "",
  "Roast date pits at home",
  "Buy a BAL bag",
] as const;

export const roastCompareRows = [
  {
    label: "Time",
    home: "Collect, clean, dry, then roast 25–45 minutes and grind",
    bag: "Open the bag and brew",
  },
  {
    label: "Equipment",
    home: "Oven, baking sheet, and a heavy-duty grinder",
    bag: "The brewer you already use",
  },
  {
    label: "Grind consistency",
    home: "You grind each batch; evenness takes practice",
    bag: "Milled for one brew method",
  },
  {
    label: "Brew method",
    home: "One homemade grind has to cover the brewer you use that day",
    bag: "One bag per method: espresso, drip and French press, or a cezve",
  },
] as const;

export const roastClose: RichText[] = [
  [
    "The three bags are ",
    { href: "/products/datespresso", label: "DateSpresso for date espresso" },
    ", ",
    {
      href: "/products/groundate",
      label: "GrounDate for drip and French press",
    },
    ", and ",
    {
      href: "/products/eastern-brew",
      label: "Eastern Brew for Turkish-style coffee",
    },
    ". Prefer to try a little first? A free 20g sample is on the homepage; you pay shipping only. For price and US shipping, see ",
    {
      href: "/date-seed-coffee#where-to-buy",
      label: "where to buy date seed coffee in the US",
    },
    ".",
  ],
];

export const fromScratch: RichText[] = [
  [
    "Yes. The steps, with the published recipes linked as sources, are in ",
    {
      href: `${path}#${roastId}`,
      label: "Can you roast date seeds for coffee at home?",
    },
    " above. If you'd rather skip that work, BAL's bags come roasted in small batches and already ground for your brew method.",
  ],
];

export const fromScratchCta = {
  href: "/date-seed-coffee",
  label: "Buy date seed coffee",
} as const;

export const closing: RichText[] = [
  [
    "New to date seed coffee? Start with ",
    { href: "/date-seed-coffee", label: "what it is and how it tastes" },
    ", or see how it ",
    {
      href: "/date-seed-coffee-vs-coffee",
      label: "compares with regular coffee",
    },
    ".",
  ],
  [
    "Looking for a ",
    { href: "/coffee-alternatives", label: "caffeine-free coffee alternative" },
    " for every day? That's what BAL makes.",
  ],
  [
    "Planning suhoor or iftar? See ",
    {
      href: "/caffeine-free-coffee-for-ramadan",
      label: "caffeine-free coffee for Ramadan",
    },
    ".",
  ],
];

export const faqs = [
  {
    id: "faq-how-much",
    question: "How much date seed coffee do I use per cup?",
    answer:
      "For DateSpresso, use it in any espresso machine; a dual-wall filter or a stronger setting than you would for fresh ground espresso is recommended. For GrounDate in a coffee machine or pour-over, use it like regular ground coffee. For GrounDate cold brew, use a 1:4 ratio (1 part grounds to 4 parts water) and steep 12-24 hours. For Eastern Brew, heat one small 2 oz cup of water per serving and add one heaping teaspoon, then boil 1-2 minutes.",
  },
  {
    id: "faq-espresso",
    question: "Can you put date seed coffee in an espresso machine?",
    answer:
      "Yes. Your DateSpresso can be used in any espresso machine. We recommend a dual-wall filter or a stronger setting than you would for fresh ground espresso.",
  },
  {
    id: "faq-french-press",
    question: "Can you make date seed coffee in a French press?",
    answer:
      "Yes. Use GrounDate in a French press the same way you'd use regular ground coffee.",
  },
  {
    id: "faq-cold-brew",
    question: "Can you make date seed coffee as cold brew?",
    answer:
      "Yes. With GrounDate, use a 1:4 ratio (1 part grounds to 4 parts water) and steep 12-24 hours.",
  },
  {
    id: "faq-lighter",
    question: "Why does my date seed coffee look lighter than coffee?",
    answer:
      "It often brews a little lighter in color. Judge it by taste, and add more grounds if you want it stronger.",
  },
  {
    id: "faq-homemade",
    question: "Is homemade date seed coffee the same as a bag from BAL?",
    answer:
      "Both are roasted, ground date seeds. Making it at home means cleaning, drying, roasting and grinding the seeds yourself. BAL's bags are roasted in small batches and ground for a specific brew method.",
  },
  {
    id: "faq-roast",
    question: "How do you roast date seeds for coffee?",
    answer:
      "Published home recipes typically say to clean and dry the pits, then oven-roast them at about 350–400°F for roughly 25–45 minutes until dark, cool, and grind in a heavy-duty grinder. The exact time depends on your oven and the size of the pits. These are generic home-kitchen steps from published recipes, not BAL's roast settings. If you'd rather not roast at home, BAL bags come already roasted and ground.",
  },
  {
    id: "faq-how-many-pits",
    question: "How many date pits make a cup?",
    answer:
      "It depends on the size of the pits. Published recipes often use about 8–10 pits per cup, or about 25–30 smaller pits to make 2 cups. Adjust to taste.",
  },
] as const;

export const closeTitle = "Buy date seed coffee";
export const closeLabel = "Buy date seed coffee";
export const closeHref = "/date-seed-coffee";
export const closeBody: RichText = [
  {
    href: "/shipping",
    label: "See US shipping rates for 12 oz bags",
  },
  ".",
];
