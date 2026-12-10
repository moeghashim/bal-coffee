import { BenefitsStrip } from "components/bal/benefits-strip";
import { Footer } from "components/bal/footer";
import { Grain } from "components/bal/grain";
import { Nav } from "components/bal/nav";
import { ProductCard } from "components/bal/product-card";
import { JsonLd } from "components/bal/json-ld";
import { HOMEPAGE_SHIPPING_LINE } from "lib/commerce/bag-shipping";
import { getCoffeeProducts, getProducts } from "lib/catalog";
import {
  breadcrumbJsonLd,
  collectionJsonLd,
  pageMetadata,
  pageSeo,
} from "lib/seo";
import { baseUrl } from "lib/utils";

export const metadata = pageMetadata({
  title: pageSeo.products.title,
  description: pageSeo.products.description,
  path: "/products",
});

export default async function ProductsPage() {
  const products = await getProducts();
  const coffees = await getCoffeeProducts();
  const listed = coffees.length > 0 ? coffees : products;

  return (
    <>
      <JsonLd
        data={collectionJsonLd(
          baseUrl,
          listed.map((product) => ({
            name: product.name,
            slug: product.slug,
          })),
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Shop", url: `${baseUrl}/products` },
        ])}
      />
      <Nav />
      <main>
        <section
          className="bal-products-shop"
          style={{ background: "var(--cream)" }}
        >
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h1
              className="serif"
              style={{
                fontSize: "clamp(40px, 6vw, 64px)",
                lineHeight: 0.98,
                fontWeight: 400,
                color: "var(--ink)",
                letterSpacing: 0,
              }}
            >
              Shop date seed coffee
            </h1>
            <p
              style={{
                marginTop: 16,
                maxWidth: 640,
                fontSize: 17,
                lineHeight: 1.5,
                color: "var(--ink-2)",
              }}
            >
              BAL Coffee sells three 12 oz bags of date seed coffee, $26.99
              each: DateSpresso for espresso, GrounDate for drip and French
              press, and Eastern Brew for a cezve. Read{" "}
              <a href="/date-seed-coffee">
                about date seed coffee, also called date pit coffee,
              </a>{" "}
              and how each grind brews.
            </p>
            <p className="bal-shop-shipping" style={{ marginTop: 12 }}>
              {HOMEPAGE_SHIPPING_LINE}
            </p>

            <div
              className="bal-products-grid"
              style={{
                marginTop: 28,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 18,
              }}
            >
              {listed.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  showBrewLink
                  headingLevel={2}
                />
              ))}
            </div>
            <h2
              className="serif"
              style={{
                marginTop: 36,
                fontSize: 32,
                fontWeight: 400,
                color: "var(--ink)",
              }}
            >
              What is in every bag
            </h2>
            <p
              style={{
                marginTop: 8,
                maxWidth: 640,
                fontSize: 15,
                lineHeight: 1.5,
                color: "var(--ink-2)",
              }}
            >
              Each 12 oz bag is roasted date seeds. There are no coffee beans,
              and the cup is naturally caffeine-free.
            </p>
            <BenefitsStrip />
          </div>
        </section>
      </main>
      <Footer />
      <Grain />
    </>
  );
}
