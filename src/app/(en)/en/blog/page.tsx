import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import TransitionLink from "@/components/TransitionLink";
import { BLOG_POSTS_EN, getCategoriasConPostsEN } from "./data";
import { categoriaSlug } from "@/app/_shared/blog/categorias";
import BlogCard from "@/components/blog/BlogCard";
import BlogFooterCta from "@/components/blog/BlogFooterCta";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Web development and UX blog",
  description:
    "Articles about web development, SEO, UX and digital strategy for businesses in Argentina. No fluff, backed by real project data.",
  alternates: {
    canonical: "https://uxnicorp.com/en/blog",
    languages: {
      es: "https://uxnicorp.com/blog",
      en: "https://uxnicorp.com/en/blog",
      "x-default": "https://uxnicorp.com/blog",
    },
  },
  openGraph: {
    title: "Web development and UX blog | UXnicorp",
    description:
      "Articles about web development, SEO, UX and digital strategy. No fluff, backed by real project data from Argentina.",
    url: "https://uxnicorp.com/en/blog",
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web development and UX blog | UXnicorp",
    description:
      "Articles about web development, SEO, UX and digital strategy. No fluff, backed by real project data.",
  },
};

export default function BlogPageEN() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Web development blog — UXnicorp",
    description:
      "Articles about web development, SEO, UX and digital strategy for businesses in Argentina.",
    url: "https://uxnicorp.com/en/blog",
    numberOfItems: BLOG_POSTS_EN.length,
    itemListElement: BLOG_POSTS_EN.map((post, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "BlogPosting",
        name: post.title,
        description: post.description,
        url: `https://uxnicorp.com/en/blog/${post.slug}`,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        author: { "@type": "Person", name: post.author },
      },
    })),
  };

  return (
    <>
      <main id="main" tabIndex={-1}
        style={{
          background:
            "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff",
          minHeight: "100vh",
        }}
      >
        <JsonLd id="blog-list-en-jsonld" data={jsonLd} />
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
              <li>
                <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Blog</span>
              </li>
            </ol>
          </nav>

          <div style={{ marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "0.69rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#974c67", marginBottom: "0.75rem" }}>
              Blog
            </p>
            <h1
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#111",
                margin: "0 0 0.75rem 0",
                lineHeight: 1.1,
              }}
            >
              Web development, no fluff
            </h1>
            <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#4a5568", maxWidth: "560px", margin: 0 }}>
              Articles with real data from projects in Argentina. No magic formulas, no “10 tips that will change your life”.
            </p>
          </div>

          <nav
            aria-label="Blog categories"
            style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}
          >
            {getCategoriasConPostsEN().map((cat) => (
              <TransitionLink
                key={cat}
                href={`/en/blog/category/${categoriaSlug(cat)}`}
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  padding: "0.4rem 0.9rem",
                  borderRadius: "99px",
                  background: "rgba(255,255,255,0.5)",
                  border: "1px solid rgba(255,255,255,0.65)",
                  color: "#974c67",
                  textDecoration: "none",
                }}
              >
                {cat}
              </TransitionLink>
            ))}
          </nav>

          {BLOG_POSTS_EN.length === 0 ? (
            <div
              style={{
                borderRadius: "1.25rem",
                padding: "3rem 2rem",
                background: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.65)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                textAlign: "center",
              }}
            >
              <p style={{ fontSize: "1rem", color: "#6b7280", margin: "0 0 0.5rem 0" }}>
                We’re working on the first articles.
              </p>
              <p style={{ fontSize: "0.88rem", color: "#6b7280", margin: 0 }}>
                Come back in a few days. In the meantime, check out our{" "}
                <TransitionLink href="/en/casos" style={{ color: "#974c67", fontWeight: 600, textDecoration: "none" }}>
                  real case studies
                </TransitionLink>
                .
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {BLOG_POSTS_EN.map((post) => (
                <BlogCard key={post.slug} post={post} base="/en/blog" />
              ))}
            </div>
          )}

          <BlogFooterCta locale="en" />
        </div>
      </main>
      <Footer locale="en" />
    </>
  );
}

