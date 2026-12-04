import Image from "next/image";
import TransitionLink from "@/components/TransitionLink";
import TagPills from "@/components/blog/TagPills";
import type { BlogPost } from "@/app/(es)/blog/data";
import { getBlogCover } from "@/app/_shared/blog/covers";

/**
 * Blog list card. Shared between the blog index, the category hubs and the
 * post pages, so the markup and the internal-link shape stay identical.
 * `base` is `/blog` or `/en/blog`.
 *
 * The card is a plain container and the link wraps the main content only, so
 * the tag pills can be links too without nesting anchors (which is invalid HTML
 * and breaks hydration).
 */
export default function BlogCard({ post, base }: { post: BlogPost; base: string }) {
  const locale = base.startsWith("/en") ? "en" : "es";
  const cover = getBlogCover(post.slug) ?? post.ogImage;

  return (
    <div
      style={{
        borderRadius: "1.25rem",
        padding: "1.75rem 2rem",
        background: "rgba(255,255,255,0.5)",
        border: "1px solid rgba(255,255,255,0.65)",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
      }}
    >
      <TransitionLink
        href={`${base}/${post.slug}`}
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        {cover && (
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: "0.9rem",
              overflow: "hidden",
              marginBottom: "1.15rem",
              background: "rgba(151,76,103,0.08)",
            }}
          >
            <Image
              src={cover}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 760px"
              style={{ objectFit: "cover" }}
            />
          </div>
        )}
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", marginBottom: "0.75rem" }}>
          <span style={{ fontSize: "0.69rem", fontWeight: 700, color: "#974c67", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {post.category}
          </span>
          <span style={{ fontSize: "0.69rem", fontWeight: 600, color: "#6b7280" }}>
            {new Date(post.datePublished).toLocaleDateString(locale === "en" ? "en-US" : "es-AR", { year: "numeric", month: "long", day: "numeric" })}
          </span>
        </div>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#111", margin: "0 0 0.5rem 0", letterSpacing: "-0.03em", lineHeight: 1.3 }}>
          {post.title}
        </h2>
        <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#4a5568", margin: 0 }}>
          {post.description}
        </p>
      </TransitionLink>
      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginTop: "0.9rem" }}>
        <TagPills tags={post.tags} locale={locale} variant="card" />
      </div>
    </div>
  );
}
