import type { Metadata } from "next";

import { SponsorHero } from "@/components/sponsor/SponsorHero";
import { TierGrid } from "@/components/sponsor/TierGrid";
import { getSponsorshipTiers } from "@/sanity/lib/sponsorships";

export const metadata: Metadata = {
  title: "Sponsor a Tree",
  alternates: { canonical: "/sponsor" },
  description:
    "Make a one-time contribution to help EcoVisionary children grow trees. Not auto-recurring — optional email reminders only.",
};

export default async function SponsorPage() {
  const tiers = await getSponsorshipTiers();

  return (
    <main>
      <SponsorHero />
      <TierGrid tiers={tiers} />
    </main>
  );
}
