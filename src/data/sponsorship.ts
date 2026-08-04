import type { SponsorshipTier } from "@/sanity/lib/sponsorships";

/** Local tiers when Sanity has none published yet. */
export const localSponsorshipTiers: SponsorshipTier[] = [
  {
    id: "local-tier-seedling",
    name: "Seedling",
    slug: "seedling",
    amount: 10,
    description:
      "Help raise one young tree in the greenhouse — soil, water, and care through its first months.",
    recurring: false,
  },
  {
    id: "local-tier-sapling",
    name: "Sapling",
    slug: "sapling",
    amount: 25,
    description:
      "Sponsor a tree from seedling to sapling, including potting up and outdoor hardening.",
    recurring: false,
  },
  {
    id: "local-tier-grove",
    name: "Grove",
    slug: "grove",
    amount: 50,
    description:
      "Support a small group of trees and the planting day that gets them into the ground.",
    recurring: false,
  },
];
