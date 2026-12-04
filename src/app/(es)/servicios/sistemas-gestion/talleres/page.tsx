import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "talleres");

export default function TalleresPage() {
  return <SectorPageLayout locale="es" sectorKey="talleres" />;
}
