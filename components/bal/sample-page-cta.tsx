import Image from "next/image";
import { GrindList, SamplePicker } from "components/bal/sample-cta";
import { getSampleOffers } from "lib/catalog";
import { sampleGroupPhoto } from "lib/sample-media";
import { SAMPLE_TERMS_SHORT } from "lib/sample";

/**
 * Mid-content 20g sample call to action for guide and landing pages that get
 * organic search traffic. Reuses the homepage sample section's layout,
 * picker, add-to-cart buttons, and terms copy. Hidden entirely while no
 * sample is available to buy. The photo is lazy-loaded with fixed intrinsic
 * dimensions, so it adds no layout shift and does not compete with the hero.
 */
export async function SamplePageCta({ id = "sample" }: { id?: string }) {
  let offers: Awaited<ReturnType<typeof getSampleOffers>> = [];
  try {
    offers = await getSampleOffers();
  } catch {
    offers = [];
  }
  if (offers.length === 0) return null;

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bal-sample bal-sample-page"
      style={{ marginTop: 36, scrollMarginTop: 96 }}
    >
      <div className="bal-sample-grid">
        <div className="bal-sample-copy">
          <h2 id={headingId} className="serif bal-sample-title">
            Try a 20g sample first
          </h2>
          <p className="bal-sample-lead">
            Taste BAL before you buy a bag. {SAMPLE_TERMS_SHORT}
          </p>
          <GrindList offers={offers} tone="dark" />
        </div>
        <figure className="bal-sample-photo">
          <Image
            src={sampleGroupPhoto.src}
            alt={sampleGroupPhoto.alt}
            width={sampleGroupPhoto.width}
            height={sampleGroupPhoto.height}
            sizes="(max-width: 1024px) calc(100vw - 48px), 32vw"
            loading="lazy"
            className="bal-sample-photo-image"
          />
        </figure>
        <div className="bal-sample-picker">
          <SamplePicker offers={offers} />
        </div>
      </div>
    </section>
  );
}
