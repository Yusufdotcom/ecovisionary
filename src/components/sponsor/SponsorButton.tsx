"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  FREQUENCY_OPTIONS,
  type IntendedFrequency,
} from "@/lib/frequency";
import type { SponsorshipTier } from "@/sanity/lib/sponsorships";

type SponsorButtonProps = {
  tier: SponsorshipTier;
};

export function SponsorButton({ tier }: SponsorButtonProps) {
  const [frequency, setFrequency] = useState<IntendedFrequency>("one_time");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const groupName = `sponsor-frequency-${tier.id}`;

  async function onSponsor() {
    setError(null);
    setPending(true);

    try {
      const response = await fetch("/api/checkout/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "sponsorship",
          itemId: tier.id,
          amount: tier.amount,
          currency: "USD",
          description: `Sponsorship: ${tier.name}`,
          intendedFrequency: frequency,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        hppUrl?: string;
      };

      if (!response.ok || !data.hppUrl) {
        throw new Error(data.error ?? "Could not start sponsorship checkout");
      }

      window.location.href = data.hppUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setPending(false);
    }
  }

  return (
    <div className="w-full space-y-3">
      <fieldset className="space-y-2" disabled={pending}>
        <legend className="text-sm font-medium text-foreground">
          How often would you like to sponsor?
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FREQUENCY_OPTIONS.map((option) => {
            const selected = frequency === option.value;
            return (
              <label
                key={option.value}
                className={
                  selected
                    ? "flex cursor-pointer items-center gap-2 rounded-lg border border-primary bg-primary/10 px-3 py-2 text-sm font-medium text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
                    : "flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground hover:border-primary/40 hover:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"
                }
              >
                <input
                  type="radio"
                  name={groupName}
                  value={option.value}
                  checked={selected}
                  onChange={() => setFrequency(option.value)}
                  className="size-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
                {option.label}
              </label>
            );
          })}
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Every payment is one-time — nothing renews automatically. Choosing a
          frequency only tells us when to check in about sponsoring again.
        </p>
      </fieldset>

      <Button
        type="button"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        disabled={pending}
        onClick={onSponsor}
      >
        {pending ? "Starting checkout…" : "Sponsor"}
      </Button>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
