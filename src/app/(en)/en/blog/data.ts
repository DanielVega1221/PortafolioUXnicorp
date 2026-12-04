import { BLOG_POSTS_DATA } from "./posts";
import type { BlogPost } from "@/app/(es)/blog/data";
import { CATEGORIAS, type CategoriaEN } from "@/app/_shared/blog/categorias";

export const BLOG_POSTS_EN: BlogPost[] = [...BLOG_POSTS_DATA].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

export function getPostEN(slug: string): BlogPost | undefined {
  return BLOG_POSTS_EN.find((p) => p.slug === slug);
}

/** Categories that actually have at least one post, in `CATEGORIAS` order. */
export function getCategoriasConPostsEN(): CategoriaEN[] {
  const used = new Set(BLOG_POSTS_EN.map((p) => p.category));
  return CATEGORIAS.map((c) => c.en).filter((en) => used.has(en));
}

export function getPostsByCategoriaEN(categoria: string): BlogPost[] {
  return BLOG_POSTS_EN.filter((p) => p.category === categoria);
}

/** Posts that carry a given tag slug (EN taxonomy). */
export function getPostsByTagEN(tag: string): BlogPost[] {
  return BLOG_POSTS_EN.filter((p) => p.tags.includes(tag));
}
