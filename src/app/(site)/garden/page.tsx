import type { Metadata } from "next";

import { GardenGallery } from "@/components/garden/GardenGallery";
import { GardenHero } from "@/components/garden/GardenHero";
import { GardenStory } from "@/components/garden/GardenStory";
import { getGardenGallery } from "@/sanity/lib/garden";

export const metadata: Metadata = {
  title: "Garden & Greenhouse | EcoVisionary",
  description:
    "See how EcoVisionary children grow trees and plants in a shared garden and greenhouse.",
};

export default async function GardenPage() {
  const galleryItems = await getGardenGallery();

  return (
    <main>
      <GardenHero />
      <GardenStory />
      <GardenGallery items={galleryItems} />
    </main>
  );
}
