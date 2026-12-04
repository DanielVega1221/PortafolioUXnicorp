import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { getCategoriasConPosts } from "../../data";
import { CATEGORIAS, categoriaSlug } from "@/app/_shared/blog/categorias";

export const alt = "Categoría del blog de UXnicorp";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getCategoriasConPosts().map((cat) => ({ categoria: categoriaSlug(cat) }));
}

export default async function Image({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const pair = CATEGORIAS.find((c) => categoriaSlug(c.es) === categoria);
  return renderOgCard({
    title: pair?.es ?? "Blog UXnicorp",
    kicker: "Categoría",
    subtitle: pair?.descripcionEs,
  });
}
