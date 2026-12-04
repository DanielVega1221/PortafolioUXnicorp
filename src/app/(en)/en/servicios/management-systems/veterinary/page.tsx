import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "veterinary");

export default function VeterinaryPageEN() {
  return <SectorPageLayout locale="en" sectorKey="veterinary" />;
}
