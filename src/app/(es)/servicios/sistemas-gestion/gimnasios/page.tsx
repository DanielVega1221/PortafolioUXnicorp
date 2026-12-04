import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "gimnasios");

export default function GimnasiosPage() {
  return <SectorPageLayout locale="es" sectorKey="gimnasios" />;
}
