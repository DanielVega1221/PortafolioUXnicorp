/**
 * Blog tag registry.
 *
 * Tags are stored as raw slugs in `posts.ts` (e.g. "software-a-medida"). This
 * file holds the ES<->EN pairing and a human label for each one, so the
 * language switcher and the hreflang alternates stay correct.
 *
 * Only tags that (a) are not a duplicate of a category hub and (b) map to at
 * least two posts get an archive page at `/blog/tag/[tag]`. The rest render as
 * plain, non-clickable pills — we don't want thin tag pages competing with the
 * category hubs and cannibalising their listings.
 */
export type TagPair = {
  slugEs: string;
  slugEn: string;
  labelEs: string;
  labelEn: string;
};

export const TAGS: TagPair[] = [
  { slugEs: "landing-page", slugEn: "landing-page", labelEs: "Landing page", labelEn: "Landing page" },
  { slugEs: "ecommerce", slugEn: "ecommerce", labelEs: "E-commerce", labelEn: "E-commerce" },
  { slugEs: "web-corporativa", slugEn: "corporate-website", labelEs: "Web corporativa", labelEn: "Corporate website" },
  { slugEs: "software-a-medida", slugEn: "custom-software", labelEs: "Software a medida", labelEn: "Custom software" },
  { slugEs: "pymes", slugEn: "smes", labelEs: "Pymes", labelEn: "SMEs" },
  { slugEs: "erp", slugEn: "erp", labelEs: "ERP", labelEn: "ERP" },
];

/** Tag slugs that have an archive page, in registry order. */
export function getTagSlugsES(): string[] {
  return TAGS.map((t) => t.slugEs);
}

export function getTagSlugsEN(): string[] {
  return TAGS.map((t) => t.slugEn);
}

export function getTagPairBySlugES(slug: string): TagPair | undefined {
  return TAGS.find((t) => t.slugEs === slug);
}

export function getTagPairBySlugEN(slug: string): TagPair | undefined {
  return TAGS.find((t) => t.slugEn === slug);
}

/** Human label for a raw tag slug, falling back to the slug itself. */
export function tagLabel(tag: string, locale: "es" | "en"): string {
  const pair = TAGS.find((t) => (locale === "es" ? t.slugEs : t.slugEn) === tag);
  if (!pair) return tag;
  return locale === "es" ? pair.labelEs : pair.labelEn;
}

/** Archive href for a tag slug, or null when that tag has no archive page. */
export function archivedTagHref(tag: string, locale: "es" | "en"): string | null {
  const pair = TAGS.find((t) => (locale === "es" ? t.slugEs : t.slugEn) === tag);
  if (!pair) return null;
  return locale === "es" ? `/blog/tag/${pair.slugEs}` : `/en/blog/tag/${pair.slugEn}`;
}
