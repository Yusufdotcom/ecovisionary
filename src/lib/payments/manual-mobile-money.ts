import { randomUUID } from "crypto";

import {
  computeNextContactDate,
  type IntendedFrequency,
} from "@/lib/frequency";
import type {
  CreatePurchaseInput,
  CreatePurchaseResult,
  PaymentProvider,
  WaafiPayWebhookPayload,
  WebhookVerificationInput,
} from "@/lib/payments/types";
import { getSupabaseAdmin } from "@/lib/supabase";

const USSD_TEMPLATE = "*712*612***XX*{amount}#";

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function buildUssdCode(amount: number): string {
  const amountText = Number.isInteger(amount)
    ? String(amount)
    : amount.toFixed(2);
  return USSD_TEMPLATE.replace("{amount}", amountText);
}

function siteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

export class ManualMobileMoneyProvider implements PaymentProvider {
  async createPurchase(
    input: CreatePurchaseInput
  ): Promise<CreatePurchaseResult> {
    const paymentNumber = requireEnv("MANUAL_PAYMENT_NUMBER");
    const orderType = input.orderType ?? "purchase";
    const itemRef = input.itemRef ?? input.referenceId;
    const requestId = randomUUID();
    const ussdCode = buildUssdCode(input.amount);

    const intendedFrequency: IntendedFrequency =
      orderType === "sponsorship"
        ? (input.intendedFrequency ?? "one_time")
        : "one_time";
    const nextContactDate = computeNextContactDate(intendedFrequency);
    const outreachComplete = intendedFrequency === "one_time";

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("orders")
      .insert({
        type: orderType,
        item_ref: itemRef,
        amount: input.amount,
        currency: input.currency,
        status: "pending_manual_verification",
        reference_id: input.referenceId,
        description: input.description ?? null,
        intended_frequency: intendedFrequency,
        next_contact_date: nextContactDate,
        outreach_complete: outreachComplete,
      })
      .select("id, reference_id")
      .single();

    if (error || !data) {
      throw new Error(
        `Failed to create manual payment order: ${error?.message ?? "unknown error"}`
      );
    }

    const instructionsPath = `/checkout/manual-instructions?orderId=${encodeURIComponent(data.id)}`;

    return {
      hppUrl: `${siteOrigin()}${instructionsPath}`,
      orderId: data.id,
      referenceId: data.reference_id,
      requestId,
      manualInstructions: {
        paymentNumber,
        ussdCode,
        amount: input.amount,
        currency: input.currency,
      },
    };
  }

  verifyWebhook(input: WebhookVerificationInput): boolean {
    void input;
    return false;
  }

  parseWebhookPayload(rawBody: string): WaafiPayWebhookPayload {
    void rawBody;
    throw new Error(
      "ManualMobileMoneyProvider does not receive payment webhooks"
    );
  }
}

export const manualMobileMoneyProvider = new ManualMobileMoneyProvider();
