import type { Metadata } from "next";
import { CONTENIDO_ES } from "./sistemas-gestion-es";
import { CONTENIDO_EN } from "./sistemas-gestion-en";
import type { Sector } from "./sistemas-gestion-types";

/**
 * Combinación de contenido ES/EN + slugs y datos técnicos por rubro.
 *
 * La clave canónica de cada rubro es su slug en español; las páginas EN
 * se resuelven por `slugEn` a través de `SECTOR_BY_EN_SLUG`.
 */

const BASE_URL = "https://uxnicorp.com";
const ES_BASE = `${BASE_URL}/servicios/sistemas-gestion`;
const EN_BASE = `${BASE_URL}/en/servicios/management-systems`;

type SectorDef = {
  slug: string;
  slugEn: string;
  jsonLdCategory: string;
};

const SECTOR_DEFS: SectorDef[] = [
  { slug: "restaurantes", slugEn: "restaurants", jsonLdCategory: "Restaurant Management Software" },
  { slug: "construccion", slugEn: "construction", jsonLdCategory: "Construction Management Software" },
  { slug: "clinicas", slugEn: "clinics", jsonLdCategory: "Clinic Management Software" },
  { slug: "dentistas", slugEn: "dental", jsonLdCategory: "Dental Practice Management Software" },
  { slug: "veterinarias", slugEn: "veterinary", jsonLdCategory: "Veterinary Practice Management Software" },
  { slug: "nutricionistas", slugEn: "nutritionists", jsonLdCategory: "Nutrition Practice Management Software" },
  { slug: "gimnasios", slugEn: "gyms", jsonLdCategory: "Gym Management Software" },
  { slug: "talleres", slugEn: "auto-repair", jsonLdCategory: "Auto Repair Shop Management Software" },
  { slug: "ferreterias", slugEn: "hardware-stores", jsonLdCategory: "Retail Inventory Management Software" },
  { slug: "inmobiliarias", slugEn: "real-estate", jsonLdCategory: "Real Estate Management Software" },
  { slug: "concesionarias", slugEn: "car-dealerships", jsonLdCategory: "Dealership Management Software" },
  { slug: "hoteles", slugEn: "hotels", jsonLdCategory: "Hotel Management Software" },
  { slug: "estudios-juridicos", slugEn: "law-firms", jsonLdCategory: "Law Practice Management Software" },
];

export const SECTORES: Sector[] = SECTOR_DEFS.map((def) => ({
  ...def,
  es: CONTENIDO_ES[def.slug],
  en: CONTENIDO_EN[def.slug],
}));

export const SECTOR_BY_KEY: Record<string, Sector> = Object.fromEntries(
  SECTORES.map((s) => [s.slug, s])
);

export const SECTOR_BY_EN_SLUG: Record<string, Sector> = Object.fromEntries(
  SECTORES.map((s) => [s.slugEn, s])
);

export function getSector(locale: "es" | "en", key: string): Sector | undefined {
  return locale === "es" ? SECTOR_BY_KEY[key] : SECTOR_BY_EN_SLUG[key];
}

/** URL absoluta de la página del rubro en el idioma dado. */
export function sectorUrl(locale: "es" | "en", sector: Sector): string {
  return locale === "es" ? `${ES_BASE}/${sector.slug}` : `${EN_BASE}/${sector.slugEn}`;
}

/** Path interno (para links) de la página del rubro en el idioma dado. */
export function sectorPath(locale: "es" | "en", sector: Sector): string {
  return locale === "es"
    ? `/servicios/sistemas-gestion/${sector.slug}`
    : `/en/servicios/management-systems/${sector.slugEn}`;
}

/**
 * Metadata por página de rubro, replicando el patrón del resto del sitio:
 * ES: canonical = URL ES, x-default = ES.
 * EN: canonical = URL EN, x-default = URL ES.
 */
export function sectorMetadata(locale: "es" | "en", key: string): Metadata {
  const sector = getSector(locale, key);
  if (!sector) throw new Error(`sectorMetadata: rubro desconocido "${key}" (locale ${locale})`);

  const texts = locale === "es" ? sector.es : sector.en;
  const urlEs = `${ES_BASE}/${sector.slug}`;
  const urlEn = `${EN_BASE}/${sector.slugEn}`;
  const canonical = locale === "es" ? urlEs : urlEn;
  const ogTitle = `${texts.seo.title} | UXnicorp`;

  return {
    title: texts.seo.title,
    description: texts.seo.description,
    alternates: {
      canonical,
      languages: {
        es: urlEs,
        en: urlEn,
        "x-default": urlEs,
      },
    },
    openGraph: {
      title: ogTitle,
      description: texts.seo.description,
      url: canonical,
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
      siteName: "UXnicorp",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: texts.seo.description,
    },
  };
}
