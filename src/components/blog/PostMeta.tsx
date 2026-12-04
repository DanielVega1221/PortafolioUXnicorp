import type { BlogPost } from "@/app/(es)/blog/data";

/**
 * Blog post byline shown under the H1 (ES and EN). Surfaces the E-E-A-T signals
 * that already live in the post data: author, publish/update dates and an
 * estimated reading time.
 *
 * The author is plain text on purpose: there is no dedicated author page.
 */
function readingMinutes(post: BlogPost): number {
  const text = post.sections
    .map((section) => [section.content, ...(section.items ?? [])].filter(Boolean).join(" "))
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default function PostMeta({ post, locale }: { post: BlogPost; locale: "es" | "en" }) {
  const isEn = locale === "en";
  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(isEn ? "en-US" : "es-AR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  const showUpdated = Boolean(post.dateModified) && post.dateModified !== post.datePublished;

  return (
    <div
      style={{
        display: "flex",
        gap: "0.75rem",
        alignItems: "center",
        flexWrap: "wrap",
        marginBottom: "0.5rem",
        fontSize: "0.88rem",
      }}
    >
      <span style={{ fontWeight: 600, color: "#111" }}>{post.author}</span>
      <span style={{ color: "#6b7280" }}>
        {isEn ? "Published" : "Publicado"}: {formatDate(post.datePublished)}
      </span>
      {showUpdated && (
        <span style={{ color: "#6b7280" }}>
          {isEn ? "Updated" : "Actualizado"}: {formatDate(post.dateModified)}
        </span>
      )}
      <span style={{ color: "#6b7280" }}>
        {readingMinutes(post)} {isEn ? "min read" : "min de lectura"}
      </span>
    </div>
  );
}
