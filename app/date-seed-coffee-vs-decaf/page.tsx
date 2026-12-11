import { ComparisonPage } from "components/bal/comparison-page";
import * as content from "lib/date-seed-coffee-vs-decaf";
import { pageMetadata, pageSeo } from "lib/seo";

const seo = pageSeo.dateSeedCoffeeVsDecaf;

export const metadata = pageMetadata({
  title: seo.title,
  description: seo.description,
  path: content.path,
  openGraphType: "article",
});

export default function DateSeedCoffeeVsDecafPage() {
  return (
    <ComparisonPage
      content={content}
      seo={seo}
      eyebrow="Date seed coffee"
      about="Date seed coffee vs decaf coffee"
      faqTitle="Date seed coffee vs decaf FAQ"
    />
  );
}
