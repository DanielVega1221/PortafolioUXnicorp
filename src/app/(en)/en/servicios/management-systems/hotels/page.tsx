import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "hotels");

export default function HotelsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="hotels" />;
}
