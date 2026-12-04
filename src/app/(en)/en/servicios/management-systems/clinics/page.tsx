import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "clinics");

export default function ClinicsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="clinics" />;
}
