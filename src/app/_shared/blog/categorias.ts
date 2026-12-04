/**
 * Blog categories.
 *
 * The category name lives on each post (`category`). These hubs turn those
 * labels into real, crawlable URLs, so we keep the ES/EN pairing (and a short
 * blurb, honest to what each article covers) explicit here instead of trying to
 * translate slugs automatically.
 */
export const CATEGORIAS = [
  {
    es: "Precios",
    en: "Pricing",
    h1Es: "Precios de webs y sistemas en Argentina",
    h1En: "Website and system pricing in Argentina",
    descripcionEs:
      "Cuánto cuesta una web, un rediseño, una tienda online o un sistema de gestión en Argentina, con rangos y criterios reales.",
    descripcionEn:
      "What a website, a website redesign, an online store or a management system costs in Argentina, with real ranges and criteria.",
  },
  {
    es: "Casos reales",
    en: "Case studies",
    h1Es: "Casos reales: entender antes de construir",
    h1En: "Real cases: understanding before building",
    descripcionEs:
      "Decisiones y aprendizajes detrás de proyectos y casos reales de clientes.",
    descripcionEn:
      "Decisions and lessons behind real client projects and case studies: what worked, what we would change and why.",
  },
  {
    es: "Comparativas",
    en: "Comparisons",
    h1Es: "Comparativas para decidir con criterio",
    h1En: "Comparisons to decide with confidence",
    descripcionEs:
      "Comparativas entre plataformas, tipos de sitio y opciones de desarrollo.",
    descripcionEn:
      "Comparisons between platforms, types of websites and development options.",
  },
  {
    es: "Sistemas de gestión",
    en: "Management systems",
    h1Es: "Sistemas de gestión a medida",
    h1En: "Custom management systems",
    descripcionEs:
      "Guías sobre software a medida, ERP y sistemas de gestión para pymes: cuándo conviene, qué mirar y cómo elegir.",
    descripcionEn:
      "Guides on custom software, ERP and management systems for SMEs: when they pay off, what to look for and how to choose.",
  },
] as const;

export type CategoriaES = (typeof CATEGORIAS)[number]["es"];
export type CategoriaEN = (typeof CATEGORIAS)[number]["en"];

/** Deterministic slug for a category label ("Sistemas de gestión" -> "sistemas-de-gestion"). */
export function categoriaSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoriaPairByEs(es: string) {
  return CATEGORIAS.find((c) => c.es === es);
}

export function getCategoriaPairByEn(en: string) {
  return CATEGORIAS.find((c) => c.en === en);
}

export function getCategoriaPairByEsSlug(slug: string) {
  return CATEGORIAS.find((c) => categoriaSlug(c.es) === slug);
}

export function getCategoriaPairByEnSlug(slug: string) {
  return CATEGORIAS.find((c) => categoriaSlug(c.en) === slug);
}
