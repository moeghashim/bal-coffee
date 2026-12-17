"use client";

import Image from "next/image";
import { useState } from "react";
import { ProductMedia } from "components/bal/product-media";
import { bagCardPhotos } from "lib/homepage-media";
import { productImageAlt, type Product } from "lib/products";
import type { ShopifyImage } from "lib/shopify";

type PackSlide = {
  kind: "pack";
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ShopifySlide = {
  kind: "shopify";
  image: ShopifyImage;
};

type Slide = PackSlide | ShopifySlide;

function slidesFor(
  product: Product,
  images: readonly (ShopifyImage | undefined)[],
): Slide[] {
  const pack = bagCardPhotos[product.slug];
  const shopify = images.filter((image): image is ShopifyImage =>
    Boolean(image?.url),
  );
  const slides: Slide[] = [];
  if (pack) {
    slides.push({ kind: "pack", ...pack });
  }
  for (const image of shopify) {
    slides.push({ kind: "shopify", image });
  }
  return slides;
}

function slideLabel(product: Product, slide: Slide, index: number) {
  if (slide.kind === "pack") return slide.alt;
  return productImageAlt(product, slide.image) || `Product photo ${index + 1}`;
}

export function ProductGallery({
  product,
  images,
  badge,
}: {
  product: Product;
  images: readonly (ShopifyImage | undefined)[];
  badge?: string;
}) {
  const slides = slidesFor(product, images);
  const [index, setIndex] = useState(0);
  const current = slides[index] ?? slides[0];

  if (!current) {
    return (
      <div className="bal-product-main-visual">
        <ProductMedia product={product} priority />
      </div>
    );
  }

  return (
    <div>
      <div className="bal-product-main-visual">
        {current.kind === "pack" ? (
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(max-width: 768px) calc(100vw - 32px), 560px"
            priority
            fetchPriority="high"
            className="bal-product-main-image"
          />
        ) : (
          <ProductMedia product={product} image={current.image} priority />
        )}
        {badge ? <span className="mono bal-product-badge">{badge}</span> : null}
      </div>
      {slides.length > 1 ? (
        <div
          className="bal-product-thumbs"
          role="group"
          aria-label="Product photos"
        >
          {slides.map((slide, item) => {
            const selected = item === index;
            const label = slideLabel(product, slide, item);
            return (
              <button
                key={slide.kind === "pack" ? slide.src : slide.image.url}
                type="button"
                aria-label={label}
                aria-pressed={selected}
                onClick={() => setIndex(item)}
                className={
                  selected
                    ? "bal-product-thumb bal-product-thumb-selected"
                    : "bal-product-thumb"
                }
              >
                {slide.kind === "pack" ? (
                  <Image
                    src={slide.src}
                    // Decorative: the button already exposes `label` via aria-label.
                    alt=""
                    width={slide.width}
                    height={slide.height}
                    sizes="(max-width: 768px) 22vw, 180px"
                    className="bal-product-thumb-image"
                  />
                ) : (
                  <ProductMedia
                    product={product}
                    image={slide.image}
                    compact
                    targetWidth={480}
                    sizes="(max-width: 768px) 22vw, 180px"
                  />
                )}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
