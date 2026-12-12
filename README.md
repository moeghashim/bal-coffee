# Bal Coffee

Bal Coffee is a Next.js App Router site for a naturally caffeine-free coffee made from roasted date seeds.

## Stack

- Next.js 15 canary
- React 19
- Tailwind CSS 4
- pnpm

## Local Development

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The site runs at [localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and adjust values as needed:

```bash
SITE_NAME="Bal Coffee"
SHOPIFY_STORE_DOMAIN="bal-coffee.myshopify.com"
SHOPIFY_STOREFRONT_ACCESS_TOKEN=""
SHOPIFY_STOREFRONT_API_VERSION="2025-10"

# Judge.me product reviews. Both are server-only. Leave the token blank
# until it is set; product pages then show no reviews and no rating markup.
# Private token: Judge.me admin → Settings → Integrations → Developers / API.
JUDGEME_API_TOKEN=""
# Optional myshopify.com domain. Falls back to PUBLIC_STORE_DOMAIN, then
# SHOPIFY_STORE_DOMAIN.
JUDGEME_SHOP_DOMAIN=""
```

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm test
pnpm prettier
pnpm prettier:check
pnpm indexnow --dry-run   # preview IndexNow payload for www.balcoffee.com
pnpm indexnow             # submit sitemap URLs to IndexNow (BAL host only)
```

### IndexNow

BAL Coffee uses a dedicated IndexNow key (not shared with any other site). The
verification file is served at `/4472c8cba2d18a55810f4059cc34036c.txt`. Run
`pnpm indexnow --dry-run` to inspect the payload, then `pnpm indexnow` to
submit URLs for `www.balcoffee.com` only.
