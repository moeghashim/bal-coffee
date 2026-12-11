import Image from "next/image";
import { SamplePageCta } from "components/bal/sample-page-cta";
import {
  ContentClose,
  ContentFaq,
  ContentHero,
  CtaLink,
  DataTable,
  Paragraphs,
  Prose,
  Rich,
  linkStyle,
} from "components/bal/content-page";
import { Footer } from "components/bal/footer";
import { Grain } from "components/bal/grain";
import { JsonLd } from "components/bal/json-ld";
import { Nav } from "components/bal/nav";
import {
  bags,
  brewMethodPoints,
  brewMethods,
  brewMethodsTitle,
  brewPhoto,
  closeBody,
  closeHref,
  closeLabel,
  closeTitle,
  compareHeaders,
  compareIntro,
  compareRows,
  compareTitle,
  crumbs,
  faqs,
  heroActions,
  heroPhoto,
  intro,
  moreGuides,
  moreGuidesTitle,
  options,
  optionsIntro,
  optionsTitle,
  ordering,
  orderingTitle,
  path,
  pickIntro,
  pickTitle,
  sources,
  sourcesIntro,
  sourcesTitle,
  whatPeopleMean,
  whatPeopleMeanTitle,
  whereItFits,
  whereItFitsTitle,
} from "lib/coffee-alternatives";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  pageMetadata,
  pageSeo,
  webPageJsonLd,
} from "lib/seo";
import { baseUrl } from "lib/utils";

const seo = pageSeo.coffeeAlternatives;

export const metadata = pageMetadata({
  title: seo.title,
  description: seo.description,
  path,
  openGraphType: "article",
  image: { url: heroPhoto.src, alt: heroPhoto.alt },
});

export default function CoffeeAlternativesPage() {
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
          about: "Caffeine-free coffee alternatives",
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
          eyebrow="Coffee alternatives"
          title={seo.h1}
          intro={intro}
          actions={heroActions}
          image={heroPhoto}
        />

        <Prose title={whatPeopleMeanTitle}>
          <Paragraphs blocks={whatPeopleMean} />
        </Prose>

        <Prose
          title={compareTitle}
          wide
          headingId="compare-heading"
          id="compare"
        >
          <p>{compareIntro}</p>
          <DataTable
            labelledBy="compare-heading"
            headers={compareHeaders}
            rows={compareRows}
          />
        </Prose>

        <Prose title={whereItFitsTitle}>
          <Paragraphs blocks={whereItFits} />
          <div style={{ marginTop: 28 }}>
            <Image
              src={brewPhoto.src}
              alt={brewPhoto.alt}
              width={brewPhoto.width}
              height={brewPhoto.height}
              sizes="(max-width: 800px) calc(100vw - 32px), 760px"
              style={{ width: "100%", height: "auto", borderRadius: 12 }}
            />
          </div>
        </Prose>

        <Prose title={optionsTitle}>
          <p>{optionsIntro}</p>
          {options.map((option) => (
            <section key={option.id} id={option.id} style={{ marginTop: 28 }}>
              <h3
                className="serif"
                style={{
                  fontSize: "clamp(22px, 2.2vw, 28px)",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  color: "var(--ink)",
                }}
              >
                {option.title}
              </h3>
              <Paragraphs blocks={option.body} />
            </section>
          ))}
        </Prose>

        <Prose title={brewMethodsTitle}>
          <Paragraphs blocks={brewMethods} />
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {brewMethodPoints.map((item) => (
              <li key={item.lead} style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                  {item.lead}
                </strong>
                <Rich parts={item.rest} />
              </li>
            ))}
          </ul>
        </Prose>

        <Prose title={pickTitle}>
          <p>{pickIntro}</p>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {bags.map((bag) => (
              <li key={bag.href} style={{ marginTop: 8 }}>
                <a href={bag.href} style={linkStyle}>
                  <strong style={{ fontWeight: 600 }}>{bag.name}</strong>
                </a>{" "}
                {bag.text}
              </li>
            ))}
          </ul>
          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {bags.map((bag) => (
              <CtaLink key={bag.href} href={bag.href}>
                {bag.cta}
              </CtaLink>
            ))}
          </div>
        </Prose>

        <SamplePageCta />

        <Prose title={moreGuidesTitle}>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {moreGuides.map((item) => (
              <li key={item.href} style={{ marginTop: 8 }}>
                <a href={item.href} style={linkStyle}>
                  {item.label}
                </a>
                {item.rest}
              </li>
            ))}
          </ul>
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
              </strong>
              {ordering.shipping.rest}
            </li>
            <li style={{ marginTop: 8 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {ordering.international.lead}
              </strong>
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

        <Prose title={sourcesTitle}>
          <p>{sourcesIntro}</p>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {sources.map((item) => (
              <li key={item.href} style={{ marginTop: 8 }}>
                <a href={item.href} style={linkStyle} rel="noopener noreferrer">
                  {item.label}
                </a>
                {item.rest}
              </li>
            ))}
          </ul>
        </Prose>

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
