import TransitionLink from "@/components/TransitionLink";

type Locale = "es" | "en";

type BlogFooterCtaProps = {
  locale: Locale;
  /** Category label as stored on the post (`category` for ES, `category` EN). */
  category?: string;
};

/**
 * Cierre de conversión para artículos del blog.
 *
 * Reusa el patrón `brand-cta-card` de servicios y casos para que el blog deje
 * de ser un callejón sin salida: quien llega desde Google se encuentra, al
 * terminar de leer, con un siguiente paso concreto. El copy cambia según la
 * categoría para que sea relevante a lo que la persona acaba de leer, sin
 * prometer resultados ni inventar datos.
 */
const contentByLocale = {
  es: {
    fallback: {
      title: "¿Esto te suena a lo que necesita tu negocio?",
      description: "Contanos qué tenés en mente y lo pensamos juntos, sin compromiso.",
      buttonLabel: "Hablemos",
    },
    byCategory: {
      Precios: {
        title: "¿Querés un número para tu caso?",
        description: "Los rangos del artículo son orientativos. Contanos tu proyecto y te lo acotamos.",
        buttonLabel: "Pedir presupuesto",
      },
      "Casos reales": {
        title: "¿Tenés un problema parecido?",
        description: "Contanos tu situación y vemos cómo lo encararíamos.",
        buttonLabel: "Hablemos",
      },
      Comparativas: {
        title: "¿No sabés cuál te conviene?",
        description: "Contanos qué necesitás y te ayudamos a decidir con criterio.",
        buttonLabel: "Consultar",
      },
      "Sistemas de gestión": {
        title: "¿Tu negocio necesita un sistema?",
        description: "Contanos cómo trabajás hoy y evaluamos si conviene a medida.",
        buttonLabel: "Hablemos",
      },
    },
    guarantee: "Primera reunión sin costo ni compromiso",
  },
  en: {
    fallback: {
      title: "Does this sound like what your business needs?",
      description: "Tell us what you have in mind and we'll think it through together, no strings attached.",
      buttonLabel: "Let's talk",
    },
    byCategory: {
      Pricing: {
        title: "Want a number for your case?",
        description: "The ranges in the article are indicative. Tell us about your project and we'll narrow it down.",
        buttonLabel: "Request a quote",
      },
      "Case studies": {
        title: "Got a similar problem?",
        description: "Tell us your situation and we'll see how we'd approach it.",
        buttonLabel: "Let's talk",
      },
      Comparisons: {
        title: "Not sure which one fits?",
        description: "Tell us what you need and we'll help you decide with clear criteria.",
        buttonLabel: "Get in touch",
      },
      "Management systems": {
        title: "Does your business need a system?",
        description: "Tell us how you work today and we'll assess whether custom makes sense.",
        buttonLabel: "Let's talk",
      },
    },
    guarantee: "First meeting — no cost, no commitment",
  },
} as const;

export default function BlogFooterCta({ locale, category }: BlogFooterCtaProps) {
  const content = contentByLocale[locale];
  const byCategory = content.byCategory as Record<
    string,
    { title: string; description: string; buttonLabel: string }
  >;
  const cta = (category && byCategory[category]) || content.fallback;
  const href = locale === "en" ? "/en#contacto" : "/#contacto";

  return (
    <div className="brand-cta-card mt-12">
      <div>
        <h2 className="brand-cta-card__title">{cta.title}</h2>
        <p className="brand-cta-card__desc">{cta.description}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem" }}>
        <TransitionLink href={href} className="brand-cta-card__btn">
          {cta.buttonLabel}
          <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M2 6.5h9M8 3.5l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </TransitionLink>
        <p style={{ display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.72rem", color: "rgba(255,255,255,0.75)", margin: 0 }}>
          <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M5.5 1L2 3v3c0 2.2 1.5 3.8 3.5 4.4C7.5 9.8 9 8.2 9 6V3L5.5 1z" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.75)" strokeWidth="0.9" strokeLinejoin="round" />
            <path d="M3.8 5.5l1.2 1.2 2.2-2" stroke="rgba(255,255,255,0.9)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {content.guarantee}
        </p>
      </div>
    </div>
  );
}
