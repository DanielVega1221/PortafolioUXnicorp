import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "real-estate");

export default function RealEstatePageEN() {
  return <SectorPageLayout locale="en" sectorKey="real-estate" />;
}
