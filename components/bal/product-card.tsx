import { AddToCartButton } from "components/bal/add-to-cart-button";
import { ProductMedia } from "components/bal/product-media";
import { brewLinkLabel } from "lib/seo";
import { getProduct } from "lib/products";
import type { Product } from "lib/products";

type ProductCardProps = {
  product: Product;
  horizontal?: boolean;
  showBrewLink?: boolean;
  summary?: string;
  /** 2 on the shop page, where these cards sit directly under the h1. */
  headingLevel?: 2 | 3;
};

export function ProductCard({
  product,
  horizontal = false,
  showBrewLink = false,
  summary,
  headingLevel = 3,
}: ProductCardProps) {
  const localProduct = getProduct(product.slug);
  const displayName = localProduct?.name || product.name;
  const displayBlurb = summary || localProduct?.blurb || product.blurb;
  const brewLabel = showBrewLink ? brewLinkLabel(product.slug) : undefined;
  const blurbLines = summary ? 4 : horizontal ? 3 : 2;
  const blurbHeight = summary ? 76 : horizontal ? 48 : 42;
  const summaryExtra = summary ? 34 : 0;
  const multiple = (product.variants?.length ?? 0) > 1;
  const hasLongName = displayName.length > 34;
  const titleHeight = horizontal ? 60 : 58;
  const TitleTag = headingLevel === 2 ? "h2" : "h3";

  return (
    <article
      id={`product-${product.slug}`}
      className={`bal-product-card ${horizontal ? "bal-product-card-horizontal" : ""}`}
      style={{
        display: horizontal ? "grid" : "flex",
        gridTemplateColumns: horizontal ? "1fr 0.95fr" : undefined,
        flexDirection: horizontal ? undefined : "column",
        overflow: "hidden",
        border: "1px solid rgba(77,56,36,0.16)",
        borderRadius: 14,
        background: "rgba(255,252,246,0.9)",
        scrollMarginTop: 96,
      }}
    >
      <a
        href={`/products/${product.slug}`}
        aria-label={`View ${displayName}`}
        style={{
          display: "block",
          position: "relative",
          flex: "0 0 auto",
          minHeight: 0,
          overflow: "hidden",
          aspectRatio: horizontal ? "1.35 / 1" : "1.36 / 1",
        }}
      >
        <ProductMedia product={product} compact={horizontal} fill />
        {product.missingImage ? (
          <span
            className="mono"
            style={{
              position: "absolute",
              left: 12,
              bottom: 12,
              padding: "4px 8px",
              borderRadius: 999,
              background: "rgba(50,24,13,0.82)",
              color: "#fff4e8",
              fontSize: 10,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Photo coming soon
          </span>
        ) : null}
      </a>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: horizontal ? "100%" : (brewLabel ? 228 : 196) + summaryExtra,
          minHeight: horizontal ? 0 : (brewLabel ? 228 : 196) + summaryExtra,
          overflow: "hidden",
          padding: horizontal ? "22px 22px 18px" : "14px 18px 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            minWidth: 0,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <TitleTag
              className="serif"
              style={{
                fontSize: horizontal ? 18 : 26,
                lineHeight: 1,
                fontWeight: 400,
                color: "var(--ink)",
                letterSpacing: 0,
                minHeight: titleHeight,
              }}
            >
              <a
                href={`/products/${product.slug}`}
                style={{
                  display: "-webkit-box",
                  minHeight: titleHeight,
                  overflow: "hidden",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: horizontal ? 3 : 2,
                  fontSize: hasLongName ? (horizontal ? 15 : 20) : undefined,
                  lineHeight: hasLongName ? 1.12 : undefined,
                }}
              >
                {displayName}
              </a>
            </TitleTag>
            <p
              style={{
                marginTop: 8,
                maxWidth: horizontal ? 160 : 230,
                minHeight: blurbHeight,
                maxHeight: blurbHeight,
                display: "-webkit-box",
                overflow: "hidden",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: blurbLines,
                fontSize: horizontal ? 12 : 15,
                lineHeight: 1.2,
                color: "var(--ink-2)",
              }}
            >
              {displayBlurb}
            </p>
            {brewLabel ? (
              <a
                href={`/products/${product.slug}`}
                style={{
                  display: "inline-block",
                  marginTop: 8,
                  fontSize: 13,
                  lineHeight: 1.35,
                  color: "var(--terra-deep)",
                }}
              >
                {brewLabel}
              </a>
            ) : null}
          </div>
          <p
            className="serif"
            style={{
              flex: "0 0 auto",
              fontSize: horizontal ? 18 : 28,
              lineHeight: 1,
              color: "var(--ink)",
            }}
          >
            {product.price}
          </p>
        </div>
        <div style={{ marginTop: "auto" }}>
          {multiple ? (
            <a
              href={`/products/${product.slug}`}
              className="mono"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                minHeight: 44,
                padding: "9px 14px",
                border: "1px solid #32180d",
                borderRadius: 5,
                fontSize: 11,
                background: "#32180d",
                color: "#fff4e8",
              }}
            >
              Choose options
            </a>
          ) : (
            <AddToCartButton
              product={{
                productId: product.productId,
                merchandiseId: product.merchandiseId,
                handle: product.shopifyHandle,
                title: product.name,
                amount: String(product.priceAmount ?? 0),
                currencyCode: product.currencyCode ?? "USD",
                availableForSale: product.availableForSale,
              }}
              compact
            />
          )}
        </div>
      </div>
    </article>
  );
}
