import { ComparisonPage } from "components/bal/comparison-page";
import * as content from "lib/date-seed-coffee-vs-chicory";
import { pageMetadata, pageSeo } from "lib/seo";

const seo = pageSeo.dateSeedCoffeeVsChicory;

export const metadata = pageMetadata({
  title: seo.title,
  description: seo.description,
  path: content.path,
  openGraphType: "article",
});

export default function DateSeedCoffeeVsChicoryPage() {
  return (
    <ComparisonPage
      content={content}
      seo={seo}
      eyebrow="Coffee alternatives"
      about="Date seed coffee vs chicory coffee"
      faqTitle="Date seed coffee vs chicory coffee FAQ"
    />
  );
}
