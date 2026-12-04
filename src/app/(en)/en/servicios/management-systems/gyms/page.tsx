import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "gyms");

export default function GymsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="gyms" />;
}
