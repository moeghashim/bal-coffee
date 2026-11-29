/**
 * Citations for the homepage research section.
 * Every URL was checked against the publication; figures are quoted
 * as the source states them and are about date seeds, not a brewed cup.
 */
export const homepageSources = {
  kiesler2024: {
    id: "kiesler-2024",
    label: "Kiesler et al., 2024",
    title:
      "A Comprehensive Review of the Nutritional Composition and Toxicological Profile of Date Seed Coffee (Phoenix dactylifera)",
    url: "https://www.mdpi.com/2076-3417/14/6/2346",
  },
  alFarsi2008: {
    id: "alfarsi-2008",
    label: "Al-Farsi & Lee, 2008",
    title: "Nutritional and Functional Properties of Dates: A Review",
    url: "https://pubmed.ncbi.nlm.nih.gov/18949591/",
  },
  bouaziz2020: {
    id: "bouaziz-2020",
    label: "Bouaziz et al., 2020",
    title:
      "Date Seeds as a Natural Source of Dietary Fibers to Improve Texture and Sensory Properties of Wheat Bread",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7353570/",
  },
  bunn2015: {
    id: "bunn-2015",
    label: "Bunn et al., 2015",
    title:
      "A bitter cup: climate change profile of global production of Arabica and Robusta coffee",
    url: "https://link.springer.com/article/10.1007/s10584-014-1306-x",
  },
} as const;

export type HomepageSource =
  (typeof homepageSources)[keyof typeof homepageSources];
