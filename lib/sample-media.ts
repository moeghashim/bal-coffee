import { getProductByShopifyHandle } from "./products";
import type { ShopifyImage } from "./shopify";

export type SamplePackPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Local 20g pack photos. Used when Shopify has no sample image yet. */
export const samplePackPhotos: Record<string, SamplePackPhoto> = {
  datespresso: {
    src: "/sample/datespresso-sample-pack.jpg",
    alt: "BAL Coffee 20g DateSpresso sample pack",
    width: 2000,
    height: 2500,
  },
  groundate: {
    src: "/sample/groundate-sample-pack.jpg",
    alt: "BAL Coffee 20g GrounDate sample pack",
    width: 2000,
    height: 2500,
  },
  "eastern-brew": {
    src: "/sample/eastern-brew-sample-pack.jpg",
    alt: "BAL Coffee 20g Eastern Brew sample pack",
    width: 2000,
    height: 2500,
  },
};

export const sampleGroupPhoto: SamplePackPhoto = {
  src: "/sample/sample-packs-group.jpg",
  alt: "BAL Coffee 20g DateSpresso, GrounDate, and Eastern Brew sample packs",
  width: 3000,
  height: 2000,
};

export function samplePackPhotoFor(input: {
  bagSlug?: string | null;
  bagHandle?: string | null;
  blend?: string | null;
}): SamplePackPhoto | undefined {
  const slug = input.bagSlug?.trim();
  if (slug && samplePackPhotos[slug]) return samplePackPhotos[slug];

  const handle = input.bagHandle?.trim();
  if (handle) {
    const bag = getProductByShopifyHandle(handle);
    if (bag && samplePackPhotos[bag.slug]) return samplePackPhotos[bag.slug];
  }

  const blend = input.blend?.trim().toLowerCase();
  if (!blend) return undefined;
  return Object.values(samplePackPhotos).find((photo) =>
    photo.alt.toLowerCase().includes(blend),
  );
}

export function samplePackAsShopifyImage(photo: SamplePackPhoto): ShopifyImage {
  return {
    url: photo.src,
    altText: photo.alt,
    width: photo.width,
    height: photo.height,
  };
}
