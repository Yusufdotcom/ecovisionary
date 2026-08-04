"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { ShopPlant } from "@/sanity/lib/plants";

type BuyButtonProps = {
  plant: ShopPlant;
};

export function BuyButton({ plant }: BuyButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const soldOut = plant.availability === "soldOut";

  async function onBuy() {
    setError(null);
    setPending(true);

    try {
      const response = await fetch("/api/checkout/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "purchase",
          itemId: plant.id,
          amount: plant.price,
          currency: "USD",
          description: `Purchase: ${plant.name}`,
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        hppUrl?: string;
      };

      if (!response.ok || !data.hppUrl) {
        throw new Error(data.error ?? "Could not start checkout");
      }

      window.location.href = data.hppUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        disabled={soldOut || pending}
        onClick={onBuy}
      >
        {soldOut ? "Sold out" : pending ? "Starting checkout…" : "Buy"}
      </Button>
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
