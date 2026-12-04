import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "restaurants");

export default function RestaurantsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="restaurants" />;
}
