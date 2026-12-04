import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "clinicas");

export default function ClinicasPage() {
  return <SectorPageLayout locale="es" sectorKey="clinicas" />;
}
