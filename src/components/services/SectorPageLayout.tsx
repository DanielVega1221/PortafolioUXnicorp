import {
  Activity,
  Apple,
  BadgeCheck,
  ScanBarcode,
  BedDouble,
  BellRing,
  BookOpen,
  Boxes,
  Building2,
  Calendar,
  Car,
  ShoppingCart,
  Banknote,
  ChartBar,
  Clock,
  ClipboardList,
  Dumbbell,
  FileText,
  Flame,
  FolderKanban,
  Heart,
  House,
  KeyRound,
  Layers,
  MessagesSquare,
  PawPrint,
  Smartphone,
  QrCode,
  Receipt,
  Repeat,
  Ruler,
  Search,
  ShieldCheck,
  Tag,
  Timer,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import JsonLd from "@/components/JsonLd";
import TransitionLink from "@/components/TransitionLink";
import ContactoSection from "@/components/ContactoSection";
import ContactoSectionEN from "@/components/en/ContactoSectionEN";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";
import FaqBlock from "@/components/FaqBlock";
import { INDUSTRIA_FAQS } from "@/app/(es)/servicios/industria-faqs";
import { INDUSTRIA_FAQS_EN } from "@/data/industria-faqs-en";

import type { IconoKey, Sector } from "@/data/sistemas-gestion-types";
import { SECTOR_BY_EN_SLUG, SECTOR_BY_KEY, SECTORES, sectorPath, sectorUrl } from "@/data/sistemas-gestion";

/** Mapa de claves de ícono (data) -> componentes de lucide-react. */
const ICONOS: Record<IconoKey, LucideIcon> = {
  activity: Activity,
  apple: Apple,
  badge: BadgeCheck,
  barcode: ScanBarcode,
  bed: BedDouble,
  bell: BellRing,
  book: BookOpen,
  box: Boxes,
  building: Building2,
  calendar: Calendar,
  car: Car,
  cart: ShoppingCart,
  cash: Banknote,
  chart: ChartBar,
  clock: Clock,
  clipboard: ClipboardList,
  dumbbell: Dumbbell,
  file: FileText,
  flame: Flame,
  folder: FolderKanban,
  heart: Heart,
  house: House,
  key: KeyRound,
  layers: Layers,
  message: MessagesSquare,
  paw: PawPrint,
  phone: Smartphone,
  qr: QrCode,
  receipt: Receipt,
  repeat: Repeat,
  ruler: Ruler,
  search: Search,
  shield: ShieldCheck,
  tag: Tag,
  timer: Timer,
  trending: TrendingUp,
  truck: Truck,
  users: Users,
  wallet: Wallet,
  wrench: Wrench,
};

const LABELS = {
  es: {
    kicker: "Sistema de Gestión",
    breadcrumbLabel: "Ruta de navegación",
    bcInicio: "Inicio",
    bcInicioHref: "/",
    bcServicios: "Servicios",
    bcServiciosHref: "/servicios",
    bcHub: "Sistemas de gestión",
    bcHubHref: "/servicios/sistemas-gestion",
    doloresKicker: "El problema",
    ejemploKicker: "Ejemplo de sistema",
    chipAlcance: "Alcance intermedio",
    modulosLabel: "Módulos del ejemplo",
    rolesLabel: "Quién lo usa en tu negocio",
    adaptacionTitle: "De este ejemplo al sistema de tu negocio",
    arranqueLabel: "Empezá por lo que más te duele",
    procesoKicker: "El proceso",
    procesoTitle: "Cómo lo construimos",
    proceso: [
      {
        num: "02",
        titulo: "Diseño",
        texto:
          "Diseñamos las pantallas pensando en quien las usa todos los días: simples de leer y rápidas de operar, sin capacitación eterna.",
      },
      {
        num: "03",
        titulo: "Desarrollo",
        texto:
          "Construimos el sistema con tecnología moderna y escalable, integrando facturación y las herramientas que ya usás.",
      },
      {
        num: "04",
        titulo: "Lanzamiento",
        texto:
          "Lo dejamos andando en tu operación, entrenamos a tu equipo y te acompañamos los primeros 30 días.",
      },
    ],
    ctaBoton: "Pedir presupuesto",
    otrosLabel: "También ofrecemos",
    todosServicios: "Todos los servicios",
    todosServiciosHref: "/servicios",
    contactoTipo: "Sistema de Gestión",
    faqProps: {},
  },
  en: {
    kicker: "Management System",
    breadcrumbLabel: "Breadcrumb",
    bcInicio: "Home",
    bcInicioHref: "/en",
    bcServicios: "Services",
    bcServiciosHref: "/en/servicios",
    bcHub: "Management Systems",
    bcHubHref: "/en/servicios/management-systems",
    doloresKicker: "The problem",
    ejemploKicker: "Example system",
    chipAlcance: "Mid-level scope",
    modulosLabel: "Modules in this example",
    rolesLabel: "Who uses it in your business",
    adaptacionTitle: "From this example to your business's system",
    arranqueLabel: "Start with what hurts most",
    procesoKicker: "The process",
    procesoTitle: "How we build it",
    proceso: [
      {
        num: "02",
        titulo: "Design",
        texto:
          "We design the screens around whoever uses them every day: easy to read and fast to operate, without endless training.",
      },
      {
        num: "03",
        titulo: "Development",
        texto:
          "We build the system with modern, scalable technology, integrating billing and the tools you already use.",
      },
      {
        num: "04",
        titulo: "Launch",
        texto:
          "We get it running in your operation, train your team and support you for the first 30 days.",
      },
    ],
    ctaBoton: "Request a quote",
    otrosLabel: "Other solutions",
    todosServicios: "All services",
    todosServiciosHref: "/en/servicios",
    contactoTipo: "Management System",
    faqProps: {
      label: "Frequently asked questions",
      title: "Questions we're always asked.",
      description: "Straight answers to the questions we get most about this service.",
    },
  },
} as const;

type Props = {
  locale: "es" | "en";
  /**
   * Clave del rubro: slug ES (clave canónica) para las páginas en español,
   * slug EN para las páginas en inglés.
   */
  sectorKey: string;
};

const chevronSvg = (
  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const arrowSvg = (
  <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M2 5.5h7M6 3l2.5 2.5L6 8" stroke="#9040b0" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function SectorPageLayout({ locale, sectorKey }: Props) {
  const sector: Sector | undefined =
    locale === "es" ? SECTOR_BY_KEY[sectorKey] : SECTOR_BY_EN_SLUG[sectorKey];
  if (!sector) throw new Error(`SectorPageLayout: rubro desconocido "${sectorKey}" (locale ${locale})`);

  const t = locale === "es" ? sector.es : sector.en;
  const labels = LABELS[locale];
  const faqs = locale === "es" ? INDUSTRIA_FAQS[sector.slug] : INDUSTRIA_FAQS_EN[sector.slugEn];
  const otros = SECTORES.filter((s) => s.slug !== sector.slug);

  const pageUrl = sectorUrl(locale, sector);
  const jsonLdId = locale === "es" ? `${sector.slug}-jsonld` : `${sector.slugEn}-en-jsonld`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t.h1,
      description: t.seo.description,
      url: pageUrl,
      provider: { "@type": "Organization", name: "UXnicorp" },
      areaServed: { "@type": "Country", name: "Argentina" },
      category: sector.jsonLdCategory,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: labels.bcInicio, item: `https://uxnicorp.com${labels.bcInicioHref}` },
        { "@type": "ListItem", position: 2, name: labels.bcServicios, item: `https://uxnicorp.com${labels.bcServiciosHref}` },
        { "@type": "ListItem", position: 3, name: labels.bcHub, item: `https://uxnicorp.com${labels.bcHubHref}` },
        { "@type": "ListItem", position: 4, name: t.nombre, item: pageUrl },
      ],
    },
  ];

  const proceso = [
    { num: "01", titulo: locale === "es" ? "Análisis" : "Analysis", texto: t.analisis },
    ...labels.proceso,
  ];

  return (
    <>
      <main
        id="main"
        tabIndex={-1}
        style={{
          background:
            "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff",
          minHeight: "100vh",
        }}
      >
        <JsonLd id={jsonLdId} data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale={locale} />
        </div>

        <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
          {/* Breadcrumb */}
          <nav
            aria-label={labels.breadcrumbLabel}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}
          >
            <TransitionLink href={labels.bcInicioHref} style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
              {labels.bcInicio}
            </TransitionLink>
            {chevronSvg}
            <TransitionLink href={labels.bcServiciosHref} style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
              {labels.bcServicios}
            </TransitionLink>
            {chevronSvg}
            <TransitionLink href={labels.bcHubHref} style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
              {labels.bcHub}
            </TransitionLink>
            {chevronSvg}
            <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>{t.nombre}</span>
          </nav>

          {/* Hero */}
          <div
            style={{
              borderRadius: "1.5rem",
              padding: "2.5rem 2.75rem",
              background: "rgba(224,166,216,0.45)",
              border: "1px solid rgba(255,255,255,0.6)",
              boxShadow: "0 2px 20px rgba(0,0,0,0.05)",
              marginBottom: "2rem",
            }}
          >
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", marginBottom: "0.75rem" }}>
              {labels.kicker}
            </p>
            <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.04em", color: "#111", margin: "0 0 1rem 0", lineHeight: 1.1 }}>
              {t.h1}
            </h1>
            <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#374151", maxWidth: "680px", margin: 0 }}>{t.intro}</p>
          </div>

          {/* Dolores */}
          <div style={{ marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", margin: "0 0 0.75rem 0" }}>
              {labels.doloresKicker}
            </p>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#111", margin: "0 0 1.25rem 0", lineHeight: 1.15 }}>
              {t.doloresLabel}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: "1rem" }}>
              {t.dolores.map((d) => (
                <div
                  key={d.titulo}
                  style={{
                    borderRadius: "1.1rem",
                    padding: "1.4rem 1.5rem",
                    background: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(255,255,255,0.65)",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                  }}
                >
                  <span style={{ display: "block", width: "1.75rem", height: "0.28rem", borderRadius: "999px", background: "#9040b0", opacity: 0.5, marginBottom: "0.85rem" }} />
                  <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "#111", margin: "0 0 0.35rem 0" }}>{d.titulo}</p>
                  <p style={{ fontSize: "0.8rem", lineHeight: 1.65, color: "#4a5568", margin: 0 }}>{d.texto}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ejemplo de sistema: módulos */}
          <div
            style={{
              borderRadius: "1.5rem",
              padding: "2rem 2.25rem",
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.65)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              marginBottom: "1.25rem",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center", marginBottom: "0.9rem" }}>
              <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", margin: 0 }}>
                {labels.ejemploKicker}
              </p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0.3rem 0.75rem",
                  borderRadius: "999px",
                  background: "rgba(144,64,176,0.1)",
                  border: "1px solid rgba(144,64,176,0.25)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "#9040b0",
                  letterSpacing: "0.02em",
                }}
              >
                {labels.chipAlcance}
              </span>
            </div>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#111", margin: "0 0 0.75rem 0", lineHeight: 1.15 }}>
              {t.ejemploNombre}
            </h2>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "#374151", maxWidth: "720px", margin: "0 0 1.5rem 0" }}>{t.ejemploIntro}</p>

            <h3 style={{ fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.01em", color: "#111", margin: "0 0 1rem 0" }}>{labels.modulosLabel}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "1rem" }}>
              {t.modulos.map((m) => {
                const Icono = ICONOS[m.icono];
                return (
                  <div
                    key={m.titulo}
                    style={{
                      borderRadius: "1.1rem",
                      padding: "1.35rem 1.5rem",
                      background: "rgba(255,255,255,0.85)",
                      border: "1px solid rgba(255,255,255,0.9)",
                      boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        width: "2.3rem",
                        height: "2.3rem",
                        borderRadius: "0.7rem",
                        background: "rgba(144,64,176,0.1)",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "0.75rem",
                      }}
                    >
                      <Icono size={18} color="#9040b0" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "#111", margin: "0 0 0.35rem 0" }}>{m.titulo}</p>
                    <p style={{ fontSize: "0.8rem", lineHeight: 1.65, color: "#4a5568", margin: 0 }}>{m.texto}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ejemplo de sistema: roles + flujo */}
          <div
            style={{
              borderRadius: "1.5rem",
              padding: "2rem 2.25rem",
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.65)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              marginBottom: "2rem",
            }}
          >
            <h3 style={{ fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.01em", color: "#111", margin: "0 0 1rem 0" }}>{labels.rolesLabel}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0.75rem", marginBottom: "2rem" }}>
              {t.roles.map((r) => (
                <div
                  key={r.rol}
                  style={{
                    borderRadius: "0.9rem",
                    padding: "1rem 1.15rem",
                    background: "rgba(144,64,176,0.06)",
                    border: "1px solid rgba(144,64,176,0.16)",
                  }}
                >
                  <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#9040b0" }}>{r.rol}</span>
                  <p style={{ fontSize: "0.8rem", lineHeight: 1.6, color: "#4a5568", margin: "0.35rem 0 0 0" }}>{r.texto}</p>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: "1rem", fontWeight: 800, letterSpacing: "-0.01em", color: "#111", margin: "0 0 1rem 0" }}>{t.flujoIntro}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", maxWidth: "640px" }}>
              {t.flujo.map((paso, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span
                    style={{
                      flexShrink: 0,
                      width: "1.9rem",
                      height: "1.9rem",
                      borderRadius: "999px",
                      background: "#9040b0",
                      color: "#fff",
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ fontSize: "0.88rem", lineHeight: 1.5, color: "#374151", fontWeight: 500 }}>{paso}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Del ejemplo al sistema tuyo */}
          <div
            style={{
              borderRadius: "1.5rem",
              padding: "2rem 2.25rem",
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.65)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              marginBottom: "2rem",
            }}
          >
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#111", margin: "0 0 0.75rem 0", lineHeight: 1.15 }}>
              {labels.adaptacionTitle}
            </h2>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "#374151", maxWidth: "720px", margin: "0 0 1.25rem 0" }}>{t.adaptacionIntro}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              {t.variantes.map((v, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: "1.1rem",
                    padding: "1.35rem 1.5rem",
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(255,255,255,0.9)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "#111", margin: "0 0 0.55rem 0" }}>
                    {locale === "es" ? `¿${v.si}?` : v.si}
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                    <span style={{ flexShrink: 0, marginTop: "0.2rem", color: "#9040b0", fontWeight: 800, fontSize: "0.9rem", lineHeight: 1 }}>→</span>
                    <p style={{ fontSize: "0.82rem", lineHeight: 1.65, color: "#4a5568", margin: 0 }}>{v.entonces}</p>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                borderRadius: "1.25rem",
                padding: "1.6rem 1.8rem",
                background: "rgba(144,64,176,0.07)",
                border: "1px solid rgba(144,64,176,0.18)",
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: "2.3rem",
                  height: "2.3rem",
                  borderRadius: "0.7rem",
                  background: "rgba(144,64,176,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap size={18} color="#9040b0" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <p style={{ fontSize: "0.68rem", fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "#9040b0", margin: "0 0 0.4rem 0" }}>
                  {labels.arranqueLabel}
                </p>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "#374151", margin: 0 }}>{t.arranque}</p>
              </div>
            </div>
          </div>

          {/* Proceso */}
          <div style={{ marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", margin: "0 0 0.75rem 0" }}>
              {labels.procesoKicker}
            </p>
            <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.9rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#111", margin: "0 0 1.25rem 0", lineHeight: 1.15 }}>
              {labels.procesoTitle}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "1rem" }}>
              {proceso.map((e) => (
                <div
                  key={e.num}
                  style={{
                    borderRadius: "1.25rem",
                    padding: "1.5rem",
                    background: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(255,255,255,0.65)",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                  }}
                >
                  <span style={{ fontSize: "0.6rem", fontWeight: 800, color: "#9040b0", letterSpacing: "0.04em" }}>{e.num}</span>
                  <p style={{ fontWeight: 700, fontSize: "0.875rem", color: "#111", margin: "0.5rem 0 0.3rem 0" }}>{e.titulo}</p>
                  <p style={{ fontSize: "0.8rem", lineHeight: 1.6, color: "#4a5568", margin: 0 }}>{e.texto}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            style={{
              borderRadius: "1.5rem",
              padding: "2rem 2.25rem",
              background: "linear-gradient(135deg, #9040b0 0%, #E0A6D8 100%)",
              boxShadow: "0 8px 40px rgba(144,64,176,0.22)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
              marginBottom: "2.5rem",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#fff", margin: "0 0 0.3rem 0", letterSpacing: "-0.03em" }}>{t.ctaTitulo}</h2>
              <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.85)", margin: 0 }}>{t.ctaTexto}</p>
            </div>
            <TransitionLink
              href="#contacto"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.7rem 1.5rem",
                borderRadius: "0.875rem",
                background: "#fff",
                color: "#9040b0",
                fontWeight: 700,
                fontSize: "0.875rem",
                textDecoration: "none",
                whiteSpace: "nowrap",
                boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
              }}
            >
              {labels.ctaBoton}
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </TransitionLink>
          </div>

          {/* Otros rubros */}
          <div style={{ marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b7280", marginBottom: "0.875rem" }}>
              {labels.otrosLabel}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {otros.map((s) => (
                <TransitionLink
                  key={s.slug}
                  href={sectorPath(locale, s)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.55rem 1.1rem",
                    borderRadius: "0.75rem",
                    background: "rgba(224,166,216,0.45)",
                    border: "1px solid rgba(255,255,255,0.65)",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: "#111",
                    textDecoration: "none",
                  }}
                >
                  {locale === "es" ? s.es.nombre : s.en.nombre}
                  {arrowSvg}
                </TransitionLink>
              ))}
              <TransitionLink
                href={labels.todosServiciosHref}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.55rem 1.1rem",
                  borderRadius: "0.75rem",
                  background: "rgba(255,255,255,0.5)",
                  border: "1px solid rgba(255,255,255,0.65)",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "#111",
                  textDecoration: "none",
                }}
              >
                {labels.todosServicios}
                {arrowSvg}
              </TransitionLink>
            </div>
          </div>

          {/* FAQ */}
          <FaqBlock items={faqs} accent="#9040b0" {...labels.faqProps} />

          {/* Disclaimer */}
          <p className="mt-8 text-[0.75rem] text-gray-500">{t.disclaimer}</p>
        </div>

        {locale === "es" ? (
          <ContactoSection context={{ tipo: labels.contactoTipo, mensaje: t.contactoMensaje }} />
        ) : (
          <ContactoSectionEN context={{ tipo: labels.contactoTipo, mensaje: t.contactoMensaje }} />
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
