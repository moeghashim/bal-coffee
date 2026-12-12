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
  brewIntro,
  brewMethods,
  brewTip,
  brewTitle,
  closeBody,
  closeHref,
  closeLabel,
  closeTitle,
  crumbs,
  datesBody,
  datesTitle,
  eidBody,
  eidTitle,
  faqs,
  heroActions,
  heroPhoto,
  intro,
  ordering,
  orderingTitle,
  path,
  sampleBody,
  sampleTitle,
  servingIdeas,
  servingIntro,
  servingTitle,
  whenItems,
  whenTitle,
  whyBody,
  whyTitle,
} from "lib/ramadan";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  pageSeo,
  webPageJsonLd,
} from "lib/seo";
import { baseUrl } from "lib/utils";

const seo = pageSeo.ramadan;

export const metadata = pageMetadata({
  title: seo.title,
  description: seo.description,
  path,
  openGraphType: "article",
  image: { url: heroPhoto.src, alt: heroPhoto.alt },
});

const h3Style = {
  fontSize: "clamp(22px, 2.2vw, 28px)",
  fontWeight: 500,
  lineHeight: 1.2,
  color: "var(--ink)",
} as const;

export default function CaffeineFreeCoffeeForRamadanPage() {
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
          about: "Caffeine-free coffee for Ramadan",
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
          eyebrow="Ramadan"
          title={seo.h1}
          intro={intro}
          actions={heroActions}
          image={heroPhoto}
        />

        <Prose title={datesTitle}>
          <Paragraphs blocks={datesBody} />
        </Prose>

        <Prose title={whyTitle}>
          <Paragraphs blocks={whyBody} />
        </Prose>

        <Prose title={whenTitle}>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {whenItems.map((item) => (
              <li key={item.lead} style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  {item.lead}
                </strong>
                <Rich parts={item.rest} />
              </li>
            ))}
          </ul>
        </Prose>

        <Prose title={brewTitle}>
          <p>
            <Rich parts={brewIntro} />
          </p>
          {brewMethods.map((method) => (
            <section key={method.id} id={method.id} style={{ marginTop: 28 }}>
              <h3 className="serif" style={h3Style}>
                {method.title}
              </h3>
              <p style={{ marginTop: 10 }}>
                <Rich parts={method.body} />
              </p>
              <div style={{ marginTop: 18 }}>
                <CtaLink href={method.href}>{method.cta}</CtaLink>
              </div>
            </section>
          ))}
          <p style={{ marginTop: 24 }}>{brewTip}</p>
        </Prose>

        <Prose title={servingTitle}>
          <p>{servingIntro}</p>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {servingIdeas.map((item) => (
              <li key={item.lead} style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  {item.lead}
                </strong>{" "}
                {item.rest}
              </li>
            ))}
          </ul>
        </Prose>

        <Prose title={sampleTitle}>
          <Paragraphs blocks={sampleBody} />
          <div style={{ marginTop: 22 }}>
            <CtaLink href="/#sample">See the 20g sample offer</CtaLink>
          </div>
        </Prose>

        <Prose title={eidTitle}>
          <Paragraphs blocks={eidBody} />
        </Prose>

        <Prose title={orderingTitle}>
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
              </strong>{" "}
              {ordering.shipping.rest}
            </li>
            <li style={{ marginTop: 8 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {ordering.international.lead}
              </strong>{" "}
              {ordering.international.rest}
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
            <CtaLink href={ordering.ratesLink.href}>
              {ordering.ratesLink.label}
            </CtaLink>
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
