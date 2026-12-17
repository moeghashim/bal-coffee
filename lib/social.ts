/**
 * BAL Coffee social / profile URLs from the live Shopify theme settings
 * (config/settings_data.json on the MAIN theme). Tracking query params from
 * those settings are stripped. Do not invent handles.
 */
export const SOCIAL_PROFILES = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/bal_coffeee/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100093281075873",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@balcoffee",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCdNY1D_AXuilwnite8XTDgg",
  },
] as const;

/** Canonical profile URLs for Organization JSON-LD `sameAs`. */
export const ORGANIZATION_SAME_AS = SOCIAL_PROFILES.map(
  (profile) => profile.href,
);
