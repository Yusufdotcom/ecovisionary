import type { Metadata } from "next";

import { TeamGrid } from "@/components/team/TeamGrid";
import { TeamHero } from "@/components/team/TeamHero";
import { getTeamMembers } from "@/sanity/lib/team";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the children-led EcoVisionary team growing trees and plants in the garden and greenhouse.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <main>
      <TeamHero />
      <TeamGrid members={members} />
    </main>
  );
}
