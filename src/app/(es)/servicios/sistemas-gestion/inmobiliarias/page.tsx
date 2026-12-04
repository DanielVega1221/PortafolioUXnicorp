import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("es", "inmobiliarias");

export default function InmobiliariasPage() {
  return <SectorPageLayout locale="es" sectorKey="inmobiliarias" />;
}
