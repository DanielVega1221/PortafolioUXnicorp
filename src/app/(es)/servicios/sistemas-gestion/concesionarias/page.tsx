import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "concesionarias");

export default function ConcesionariasPage() {
  return <SectorPageLayout locale="es" sectorKey="concesionarias" />;
}
