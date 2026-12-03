import assert from "node:assert/strict";
import test from "node:test";
import {
  sampleGroupPhoto,
  samplePackAsShopifyImage,
  samplePackPhotoFor,
  samplePackPhotos,
} from "./sample-media.ts";

test("each blend has a 20g pack photo and none mention 12 oz or 340G", () => {
  assert.deepEqual(Object.keys(samplePackPhotos).sort(), [
    "datespresso",
    "eastern-brew",
    "groundate",
  ]);
  for (const [slug, photo] of Object.entries(samplePackPhotos)) {
    assert.match(photo.src, new RegExp(`/sample/${slug}-sample-pack\\.jpg$`));
    assert.match(photo.alt, /^BAL Coffee 20g /);
    assert.match(photo.alt, /sample pack$/);
    assert.doesNotMatch(photo.alt, /12\s*oz/i);
    assert.doesNotMatch(photo.alt, /340\s*g/i);
    assert.doesNotMatch(photo.src, /card-|hero-bags|12oz/i);
  }
  assert.equal(
    sampleGroupPhoto.alt,
    "BAL Coffee 20g DateSpresso, GrounDate, and Eastern Brew sample packs",
  );
  assert.doesNotMatch(sampleGroupPhoto.alt, /12\s*oz/i);
  assert.doesNotMatch(sampleGroupPhoto.src, /sample-pour/);
});

test("sample pack photos resolve by bag slug, Shopify handle, or blend", () => {
  assert.equal(
    samplePackPhotoFor({ bagSlug: "datespresso" })?.alt,
    "BAL Coffee 20g DateSpresso sample pack",
  );
  assert.equal(
    samplePackPhotoFor({ bagHandle: "arabica" })?.src,
    "/sample/eastern-brew-sample-pack.jpg",
  );
  assert.equal(
    samplePackPhotoFor({ blend: "GrounDate" })?.src,
    "/sample/groundate-sample-pack.jpg",
  );
  assert.equal(samplePackPhotoFor({ bagSlug: "unknown" }), undefined);
});

test("local pack photos can be passed to ProductMedia as ShopifyImage values", () => {
  const image = samplePackAsShopifyImage(samplePackPhotos.groundate);
  assert.equal(image.url, "/sample/groundate-sample-pack.jpg");
  assert.equal(image.altText, "BAL Coffee 20g GrounDate sample pack");
  assert.equal(image.width, 2000);
  assert.equal(image.height, 2500);
});
