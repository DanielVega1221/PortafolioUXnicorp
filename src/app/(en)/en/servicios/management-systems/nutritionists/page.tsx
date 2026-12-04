import type { Metadata } from "next";
import SectorPageLayout from "@/components/services/SectorPageLayout";
import { sectorMetadata } from "@/data/sistemas-gestion";

export const metadata: Metadata = sectorMetadata("en", "nutritionists");

export default function NutritionistsPageEN() {
  return <SectorPageLayout locale="en" sectorKey="nutritionists" />;
}
