const PRODUCTION_SITE_URL = "https://ecovisionary.so";

/** Absolute site origin for metadata, sitemap, and robots. */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL?.trim()) {
    return `https://${process.env.VERCEL_URL.trim().replace(/\/$/, "")}`;
  }
  return PRODUCTION_SITE_URL;
}

export const SITE_NAME = "EcoVisionary";

export const SITE_DESCRIPTION =
  "A children-led climate organization growing trees, restoring land, and inviting you to sponsor a tree.";

/** Default social preview image (relative to metadataBase). */
export const DEFAULT_OG_IMAGE = "/images/hero-garden.jpg";
