import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "nutricionistas");

export default function NutricionistasPage() {
  return <SectorPageLayout locale="es" sectorKey="nutricionistas" />;
}
