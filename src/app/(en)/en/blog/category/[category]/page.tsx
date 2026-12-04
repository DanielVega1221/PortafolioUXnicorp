import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import TransitionLink from "@/components/TransitionLink";
import BlogCard from "@/components/blog/BlogCard";
import BlogFooterCta from "@/components/blog/BlogFooterCta";
import { getCategoriasConPostsEN, getPostsByCategoriaEN } from "../../data";
import { CATEGORIAS, categoriaSlug } from "@/app/_shared/blog/categorias";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

const BASE = "https://uxnicorp.com";

export function generateStaticParams() {
  return getCategoriasConPostsEN().map((cat) => ({ category: categoriaSlug(cat) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const pair = CATEGORIAS.find((c) => categoriaSlug(c.en) === category);
  if (!pair) return { robots: { index: false, follow: false } };

  const url = `${BASE}/en/blog/category/${category}`;
  const esUrl = `${BASE}/blog/categoria/${categoriaSlug(pair.es)}`;

  return {
    title: `${pair.en}: articles`,
    description: pair.descripcionEn,
    alternates: {
      canonical: url,
      languages: { en: url, es: esUrl, "x-default": esUrl },
    },
    openGraph: {
      title: `${pair.en}: articles | UXnicorp`,
      description: pair.descripcionEn,
      url,
      type: "website",
      locale: "en_US",
      siteName: "UXnicorp",
    },
    twitter: {
      card: "summary_large_image",
      title: `${pair.en}: articles | UXnicorp`,
      description: pair.descripcionEn,
    },
  };
}

export default async function BlogCategoryPageEN({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const pair = CATEGORIAS.find((c) => categoriaSlug(c.en) === category);
  if (!pair) notFound();

  const posts = getPostsByCategoriaEN(pair.en);
  if (posts.length === 0) notFound();

  const url = `${BASE}/en/blog/category/${category}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      name: `${pair.en}: articles — UXnicorp`,
      description: pair.descripcionEn,
      url,
      inLanguage: "en",
      isPartOf: { "@type": "Blog", "@id": `${BASE}/en/blog` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: posts.length,
        itemListElement: posts.map((post, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "BlogPosting",
            name: post.title,
            url: `${BASE}/en/blog/${post.slug}`,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/en` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/en/blog` },
        { "@type": "ListItem", position: 3, name: pair.en, item: url },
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
        <JsonLd id={`blog-category-jsonld-${category}`} data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale="en" />
        </div>
        <div className="mx-auto max-w-[860px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
          <nav aria-label="Breadcrumb" style={{ marginBottom: "2.5rem" }}>
            <ol style={{ display: "flex", alignItems: "center", gap: "0.5rem", listStyle: "none", padding: 0, margin: 0, flexWrap: "wrap" }}>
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
                <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>{pair.en}</span>
              </li>
            </ol>
          </nav>

          <div style={{ marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "0.69rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#974c67", marginBottom: "0.75rem" }}>
              Blog · {pair.en}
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
              {pair.h1En}
            </h1>
            <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#4a5568", maxWidth: "560px", margin: 0 }}>
              {pair.descripcionEn}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} base="/en/blog" />
            ))}
          </div>

          <div style={{ marginTop: "2.5rem" }}>
            <TransitionLink
              href="/en/blog"
              style={{ fontSize: "0.86rem", fontWeight: 700, color: "#974c67", textDecoration: "none" }}
            >
              ← See all articles
            </TransitionLink>
          </div>

          <BlogFooterCta locale="en" category={pair.en} />
        </div>
      </main>
      <Footer locale="en" />
    </>
  );
}
