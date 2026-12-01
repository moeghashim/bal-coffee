"use client";

import { PageShell } from "components/bal/page-shell";

const buttonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 44,
  padding: "0 22px",
  borderRadius: 6,
  fontSize: 15,
  letterSpacing: 0,
  textDecoration: "none",
} as const;

export default function Error({ reset }: { reset: () => void }) {
  return (
    <PageShell
      eyebrow="Storefront"
      title="Something went wrong"
      intro="This page didn’t load. It may be temporary."
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <button
          type="button"
          className="mono"
          onClick={() => reset()}
          style={{
            ...buttonStyle,
            border: "1px solid #32180d",
            background: "#32180d",
            color: "#fff4e8",
          }}
        >
          Try again
        </button>
        <a
          href="/products"
          className="mono"
          style={{
            ...buttonStyle,
            border: "1px solid rgba(77,56,36,0.35)",
            background: "transparent",
            color: "var(--ink)",
          }}
        >
          Shop
        </a>
      </div>
      <p style={{ marginTop: 22 }}>
        Email{" "}
        <a
          href="mailto:info@balcoffee.com"
          style={{ color: "var(--terra-deep)" }}
        >
          info@balcoffee.com
        </a>
        .
      </p>
    </PageShell>
  );
}
