import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "law-firms");

export default function LawFirmsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="law-firms" />;
}
