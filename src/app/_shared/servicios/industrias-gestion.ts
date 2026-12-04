/**
 * ES <-> EN pairing for the management-systems industry pages.
 *
 * Single source of truth for two consumers:
 * - `LanguageToggle` builds the language-switch hrefs from it.
 * - `sitemap.ts` emits both language versions without a second hardcoded list.
 *
 * Adding a new industry means adding one line here plus its two pages.
 */
export const INDUSTRIAS_GESTION = [
  { es: "restaurantes", en: "restaurants" },
  { es: "construccion", en: "construction" },
  { es: "clinicas", en: "clinics" },
  { es: "inmobiliarias", en: "real-estate" },
  { es: "gimnasios", en: "gyms" },
  { es: "veterinarias", en: "veterinary" },
  { es: "talleres", en: "auto-repair" },
  { es: "dentistas", en: "dental" },
  { es: "hoteles", en: "hotels" },
  { es: "nutricionistas", en: "nutritionists" },
  { es: "estudios-juridicos", en: "law-firms" },
  { es: "ferreterias", en: "hardware-stores" },
  { es: "concesionarias", en: "car-dealerships" },
] as const;
