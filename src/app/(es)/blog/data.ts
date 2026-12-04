import { BLOG_POSTS_DATA } from "./posts";
import { CATEGORIAS, type CategoriaES } from "@/app/_shared/blog/categorias";

export type BlogSection = {
  type: "text" | "heading" | "list" | "image" | "cta";
  content?: string;
  items?: string[];
  src?: string;
  alt?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle?: string;
  summary: string;
  description: string;
  author: string;
  category: string;
  datePublished: string;
  dateModified: string;
  tags: string[];
  ogImage?: string;
  ctaText: string;
  ctaHref: string;
  ctaLabel: string;
  /** Optional low-commitment CTA (e.g. the free UX Score) shown after the main one. */
  secondaryCta?: {
    text: string;
    href: string;
    label: string;
  };
  sections: BlogSection[];
};

export const BLOG_POSTS: BlogPost[] = [...BLOG_POSTS_DATA].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Categories that actually have at least one post, in `CATEGORIAS` order. */
export function getCategoriasConPosts(): CategoriaES[] {
  const used = new Set(BLOG_POSTS.map((p) => p.category));
  return CATEGORIAS.map((c) => c.es).filter((es) => used.has(es));
}

export function getPostsByCategoria(categoria: string): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.category === categoria);
}

/** Posts that carry a given tag slug (ES taxonomy). */
export function getPostsByTag(tag: string): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.tags.includes(tag));
}
