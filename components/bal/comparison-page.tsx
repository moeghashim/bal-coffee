import {
  ContentClose,
  ContentFaq,
  ContentHero,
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
import type { RichText } from "lib/rich-text";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  webPageJsonLd,
} from "lib/seo";
import { baseUrl } from "lib/utils";

type ComparisonContent = {
  path: string;
  crumbs: readonly { name: string; path: string }[];
  intro: string;
  introLinks: RichText;
  heroActions: readonly {
    href: string;
    label: string;
    variant?: "solid" | "outline";
  }[];
  compareTitle: string;
  compareIntro: string;
  compareHeaders: readonly string[];
  compareRows: readonly (readonly string[])[];
  sections: readonly {
    id: string;
    title: string;
    body: RichText[];
    points?: { lead: string; rest: RichText }[];
  }[];
  tryTitle: string;
  tryBody: RichText[];
  moreGuidesTitle: string;
  moreGuides: { href: string; label: string; rest: string }[];
  faqs: readonly { id: string; question: string; answer: string }[];
  sourcesTitle: string;
  sourcesIntro: string;
  sources: { href: string; label: string; rest: string }[];
  closeTitle: string;
  closeBody: RichText;
  closeHref: string;
  closeLabel: string;
  closeSecondary: { href: string; label: string };
};

/**
 * Shared layout for the head-to-head comparison pages
 * (/date-seed-coffee-vs-decaf and /date-seed-coffee-vs-chicory).
 * Follows the /coffee-alternatives pattern: WebPage, Article, BreadcrumbList
 * and FAQPage JSON-LD, a comparison table, cited sources, and a closing CTA.
 */
export function ComparisonPage({
  content,
  seo,
  eyebrow,
  about,
  faqTitle,
}: {
  content: ComparisonContent;
  seo: { h1: string; description: string };
  eyebrow: string;
  about: string;
  faqTitle: string;
}) {
  const schemaPage = {
    name: seo.h1,
    description: seo.description,
    path: content.path,
  };

  return (
    <>
      <JsonLd data={webPageJsonLd(baseUrl, { ...schemaPage, about })} />
      <JsonLd data={articleJsonLd(baseUrl, schemaPage)} />
      <JsonLd
        data={breadcrumbJsonLd(
          content.crumbs.map((crumb) => ({
            name: crumb.name,
            url: crumb.path === "/" ? baseUrl : `${baseUrl}${crumb.path}`,
          })),
        )}
      />
      <JsonLd data={faqPageJsonLd(content.faqs)} />
      <Nav />
      <main>
        <ContentHero
          crumbs={content.crumbs}
          eyebrow={eyebrow}
          title={seo.h1}
          intro={[content.intro, " ", ...content.introLinks]}
          actions={content.heroActions}
        />

        <Prose
          title={content.compareTitle}
          wide
          headingId="compare-heading"
          id="compare"
        >
          <p>{content.compareIntro}</p>
          <DataTable
            labelledBy="compare-heading"
            headers={content.compareHeaders}
            rows={content.compareRows}
          />
        </Prose>

        {content.sections.map((section) => (
          <Prose key={section.id} id={section.id} title={section.title}>
            <Paragraphs blocks={section.body} />
            {section.points ? (
              <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
                {section.points.map((item) => (
                  <li key={item.lead} style={{ marginTop: 8 }}>
                    <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                      {item.lead}
                    </strong>
                    <Rich parts={item.rest} />
                  </li>
                ))}
              </ul>
            ) : null}
          </Prose>
        ))}

        <Prose id="try" title={content.tryTitle} band>
          <Paragraphs blocks={content.tryBody} />
        </Prose>

        <Prose title={content.moreGuidesTitle}>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {content.moreGuides.map((item) => (
              <li key={item.href} style={{ marginTop: 8 }}>
                <a href={item.href} style={linkStyle}>
                  {item.label}
                </a>
                {item.rest}
              </li>
            ))}
          </ul>
        </Prose>

        <ContentFaq faqs={content.faqs} title={faqTitle} />

        <Prose title={content.sourcesTitle}>
          <p>{content.sourcesIntro}</p>
          <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
            {content.sources.map((item) => (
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
          title={content.closeTitle}
          body={content.closeBody}
          primary={{ href: content.closeHref, label: content.closeLabel }}
          secondary={content.closeSecondary}
        />
      </main>
      <Footer />
      <Grain />
    </>
  );
}
