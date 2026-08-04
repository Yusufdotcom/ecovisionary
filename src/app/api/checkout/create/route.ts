import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

import type { OrderType } from "@/lib/database.types";
import { isIntendedFrequency, type IntendedFrequency } from "@/lib/frequency";
import { getPaymentProvider } from "@/lib/payments";

type CheckoutBody = {
  type?: OrderType;
  itemId?: string;
  amount?: number;
  currency?: string;
  description?: string;
  intendedFrequency?: IntendedFrequency;
};

function siteOrigin(request: Request): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/$/, "");
  return new URL(request.url).origin;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutBody;
    const type = body.type === "sponsorship" ? "sponsorship" : "purchase";
    const itemId = body.itemId?.trim();
    const amount = body.amount;
    const currency = body.currency?.trim() || "USD";

    if (!itemId) {
      return NextResponse.json({ error: "itemId is required" }, { status: 400 });
    }
    if (typeof amount !== "number" || !(amount > 0)) {
      return NextResponse.json(
        { error: "amount must be a positive number" },
        { status: 400 }
      );
    }

    let intendedFrequency: IntendedFrequency = "one_time";
    if (type === "sponsorship") {
      if (
        body.intendedFrequency !== undefined &&
        !isIntendedFrequency(body.intendedFrequency)
      ) {
        return NextResponse.json(
          {
            error:
              "intendedFrequency must be one_time, monthly, quarterly, or yearly",
          },
          { status: 400 }
        );
      }
      intendedFrequency = body.intendedFrequency ?? "one_time";
    }

    const origin = siteOrigin(request);
    const referenceId = `EV-${Date.now()}-${randomUUID().slice(0, 8)}`;
    const provider = getPaymentProvider();

    const result = await provider.createPurchase({
      referenceId,
      amount,
      currency,
      description: body.description?.trim(),
      successCallbackUrl: `${origin}/checkout/success`,
      failureCallbackUrl: `${origin}/checkout/failure`,
      orderType: type,
      itemRef: itemId,
      intendedFrequency,
    });

    return NextResponse.json({
      orderId: result.orderId,
      referenceId: result.referenceId,
      hppUrl: result.hppUrl,
      manualInstructions: result.manualInstructions ?? null,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout create failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
