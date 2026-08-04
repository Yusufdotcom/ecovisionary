import { TierCard } from "@/components/sponsor/TierCard";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { SponsorshipTier } from "@/sanity/lib/sponsorships";

type TierGridProps = {
  tiers: SponsorshipTier[];
};

export function TierGrid({ tiers }: TierGridProps) {
  return (
    <Section
      id="sponsor-tiers"
      aria-labelledby="sponsor-tiers-heading"
      className="scroll-mt-24"
    >
      <Container className="space-y-10">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <h2
            id="sponsor-tiers-heading"
            className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Sponsorship tiers
          </h2>
          <p className="text-muted-foreground">
            Every sponsorship is a <strong className="font-medium text-foreground">one-time</strong>{" "}
            contribution. Payment is not auto-recurring. If a tier mentions a
            reminder, that means we may email you later — you choose whether to
            give again.
          </p>
        </div>

        {tiers.length === 0 ? (
          <p className="text-center text-muted-foreground">
            Sponsorship tiers will appear here once published in Sanity Studio.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tiers.map((tier) => (
              <li key={tier.id} className="min-w-0">
                <TierCard tier={tier} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
