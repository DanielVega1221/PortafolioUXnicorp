import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "ferreterias");

export default function FerreteriasPage() {
  return <SectorPageLayout locale="es" sectorKey="ferreterias" />;
}
