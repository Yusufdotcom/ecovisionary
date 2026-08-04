import { randomUUID } from "crypto";

import { createPendingOrder } from "@/lib/orders";
import type {
  CreatePurchaseInput,
  CreatePurchaseResult,
  PaymentProvider,
  WaafiPayWebhookPayload,
  WebhookVerificationInput,
} from "@/lib/payments/types";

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

    const order = await createPendingOrder({
      type: orderType,
      itemRef,
      amount: input.amount,
      currency: input.currency,
      referenceId: input.referenceId,
      description: input.description ?? null,
      intendedFrequency: input.intendedFrequency,
      status: "pending_manual_verification",
    });

    const instructionsPath = `/checkout/manual-instructions?orderId=${encodeURIComponent(order.id)}`;

    return {
      hppUrl: `${siteOrigin()}${instructionsPath}`,
      orderId: order.id,
      referenceId: order.reference_id,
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
