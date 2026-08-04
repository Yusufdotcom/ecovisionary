import { SponsorButton } from "@/components/sponsor/SponsorButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice } from "@/sanity/lib/plants";
import type { SponsorshipTier } from "@/sanity/lib/sponsorships";

type TierCardProps = {
  tier: SponsorshipTier;
};

export function TierCard({ tier }: TierCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardDescription className="font-medium text-primary">
          Manual mobile money · one charge at a time
        </CardDescription>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="min-w-0 font-heading text-2xl text-balance break-words">
            {tier.name}
          </CardTitle>
          <p className="shrink-0 font-heading text-xl font-semibold text-foreground sm:text-2xl">
            {formatPrice(tier.amount)}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {tier.description}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Select how often you intend to contribute. We never charge
          automatically — staff may reach out around your chosen interval if
          you pick monthly, quarterly, or yearly.
        </p>
      </CardContent>
      <CardFooter>
        <SponsorButton tier={tier} />
      </CardFooter>
    </Card>
  );
}
