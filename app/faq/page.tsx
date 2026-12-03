import { ReactNode } from "react";
import { JsonLd } from "components/bal/json-ld";
import { LinkedCopy } from "components/bal/linked-copy";
import { PageShell } from "components/bal/page-shell";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  pageSeo,
} from "lib/seo";
import { baseUrl } from "lib/utils";

const learnMore = (
  <>
    {" "}
    Learn more about{" "}
    <a href="/date-seed-coffee" style={{ color: "var(--terra-deep)" }}>
      date seed coffee
    </a>
    .
  </>
);

const questions: { id: string; question: string; answer: ReactNode }[] = [
  {
    id: "what",
    question: "What is BAL Coffee?",
    answer: (
      <>
        BAL is roasted date seed coffee. The bags are made from date seeds, not
        coffee beans, and they are roasted in small batches.
        {learnMore}
      </>
    ),
  },
  {
    id: "caffeine",
    question: "Does date seed coffee have caffeine?",
    answer: (
      <>
        The coffees are made from date seeds and are naturally caffeine-free.
        They are not decaffeinated coffee beans. See{" "}
        <a
          href="/date-seed-coffee-vs-coffee"
          style={{ color: "var(--terra-deep)" }}
        >
          date seed coffee vs regular coffee
        </a>
        .
      </>
    ),
  },
  {
    id: "decaf",
    question: "Is date seed coffee the same as decaf?",
    answer:
      "No. Decaf starts with coffee beans and has most of the caffeine removed. BAL never uses coffee beans. DateSpresso, GrounDate, and Eastern Brew are roasted date seeds.",
  },
  {
    id: "taste",
    question: "What does date seed coffee taste like?",
    answer: (
      <>
        Each bag tastes a little different. DateSpresso is rich and bold.
        GrounDate is smooth and mellow. Eastern Brew is a warm, fine grind for a
        Turkish-style cup. The flavor notes on each product page describe that
        bag:{" "}
        <a href="/products/datespresso" style={{ color: "var(--terra-deep)" }}>
          DateSpresso
        </a>
        ,{" "}
        <a href="/products/groundate" style={{ color: "var(--terra-deep)" }}>
          GrounDate
        </a>
        , and{" "}
        <a href="/products/eastern-brew" style={{ color: "var(--terra-deep)" }}>
          Eastern Brew
        </a>
        .{learnMore} For a milk drink, see how to make a{" "}
        <a href="/caffeine-free-latte" style={{ color: "var(--terra-deep)" }}>
          caffeine-free latte
        </a>
        .
      </>
    ),
  },
  {
    id: "brew",
    question: "How do I brew it?",
    answer: (
      <>
        Use the method the bag was ground for.{" "}
        <a href="/products/datespresso" style={{ color: "var(--terra-deep)" }}>
          DateSpresso
        </a>{" "}
        is for espresso machines, lattes, and iced drinks.{" "}
        <a href="/products/groundate" style={{ color: "var(--terra-deep)" }}>
          GrounDate
        </a>{" "}
        is for drip, French press, pour-over, and cold brew.{" "}
        <a href="/products/eastern-brew" style={{ color: "var(--terra-deep)" }}>
          Eastern Brew
        </a>{" "}
        is for a Turkish-style cup in a cezve or dallah. Each product page has
        the steps. The{" "}
        <a
          href="/how-to-make-date-seed-coffee"
          style={{ color: "var(--terra-deep)" }}
        >
          brewing guide
        </a>{" "}
        walks through each method.
      </>
    ),
  },
  {
    id: "subscription",
    question: "Do you offer a subscription?",
    answer:
      "Not right now. You can order a bag whenever you like. We don't offer a subscribe-and-save discount until a subscription actually exists at checkout.",
  },
  {
    id: "shipping",
    question: "How much is shipping?",
    answer: (
      <>
        US shipping is $9.99 for one 12 oz bag, and $12.99 for 2 or more, by
        USPS Ground Advantage, shown before you pay. Those rates are US-only.
        International shipping is charged at the carrier&apos;s actual cost,
        calculated at checkout. Priority Mail is available at checkout as a paid
        faster US option. Bags ship in 1–2 business days; most orders arrive in
        2–5 business days. See{" "}
        <a href="/shipping" style={{ color: "var(--terra-deep)" }}>
          shipping and delivery
        </a>{" "}
        for how an order is tracked.
      </>
    ),
  },
  {
    id: "sample",
    question: "Can I try a sample before buying a bag?",
    answer:
      "Yes. Each sample is 20g, enough for one cup, and is $0. DateSpresso, GrounDate, and Eastern Brew are the same 100% date seeds; the only difference is the grind size. DateSpresso is ground for espresso machines, GrounDate is ground for traditional coffee machines and pour-over, and Eastern Brew is ground fine for a Turkish-style cup in a cezve or dallah. Pick one or try all three; samples are limited to one of each blend per customer. You pay the shipping: samples ship by USPS Ground Advantage at the rate shown at checkout, separately from any bags.",
  },
  {
    id: "where",
    question: "Where does BAL ship?",
    answer:
      "BAL is an online-only company based in Houston, Texas. We ship to addresses across the United States and internationally. US shipping is $9.99 for one bag, $12.99 for 2 or more. International shipping is charged at the carrier's actual cost, calculated at checkout. Checkout shows the methods and cost for your address.",
  },
  {
    id: "track",
    question: "How do I track an order?",
    answer:
      "When an order ships, the tracking details are in the shipping email. If that email doesn't arrive, write to info@balcoffee.com and include your order number.",
  },
  {
    id: "checkout",
    question: "Where does checkout happen?",
    answer:
      "Payment and shipping are handled by Shopify at checkout.balcoffee.com. BAL does not take card numbers on this website.",
  },
];

const faqSchemaQuestions = questions.flatMap((item) =>
  typeof item.answer === "string"
    ? [{ question: item.question, answer: item.answer }]
    : [],
);

export const metadata = pageMetadata({
  title: pageSeo.faq.title,
  description: pageSeo.faq.description,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqSchemaQuestions)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "FAQ", url: `${baseUrl}/faq` },
        ])}
      />
      <PageShell
        eyebrow="Help"
        title={pageSeo.faq.h1}
        intro="Short answers from what we actually sell today. If yours isn't here, email us."
      >
        <div style={{ display: "grid", gap: 28 }}>
          {questions.map((item) => (
            <section key={item.id} id={item.id}>
              <h2
                className="serif"
                style={{ fontSize: 22, color: "var(--ink)", fontWeight: 500 }}
              >
                {item.question}
              </h2>
              <p style={{ marginTop: 8 }}>
                {typeof item.answer === "string" ? (
                  <LinkedCopy text={item.answer} />
                ) : (
                  item.answer
                )}
              </p>
            </section>
          ))}
        </div>
        <p style={{ marginTop: 28 }}>
          All sales are final. If an item arrives damaged or isn&apos;t what you
          ordered, see{" "}
          <a href="/returns" style={{ color: "var(--terra-deep)" }}>
            returns
          </a>
          . Still stuck? Email{" "}
          <a
            href="mailto:info@balcoffee.com"
            style={{ color: "var(--terra-deep)" }}
          >
            info@balcoffee.com
          </a>
          .
        </p>
      </PageShell>
    </>
  );
}
