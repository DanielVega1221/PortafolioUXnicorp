import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import TransitionLink from "@/components/TransitionLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOG_POSTS_EN, getPostEN } from "../data";
import { getBlogCover } from "@/app/_shared/blog/covers";
import { categoriaSlug } from "@/app/_shared/blog/categorias";
import { truncate } from "@/lib/truncate";
import { slugifyHeading } from "@/lib/slugify";
import { renderInlineLinks } from "@/components/blog/InlineLinks";
import PostMeta from "@/components/blog/PostMeta";
import TagPills from "@/components/blog/TagPills";
import TableOfContents, { buildToc } from "@/components/blog/TableOfContents";
import AuthorBio from "@/components/blog/AuthorBio";
import BlogFooterCta from "@/components/blog/BlogFooterCta";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";
import type { BlogSection } from "@/app/(es)/blog/data";

export function generateStaticParams() {
  return BLOG_POSTS_EN.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostEN(slug);
  if (!post) return { robots: { index: false, follow: false } };
  const canonicalUrl = `https://uxnicorp.com/en/blog/${slug}`;
  return {
    title: post.metaTitle ?? post.title,
    description: truncate(post.summary, 157),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        es: `https://uxnicorp.com/blog/${slug}`,
        en: canonicalUrl,
        "x-default": `https://uxnicorp.com/blog/${slug}`,
      },
    },
    openGraph: {
      title: `${post.metaTitle ?? post.title} | UXnicorp`,
      description: post.description,
      url: canonicalUrl,
      type: "article",
      locale: "en_US",
      siteName: "UXnicorp",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.metaTitle ?? post.title} | UXnicorp`,
      description: post.description,
    },
  };
}

export default async function BlogPostPageEN({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostEN(slug);
  if (!post) notFound();

  const related = BLOG_POSTS_EN.filter(
    (p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t))
  ).slice(0, 3);

  const tocItems = buildToc(
    post.sections.filter((s) => s.type === "heading" && s.content).map((s) => s.content as string)
  );
  const headingIds = post.sections.map((s) =>
    s.type === "heading" && s.content ? slugifyHeading(s.content) : undefined
  );

  const canonicalUrl = `https://uxnicorp.com/en/blog/${slug}`;

  const coverImage = getBlogCover(post.slug) ?? post.ogImage;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
      headline: post.title,
      description: post.description,
      image: {
        "@type": "ImageObject",
        url: coverImage
          ? coverImage.startsWith("http")
            ? coverImage
            : `https://uxnicorp.com${coverImage}`
          : "https://uxnicorp.com/og-image.jpg",
      },
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      author: { "@id": "https://uxnicorp.com/#gonzalo", name: post.author },
      publisher: {
        "@type": "Organization",
        name: "UXnicorp",
        logo: {
          "@type": "ImageObject",
          url: "https://uxnicorp.com/brand/logo.png",
          width: 759,
          height: 840,
        },
      },
      url: canonicalUrl,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://uxnicorp.com/en" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://uxnicorp.com/en/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
      ],
    },
  ];

  return (
    <>
      <main id="main" tabIndex={-1}
        style={{
          background:
            "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff",
          minHeight: "100vh",
        }}
      >
        <JsonLd id={`blog-en-jsonld-${post.slug}`} data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale="en" />
        </div>
        <div className="mx-auto max-w-[860px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
          <nav aria-label="Breadcrumb" style={{ marginBottom: "2.5rem" }}>
            <ol style={{ display: "flex", alignItems: "center", gap: "0.5rem", listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <TransitionLink href="/en" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
                  Home
                </TransitionLink>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <TransitionLink href="/en/blog" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
                  Blog
                </TransitionLink>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </li>
              <li>
                <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>{post.title}</span>
              </li>
            </ol>
          </nav>

          <article>
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center", marginBottom: "1rem" }}>
                <TransitionLink
                  href={`/en/blog/category/${categoriaSlug(post.category)}`}
                  style={{
                    fontSize: "0.69rem",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    padding: "0.25rem 0.7rem",
                    borderRadius: "99px",
                    background: "#F37AA6",
                    color: "#111",
                    textDecoration: "none",
                  }}
                >
                  {post.category}
                </TransitionLink>
                <TagPills tags={post.tags} locale="en" />
              </div>
              <h1
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "#111",
                  margin: "0 0 0.5rem 0",
                  lineHeight: 1.1,
                }}
              >
                {post.title}
              </h1>
              <PostMeta post={post} locale="en" />
              <div
                style={{
                  marginTop: "1.25rem",
                  borderRadius: "1rem",
                  padding: "1.1rem 1.4rem",
                  background: "rgba(243,122,166,0.07)",
                  border: "1px solid rgba(243,122,166,0.18)",
                }}
              >
                <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#974c67", margin: "0 0 0.35rem 0" }}>
                  Short answer
                </p>
                <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "#374151", margin: 0 }}>
                  {post.summary}
                </p>
              </div>
            </div>

            {coverImage && (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  marginBottom: "2rem",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                  background: "rgba(151,76,103,0.08)",
                }}
              >
                <Image
                  src={coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 860px"
                  priority
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}

            <TableOfContents items={tocItems} locale="en" />

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2rem" }}>
              {post.sections.map((section, i) => (
                <BlogSection
                  key={i}
                  section={section}
                  id={headingIds[i]}
                  ctaHref={post.ctaHref}
                  ctaLabel={post.ctaLabel}
                />
              ))}
            </div>

            {post.secondaryCta && (
              <div
                style={{
                  borderRadius: "1rem",
                  padding: "1.25rem 1.6rem",
                  marginBottom: "2rem",
                  background: "rgba(255,255,255,0.5)",
                  border: "1px solid rgba(255,255,255,0.65)",
                }}
              >
                <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "#4a5568", margin: "0 0 0.6rem 0" }}>
                  {post.secondaryCta.text}
                </p>
                <TransitionLink
                  href={post.secondaryCta.href}
                  style={{ fontSize: "0.84rem", fontWeight: 700, color: "#974c67", textDecoration: "none" }}
                >
                  {post.secondaryCta.label}
                </TransitionLink>
              </div>
            )}

            <BlogFooterCta locale="en" category={post.category} />

            <AuthorBio locale="en" />

            {related.length > 0 && (
              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b7280", marginBottom: "0.875rem" }}>
                  Related articles
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  {related.map((r) => (
                    <TransitionLink
                      key={r.slug}
                      href={`/en/blog/${r.slug}`}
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
                      {r.title}
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                        <path d="M2 5.5h7M6 3l2.5 2.5L6 8" stroke="#F37AA6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </TransitionLink>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </main>
      <Footer locale="en" />
    </>
  );
}

function BlogSection({ section, id, ctaHref, ctaLabel }: { section: BlogSection; id?: string; ctaHref: string; ctaLabel: string }) {
  switch (section.type) {
    case "heading":
      return (
        <h2 id={id} style={{ fontSize: "1.25rem", fontWeight: 800, color: "#111", margin: "0.5rem 0 0 0", letterSpacing: "-0.03em" }}>
          {section.content}
        </h2>
      );
    case "text":
      return (
        <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "#374151", margin: 0 }}>
          {renderInlineLinks(section.content)}
        </p>
      );
    case "list":
      return (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {section.items?.map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", fontSize: "0.93rem", color: "#374151", lineHeight: 1.7 }}>
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: "0.15rem" }}>
                <circle cx="7.5" cy="7.5" r="6.5" fill="#F37AA6" fillOpacity="0.15" />
                <path d="M4.75 7.5l2 2L10.25 5.5" stroke="#F37AA6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <div style={{ borderRadius: "1rem", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          <Image
            src={section.src!}
            alt={section.alt || ""}
            width={860}
            height={450}
            sizes="(max-width: 1024px) 100vw, 860px"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      );
    case "cta":
      return (
        <div
          style={{
            borderRadius: "1rem",
            padding: "1.5rem 2rem",
            background: "rgba(243,122,166,0.08)",
            border: "1px solid rgba(243,122,166,0.15)",
          }}
        >
          <p style={{ fontSize: "0.93rem", lineHeight: 1.7, color: "#374151", margin: "0 0 0.75rem 0" }}>
            {section.content}
          </p>
          <TransitionLink
            href={ctaHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.84rem",
              fontWeight: 700,
              color: "#974c67",
              textDecoration: "none",
            }}
          >
            {ctaLabel}
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
              <path d="M2 5.5h7M6 3l2.5 2.5L6 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </TransitionLink>
        </div>
      );
    default:
      return null;
  }
}