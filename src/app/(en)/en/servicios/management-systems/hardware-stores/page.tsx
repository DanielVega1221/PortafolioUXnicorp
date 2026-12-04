import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "hardware-stores");

export default function HardwareStoresPageEN() {
  return <SectorPageLayout locale="en" sectorKey="hardware-stores" />;
}
