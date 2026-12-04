/**
 * Tipos del contenido por rubro para las páginas de sistemas de gestión.
 *
 * Cada página de rubro vende un sistema de ejemplo de complejidad intermedia
 * (dolores concretos -> módulos -> roles -> flujo -> variantes) y deja
 * explícito que el sistema real se especializa según cada negocio y cliente.
 */

/** Claves de íconos disponibles para los módulos (mapeadas a lucide-react). */
export type IconoKey =
  | "activity"
  | "apple"
  | "badge"
  | "barcode"
  | "bed"
  | "bell"
  | "book"
  | "box"
  | "building"
  | "calendar"
  | "car"
  | "cart"
  | "cash"
  | "chart"
  | "clock"
  | "clipboard"
  | "dumbbell"
  | "file"
  | "flame"
  | "folder"
  | "heart"
  | "house"
  | "key"
  | "layers"
  | "message"
  | "paw"
  | "phone"
  | "qr"
  | "receipt"
  | "repeat"
  | "ruler"
  | "search"
  | "shield"
  | "tag"
  | "timer"
  | "trending"
  | "truck"
  | "users"
  | "wallet"
  | "wrench";

export type SectorDolor = {
  /** Dolor puntual del rubro, en una frase (ej: "La comanda viaja en papel"). */
  titulo: string;
  /** El escenario concreto que lo hace reconocible para el dueño del negocio. */
  texto: string;
};

export type SectorModulo = {
  /** Nombre del módulo del sistema de ejemplo. */
  titulo: string;
  /** Qué hace, en el día a día de ese rubro. */
  texto: string;
  icono: IconoKey;
};

export type SectorRol = {
  /** Rol del rubro (ej: "Mozo", "Cocina", "Encargado"). */
  rol: string;
  /** Qué hace con el sistema. */
  texto: string;
};

export type SectorVariante = {
  /** Pregunta que dispara la variante (sin signos: "Tenés delivery propio"). */
  si: string;
  /** Qué se agrega o cambia en el sistema. */
  entonces: string;
};

export type SectorTexts = {
  /** Nombre del rubro en display (breadcrumb, links, CTA). */
  nombre: string;
  /** H1 de la página. */
  h1: string;
  /** Párrafo del hero: presenta el ejemplo y el marco "después lo adaptamos". */
  intro: string;
  seo: {
    title: string;
    description: string;
  };
  /** H2 de la sección de dolores (personalizado por rubro). */
  doloresLabel: string;
  dolores: SectorDolor[];
  /** Nombre evocador del sistema de ejemplo (H2 de la sección estrella). */
  ejemploNombre: string;
  /** Encuadre: es un ejemplo de alcance intermedio, punto de partida adaptable. */
  ejemploIntro: string;
  modulos: SectorModulo[];
  roles: SectorRol[];
  /** H3 de la sección de flujo (personalizado por rubro). */
  flujoIntro: string;
  flujo: string[];
  adaptacionIntro: string;
  variantes: SectorVariante[];
  /** Nota "arrancá por lo que más te duele" (cierre de adaptación). */
  arranque: string;
  /** Paso 01 (Análisis) del proceso, específico del rubro. */
  analisis: string;
  ctaTitulo: string;
  ctaTexto: string;
  /** Mensaje pre-cargado en el formulario de contacto. */
  contactoMensaje: string;
  disclaimer: string;
};

export type Sector = {
  /** Slug en español (clave canónica y URL ES). */
  slug: string;
  /** Slug en inglés (URL EN). */
  slugEn: string;
  /** Categoría para el JSON-LD Service (en inglés, como el resto del sitio). */
  jsonLdCategory: string;
  es: SectorTexts;
  en: SectorTexts;
};
