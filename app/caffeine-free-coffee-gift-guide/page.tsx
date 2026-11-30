import Image from "next/image";
import {
  ContentClose,
  ContentFaq,
  ContentHero,
  CtaLink,
  Paragraphs,
  Prose,
  Rich,
} from "components/bal/content-page";
import { Footer } from "components/bal/footer";
import { Grain } from "components/bal/grain";
import { JsonLd } from "components/bal/json-ld";
import { Nav } from "components/bal/nav";
import {
  allThree,
  bags,
  closeBody,
  closeHref,
  closeLabel,
  closeTitle,
  crumbs,
  faqs,
  goodGift,
  heroActions,
  heroPhoto,
  intro,
  ordering,
  pairingClose,
  pairings,
  path,
  whoItsFor,
  whoItsForIntro,
  type GiftBag,
} from "lib/gift-guide";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  pageSeo,
  webPageJsonLd,
} from "lib/seo";
import { baseUrl } from "lib/utils";

const seo = pageSeo.giftGuide;

export const metadata = pageMetadata({
  title: seo.title,
  description: seo.description,
  path,
  openGraphType: "article",
  image: { url: heroPhoto.src, alt: heroPhoto.alt },
});

function GiftBagSection({
  bag,
  reversed,
}: {
  bag: GiftBag;
  reversed: boolean;
}) {
  return (
    <section
      id={bag.id}
      className="bal-landing-pad"
      style={{ padding: "28px 56px" }}
    >
      <div
        className={
          reversed ? "bal-gift-bag-grid is-reversed" : "bal-gift-bag-grid"
        }
      >
        <div className="bal-gift-bag-media">
          <Image
            src={bag.image.src}
            alt={bag.image.alt}
            width={bag.image.width}
            height={bag.image.height}
            sizes="(max-width: 900px) calc(100vw - 32px), 46vw"
            className="bal-gift-bag-image"
          />
        </div>
        <div>
          <h3
            className="serif"
            style={{
              fontSize: "clamp(24px, 2.6vw, 32px)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "var(--ink)",
            }}
          >
            {bag.title}
          </h3>
          <p style={{ marginTop: 14 }}>
            <Rich parts={bag.body} />
          </p>
          <p style={{ marginTop: 14 }}>
            <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
              Good for:
            </strong>{" "}
            {bag.goodFor}
          </p>
          {bag.giftIdea ? (
            <p style={{ marginTop: 14 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                Gift idea:
              </strong>{" "}
              <Rich parts={bag.giftIdea} />
            </p>
          ) : null}
          <div style={{ marginTop: 22 }}>
            <CtaLink href={bag.href}>{bag.cta}</CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CaffeineFreeCoffeeGiftGuidePage() {
  const schemaPage = {
    name: seo.h1,
    description: seo.description,
    path,
  };

  return (
    <>
      <JsonLd
        data={webPageJsonLd(baseUrl, {
          ...schemaPage,
          about: "Caffeine-free coffee gift guide",
        })}
      />
      <JsonLd data={articleJsonLd(baseUrl, schemaPage)} />
      <JsonLd
        data={breadcrumbJsonLd(
          crumbs.map((crumb) => ({
            name: crumb.name,
            url: crumb.path === "/" ? baseUrl : `${baseUrl}${crumb.path}`,
          })),
        )}
      />
      <JsonLd data={faqPageJsonLd(faqs)} />
      <Nav />
      <main>
        <ContentHero
          crumbs={crumbs}
          eyebrow="Gift guide"
          title={seo.h1}
          intro={intro}
          actions={heroActions}
          image={heroPhoto}
        />

        <Prose title="What makes it a good gift">
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {goodGift.map((item) => (
              <li key={item.lead} style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  {item.lead}
                </strong>
                <Rich parts={item.rest} />
              </li>
            ))}
          </ul>
        </Prose>

        <section
          className="bal-landing-pad"
          style={{ padding: "36px 56px 8px" }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(28px, 3vw, 40px)",
                fontWeight: 500,
                lineHeight: 1.12,
                color: "var(--ink)",
              }}
            >
              Pick the right bag for the person
            </h2>
          </div>
        </section>

        {bags.map((bag, index) => (
          <GiftBagSection key={bag.id} bag={bag} reversed={index % 2 === 1} />
        ))}

        <Prose title="Not sure? Give all three">
          <Paragraphs blocks={allThree} />
          <div style={{ marginTop: 18 }}>
            <CtaLink href="/products">Compare the three bags</CtaLink>
          </div>
        </Prose>

        <Prose title="Gift pairing ideas">
          <p>
            These are ideas, not BAL products. Pair a bag with something they'll
            use:
          </p>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {pairings.map((item) => (
              <li key={item.lead} style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  {item.lead}
                </strong>
                {item.rest}
              </li>
            ))}
            <li style={{ marginTop: 8 }}>
              <Rich parts={pairingClose} />
            </li>
          </ul>
        </Prose>

        <Prose title="Who it's for">
          <p>{whoItsForIntro}</p>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {whoItsFor.map((item, index) => (
              <li key={index} style={{ marginTop: 8 }}>
                <Rich parts={item} />
              </li>
            ))}
          </ul>
        </Prose>

        <Prose title="Ordering and shipping">
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            <li style={{ marginTop: 8 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {ordering.price.lead}
              </strong>
              {ordering.price.rest}
            </li>
            <li style={{ marginTop: 8 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {ordering.shipping.lead}
              </strong>
              <Rich parts={ordering.shipping.rest} />
            </li>
            <li style={{ marginTop: 8 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {ordering.timing.lead}
              </strong>
              {ordering.timing.rest}
            </li>
            <li style={{ marginTop: 8 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {ordering.returns.lead}
              </strong>
              <Rich parts={ordering.returns.rest} />
            </li>
          </ul>
          <div style={{ marginTop: 22 }}>
            <CtaLink href="/products">Shop the bags</CtaLink>
          </div>
        </Prose>

        <ContentFaq faqs={faqs} title="Frequently asked questions" />

        <ContentClose
          title={closeTitle}
          body={closeBody}
          primary={{ href: closeHref, label: closeLabel }}
        />
      </main>
      <Footer />
      <Grain />
    </>
  );
}
