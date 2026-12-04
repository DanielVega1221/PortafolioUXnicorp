import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "dental");

export default function DentalPageEN() {
  return <SectorPageLayout locale="en" sectorKey="dental" />;
}
