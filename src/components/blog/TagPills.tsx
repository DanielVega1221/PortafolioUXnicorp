import TransitionLink from "@/components/TransitionLink";
import { archivedTagHref, tagLabel } from "@/app/_shared/blog/tags";

/**
 * Tag pills for the blog (post header + listing cards). Tags that map to an
 * archive page render as links; the rest stay as plain, non-clickable pills so
 * we never show a hover/affordance that leads nowhere.
 */
export default function TagPills({
  tags,
  locale,
  variant = "post",
}: {
  tags: string[];
  locale: "es" | "en";
  variant?: "post" | "card";
}) {
  const isPost = variant === "post";

  return (
    <>
      {tags.map((tag) => {
        const label = tagLabel(tag, locale);
        const href = archivedTagHref(tag, locale);
        const style: React.CSSProperties = isPost
          ? {
              fontSize: "0.69rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              padding: "0.25rem 0.7rem",
              borderRadius: "99px",
              background: "rgba(243,122,166,0.1)",
              color: "#974c67",
              textDecoration: "none",
            }
          : {
              fontSize: "0.69rem",
              fontWeight: 600,
              padding: "0.2rem 0.6rem",
              borderRadius: "99px",
              background: "rgba(243,122,166,0.1)",
              color: "#974c67",
              textDecoration: "none",
            };

        return href ? (
          <TransitionLink key={tag} href={href} style={style}>
            {label}
          </TransitionLink>
        ) : (
          <span key={tag} style={style}>
            {label}
          </span>
        );
      })}
    </>
  );
}
