import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "dentistas");

export default function DentistasPage() {
  return <SectorPageLayout locale="es" sectorKey="dentistas" />;
}
