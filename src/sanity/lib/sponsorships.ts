import { localSponsorshipTiers } from "@/data/sponsorship";
import { isSanityConfigured } from "@/sanity/env";
import { client } from "@/sanity/lib/client";
import { sponsorshipTiersQuery } from "@/sanity/lib/queries";

export type SponsorshipTier = {
  id: string;
  name: string;
  slug: string;
  amount: number;
  description: string;
  /** Display flag only — payments are always one-time; reminders are by email. */
  recurring: boolean;
};

type SanityTierDoc = {
  _id: string;
  name: string | null;
  slug: string | null;
  amount: number | null;
  description: string | null;
  recurring: boolean | null;
};

function mapTier(doc: SanityTierDoc): SponsorshipTier | null {
  if (
    !doc.name ||
    !doc.slug ||
    !doc.description ||
    typeof doc.amount !== "number" ||
    !(doc.amount > 0)
  ) {
    return null;
  }

  return {
    id: doc._id,
    name: doc.name,
    slug: doc.slug,
    amount: doc.amount,
    description: doc.description,
    recurring: Boolean(doc.recurring),
  };
}

export async function getSponsorshipTiers(): Promise<SponsorshipTier[]> {
  if (!isSanityConfigured) {
    return localSponsorshipTiers;
  }

  try {
    const docs = await client.fetch<SanityTierDoc[]>(sponsorshipTiersQuery);
    const tiers = docs
      .map(mapTier)
      .filter((tier): tier is SponsorshipTier => tier !== null);

    return tiers.length > 0 ? tiers : localSponsorshipTiers;
  } catch {
    return localSponsorshipTiers;
  }
}
