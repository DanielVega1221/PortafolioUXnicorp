import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "hoteles");

export default function HotelesPage() {
  return <SectorPageLayout locale="es" sectorKey="hoteles" />;
}
