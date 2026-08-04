import type { Metadata } from "next";

import { PlantGrid } from "@/components/shop/PlantGrid";
import { ShopHero } from "@/components/shop/ShopHero";
import { getSalePlants } from "@/sanity/lib/plants";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Buy plants and trees grown by EcoVisionary children in the garden and greenhouse.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const plants = await getSalePlants();

  return (
    <main>
      <ShopHero />
      <PlantGrid plants={plants} />
    </main>
  );
}
