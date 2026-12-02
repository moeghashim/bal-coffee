import type { Metadata } from "next";
import { PageShell } from "components/bal/page-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

const nextSteps = [
  { href: "/products", label: "Shop" },
  { href: "/#sample", label: "Try a 20g sample" },
  { href: "/", label: "Home" },
];

export default function NotFound() {
  return (
    <PageShell
      eyebrow="404"
      title="Page not found"
      intro="That page is not on balcoffee.com."
    >
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          display: "grid",
          gap: 4,
        }}
      >
        {nextSteps.map((step) => (
          <li key={step.href}>
            <a
              href={step.href}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: 44,
                color: "var(--terra-deep)",
              }}
            >
              {step.label}
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
