/**
 * Cover images for the blog.
 *
 * The ES and EN blogs share the same slugs, so a single map keeps both versions
 * in sync and avoids duplicating the data in two `posts.ts` files.
 *
 * All files live in `public/blog/` and are CC0 (public domain): free for
 * commercial use, no attribution required. Each image was picked for the topic
 * of its post, not as generic filler.
 */
export const BLOG_COVERS: Record<string, string> = {
  "cuanto-cuesta-una-web-argentina-2026":
    "/blog/cuanto-cuesta-una-web-argentina-2026.jpg",
  "comercial-rio-hondo-entender-antes-de-hacer":
    "/blog/comercial-rio-hondo-entender-antes-de-hacer.jpg",
  "wix-tiendanube-o-desarrollo-a-medida":
    "/blog/wix-tiendanube-o-desarrollo-a-medida.jpg",
  "sistemas-gestion-pymes-noa":
    "/blog/sistemas-gestion-pymes-noa.jpg",
  "erp-a-medida-vs-sistema-enlatado-pymes":
    "/blog/erp-a-medida-vs-sistema-enlatado-pymes.jpg",
  "cuanto-cuesta-sistema-ferreteria-argentina-2026":
    "/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026.jpg",
  "landing-page-vs-sitio-institucional-2026":
    "/blog/landing-page-vs-sitio-institucional-2026.jpg",
  "sistema-gestion-clinicas-consultorios-2026":
    "/blog/sistema-gestion-clinicas-consultorios-2026.jpg",
  "ia-para-hacer-paginas-web-arrancar-o-escalar":
    "/blog/ia-para-hacer-paginas-web-arrancar-o-escalar.jpg",
  "como-elegir-agencia-desarrollo-web":
    "/blog/como-elegir-agencia-desarrollo-web.jpg",
  "landing-page-para-arquitectos-y-estudios":
    "/blog/landing-page-para-arquitectos-y-estudios.jpg",
  "software-erp-a-medida-cuanto-cuesta-argentina":
    "/blog/software-erp-a-medida-cuanto-cuesta-argentina.jpg",
};

export function getBlogCover(slug: string): string | undefined {
  return BLOG_COVERS[slug];
}
