import { homepageSources, type HomepageSource } from "lib/homepage-sources";

function SourceLink({ source }: { source: HomepageSource }) {
  return (
    <a
      className="bal-research-source"
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      Source: {source.label}
    </a>
  );
}

export function ResearchStrip() {
  const { kiesler2024, alFarsi2008, bouaziz2020, bunn2015 } = homepageSources;

  return (
    <section
      id="research"
      className="bal-research"
      aria-labelledby="research-title"
    >
      <div className="bal-research-intro">
        <p className="mono bal-kicker">The seeds</p>
        <h2 id="research-title" className="serif bal-research-title">
          Why date seeds
        </h2>
        <p className="bal-research-lead">
          A few things published research has documented about date seeds
          themselves — not claims about a finished cup of BAL.
        </p>
      </div>
      <div className="bal-research-grid">
        <article className="bal-research-card">
          <h3 className="serif bal-research-card-title">Caffeine-free</h3>
          <p className="bal-research-card-body">
            BAL is roasted from date seeds, which are caffeine-free. There is no
            caffeine crash, because there is no caffeine in the seed.
          </p>
          <SourceLink source={kiesler2024} />
        </article>
        <article className="bal-research-card">
          <h3 className="serif bal-research-card-title">
            Fiber, polyphenols, and antioxidants
          </h3>
          <p className="bal-research-card-body">
            Date seeds are naturally rich in dietary fiber. A review of
            date-seed composition reported 73.1 g of dietary fiber per 100 g of
            seeds, and found that date seeds contain polyphenols and
            antioxidants. In three date-seed varieties, researchers later
            measured dietary fiber at 80.33% to 83.71%. These figures describe
            the seeds in the laboratory, not a brewed cup of BAL.
          </p>
          <p className="bal-research-sources">
            <SourceLink source={alFarsi2008} />
            <SourceLink source={bouaziz2020} />
          </p>
        </article>
        <article className="bal-research-card">
          <h3 className="serif bal-research-card-title">
            A second use for a byproduct
          </h3>
          <p className="bal-research-card-body">
            Date seeds make up 10–15% of the fruit’s weight and are typically
            discarded. Using them for a cup gives a date-industry byproduct a
            second life and helps cut food waste. After you brew, you can
            compost the grounds or add them to the garden.
          </p>
          <SourceLink source={kiesler2024} />
        </article>
      </div>
      <p className="bal-research-note">
        Coffee plants are climate-sensitive. A 2015 study in{" "}
        <em>Climatic Change</em> projected that climate change will reduce the
        global area suitable for coffee by about 50% across emission scenarios.
        Date seed coffee is roasted from a fruit byproduct, not from coffee
        plants. <SourceLink source={bunn2015} />
      </p>
    </section>
  );
}
