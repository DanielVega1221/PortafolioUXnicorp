import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "auto-repair");

export default function AutoRepairPageEN() {
  return <SectorPageLayout locale="en" sectorKey="auto-repair" />;
}
