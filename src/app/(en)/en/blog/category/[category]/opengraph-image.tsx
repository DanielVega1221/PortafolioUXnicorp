import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { getCategoriasConPostsEN } from "../../data";
import { CATEGORIAS, categoriaSlug } from "@/app/_shared/blog/categorias";

export const alt = "UXnicorp blog category";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getCategoriasConPostsEN().map((cat) => ({ category: categoriaSlug(cat) }));
}

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const pair = CATEGORIAS.find((c) => categoriaSlug(c.en) === category);
  return renderOgCard({
    title: pair?.en ?? "UXnicorp Blog",
    kicker: "Category",
    subtitle: pair?.descripcionEn,
    lang: "en",
  });
}
