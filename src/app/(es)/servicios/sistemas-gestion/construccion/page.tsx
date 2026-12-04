import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "construccion");

export default function ConstruccionPage() {
  return <SectorPageLayout locale="es" sectorKey="construccion" />;
}
