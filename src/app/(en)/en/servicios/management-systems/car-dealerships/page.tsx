import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "car-dealerships");

export default function CarDealershipsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="car-dealerships" />;
}
