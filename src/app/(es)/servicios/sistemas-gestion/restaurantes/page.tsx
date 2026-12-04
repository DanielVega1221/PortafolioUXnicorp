import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "restaurantes");

export default function RestaurantesPage() {
  return <SectorPageLayout locale="es" sectorKey="restaurantes" />;
}
