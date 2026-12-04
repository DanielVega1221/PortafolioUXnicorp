import { MetadataRoute } from "next";
import { SERVICIOS } from "@/app/(es)/servicios/data";
import { SERVICIOS_EN } from "@/app/(en)/en/servicios/data";
import { CASOS } from "@/app/_shared/casos/data";
import { BLOG_POSTS, getCategoriasConPosts } from "@/app/(es)/blog/data";
import { BLOG_POSTS_EN, getCategoriasConPostsEN } from "@/app/(en)/en/blog/data";
import { categoriaSlug } from "@/app/_shared/blog/categorias";
import { TAGS } from "@/app/_shared/blog/tags";
import { PROVINCIAS } from "@/app/(es)/desarrollo-web/data";
import { INDUSTRIAS_GESTION } from "@/app/_shared/servicios/industrias-gestion";

/**
 * Sitemap.
 *
 * `lastModified` is only emitted when we actually know a real date (blog
 * `dateModified`, case `fecha`). For pages without a tracked modification date
 * we omit it instead of shipping a hardcoded constant — Google only honours
 * `lastModified` when it is consistently accurate and verifiable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://uxnicorp.com";

  // Real "last modified" signals we can justify, instead of a build-date
  // constant. Listing pages use their newest item; everything without a
  // tracked date omits `lastModified` entirely.
  const newest = (dates: string[]) =>
    dates.reduce<string>(
      (acc, value) => (new Date(value) > new Date(acc) ? value : acc),
      dates[0] ?? "",
    );
  const latestCaso = newest(CASOS.map((c) => c.fecha));
  const latestPost = newest(BLOG_POSTS.map((p) => p.dateModified));
  const latestPostEn = newest(BLOG_POSTS_EN.map((p) => p.dateModified));

  const servicioUrls = SERVICIOS.map((s) => ({
    url: `${base}/servicios/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const servicioEnUrls = SERVICIOS_EN.map((s) => ({
    url: `${base}/en/servicios/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const casoUrls = CASOS.map((c) => ({
    url: `${base}/casos/${c.slug}`,
    lastModified: new Date(c.fecha),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const casoEnUrls = CASOS.map((c) => ({
    url: `${base}/en/casos/${c.slug}`,
    lastModified: new Date(c.fecha),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogUrls = BLOG_POSTS.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogEnUrls = BLOG_POSTS_EN.map((p) => ({
    url: `${base}/en/blog/${p.slug}`,
    lastModified: new Date(p.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const provinciaUrls = PROVINCIAS.map((p) => ({
    url: `${base}/desarrollo-web/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const categoriaUrls = getCategoriasConPosts().map((cat) => ({
    url: `${base}/blog/categoria/${categoriaSlug(cat)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const categoriaEnUrls = getCategoriasConPostsEN().map((cat) => ({
    url: `${base}/en/blog/category/${categoriaSlug(cat)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const tagUrls = TAGS.map((t) => ({
    url: `${base}/blog/tag/${t.slugEs}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const tagEnUrls = TAGS.map((t) => ({
    url: `${base}/en/blog/tag/${t.slugEn}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Derived from the same pairing the language switcher uses, so a new
  // industry cannot exist on the site while missing from the sitemap.
  const industriaUrls = INDUSTRIAS_GESTION.map((industry) => ({
    url: `${base}/servicios/sistemas-gestion/${industry.es}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const industriaEnUrls = INDUSTRIAS_GESTION.map((industry) => ({
    url: `${base}/en/servicios/management-systems/${industry.en}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/casos`, lastModified: new Date(latestCaso), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/servicios`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/desarrollo-web`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/nosotros`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/ux-score`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/redisenio-web`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: new Date(latestPost), changeFrequency: "weekly", priority: 0.8 },
    ...servicioUrls,
    ...casoUrls,
    ...blogUrls,
    ...categoriaUrls,
    ...tagUrls,
    ...provinciaUrls,
    { url: `${base}/servicios/sistemas-gestion`, changeFrequency: "monthly" as const, priority: 0.8 },
    ...industriaUrls,
    { url: `${base}/conceptos/arquitectura`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/conceptos/gastronomia`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/politica-de-privacidad`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/en`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/en/casos`, lastModified: new Date(latestCaso), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/en/servicios`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/en/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/en/redesign-web`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/en/ux-score`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/en/blog`, lastModified: new Date(latestPostEn), changeFrequency: "weekly", priority: 0.8 },
    ...servicioEnUrls,
    ...casoEnUrls,
    ...blogEnUrls,
    ...categoriaEnUrls,
    ...tagEnUrls,
    { url: `${base}/en/servicios/management-systems`, changeFrequency: "monthly" as const, priority: 0.8 },
    ...industriaEnUrls,
    { url: `${base}/en/conceptos/arquitectura`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/en/conceptos/gastronomia`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/en/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
