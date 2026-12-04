import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "construction");

export default function ConstructionPageEN() {
  return <SectorPageLayout locale="en" sectorKey="construction" />;
}
