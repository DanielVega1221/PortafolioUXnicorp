import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "estudios-juridicos");

export default function EstudiosJuridicosPage() {
  return <SectorPageLayout locale="es" sectorKey="estudios-juridicos" />;
}
