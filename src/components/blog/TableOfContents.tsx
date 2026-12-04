import { slugifyHeading } from "@/lib/slugify";

export type TocItem = { id: string; text: string };

/** Builds the anchor list from the post's H2 sections. */
export function buildToc(headings: string[]): TocItem[] {
  const seen = new Map<string, number>();
  return headings
    .filter((h) => h.trim().length > 0)
    .map((text) => {
      const base = slugifyHeading(text) || "seccion";
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      return { id: count === 0 ? base : `${base}-${count}`, text };
    });
}

/**
 * "On this page" jump list for long posts. Rendered only for posts with enough
 * sections to actually need one, so short notes stay clean.
 */
export default function TableOfContents({
  items,
  locale,
}: {
  items: TocItem[];
  locale: "es" | "en";
}) {
  if (items.length < 4) return null;

  return (
    <nav
      aria-label={locale === "en" ? "On this page" : "En esta página"}
      style={{
        borderRadius: "1rem",
        padding: "1.1rem 1.4rem",
        marginBottom: "1.5rem",
        background: "rgba(255,255,255,0.5)",
        border: "1px solid rgba(255,255,255,0.65)",
      }}
    >
      <p
        style={{
          fontSize: "0.65rem",
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#974c67",
          margin: "0 0 0.6rem 0",
        }}
      >
        {locale === "en" ? "On this page" : "En esta página"}
      </p>
      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
          counterReset: "toc",
        }}
      >
        {items.map((item, i) => (
          <li key={item.id} style={{ fontSize: "0.87rem", lineHeight: 1.5 }}>
            <a
              href={`#${item.id}`}
              style={{ color: "#374151", textDecoration: "none", fontWeight: 500 }}
            >
              <span style={{ color: "#974c67", fontWeight: 700 }}>{i + 1}. </span>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
