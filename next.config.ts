export default {
  // Isolated cache for the GA4 Playwright server so it does not reuse a
  // bundle compiled without NEXT_PUBLIC_GA_MEASUREMENT_ID.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Dev-only. Playwright must be able to load /_next dev resources from
  // localhost; a blocked host skips hydration and never injects afterInteractive
  // scripts such as the GA4 tag.
  allowedDevOrigins: ["localhost", "127.0.0.1"],
  async redirects() {
    return [
      {
        source: "/collections",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/collections/:path*",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/products/sample",
        destination: "/#sample",
        permanent: true,
      },

      // Legacy Shopify blog → date seed coffee guide hub (no live blog index).
      {
        source: "/blogs/news",
        destination: "/date-seed-coffee",
        permanent: true,
      },
      {
        source: "/blogs/news/:slug*",
        destination: "/date-seed-coffee",
        permanent: true,
      },
      {
        source: "/blogs",
        destination: "/date-seed-coffee",
        permanent: true,
      },
      {
        source: "/blogs/:path*",
        destination: "/date-seed-coffee",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/date-seed-coffee",
        permanent: true,
      },
      {
        source: "/blog/:path*",
        destination: "/date-seed-coffee",
        permanent: true,
      },

      // Legacy Shopify /pages/* → current Next.js routes.
      {
        source: "/pages/about",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/pages/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/pages/faq",
        destination: "/faq",
        permanent: true,
      },
      {
        source: "/pages/faqs",
        destination: "/faq",
        permanent: true,
      },
      {
        source: "/pages/contact",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/pages/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/pages/shipping",
        destination: "/shipping",
        permanent: true,
      },
      {
        source: "/pages/shipping-policy",
        destination: "/shipping",
        permanent: true,
      },
      {
        source: "/pages/returns",
        destination: "/returns",
        permanent: true,
      },
      {
        source: "/pages/return-policy",
        destination: "/returns",
        permanent: true,
      },
      {
        source: "/pages/refund-policy",
        destination: "/returns",
        permanent: true,
      },
      {
        source: "/pages/wholesale",
        destination: "/contact#wholesale",
        permanent: true,
      },
      {
        source: "/pages/privacy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/pages/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/pages/terms",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/pages/terms-of-service",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/pages/date-seed-coffee",
        destination: "/date-seed-coffee",
        permanent: true,
      },

      // Legacy Shopify /policies/* → current Next.js policy pages.
      {
        source: "/policies/shipping-policy",
        destination: "/shipping",
        permanent: true,
      },
      {
        source: "/policies/refund-policy",
        destination: "/returns",
        permanent: true,
      },
      {
        source: "/policies/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/policies/terms-of-service",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/policies/contact-information",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
  // Note: Next 15's experimental `ppr` + `useCache` merged into `cacheComponents`
  // in Next 16. The app never used `use cache` directives or Suspense/PPR
  // boundaries, so Cache Components is intentionally left off — pages that read
  // cookies or do no-store Shopify fetches render dynamically, preserving the
  // pre-16 behavior. Revisit alongside Hydrogen's `use cache`/`cacheTag` guidance.
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/**",
      },
    ],
  },
};
