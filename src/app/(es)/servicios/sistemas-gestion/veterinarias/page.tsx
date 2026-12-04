import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "veterinarias");

export default function VeterinariasPage() {
  return <SectorPageLayout locale="es" sectorKey="veterinarias" />;
}
