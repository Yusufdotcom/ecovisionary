import { createHmac, randomUUID, timingSafeEqual } from "crypto";

import { createPendingOrder } from "@/lib/orders";
import type {
  CreatePurchaseInput,
  CreatePurchaseResult,
  PaymentProvider,
  WaafiPayWebhookPayload,
  WaafiPayWebhookPayment,
  WebhookVerificationInput,
} from "@/lib/payments/types";

const DEFAULT_API_BASE_URL = "https://sandbox.waafipay.net";
const WEBHOOK_MAX_SKEW_SECONDS = 300;

type WaafiPayEnv = {
  merchantUid: string;
  storeId: number;
  hppKey: string;
  apiBaseUrl: string;
  webhookSecret: string;
};

type WaafiPayPurchaseResponse = {
  responseCode?: string;
  errorCode?: string;
  responseMsg?: string;
  responseId?: string;
  params?: {
    hppUrl?: string;
    directPaymentLink?: string;
    orderId?: string;
    referenceId?: string;
  };
};

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function getWaafiPayEnv(): WaafiPayEnv {
  const storeIdRaw = requireEnv("WAAFIPAY_STORE_ID");
  const storeId = Number(storeIdRaw);
  if (!Number.isFinite(storeId)) {
    throw new Error("WAAFIPAY_STORE_ID must be a number");
  }

  return {
    merchantUid: requireEnv("WAAFIPAY_MERCHANT_UID"),
    storeId,
    hppKey: requireEnv("WAAFIPAY_HPP_KEY"),
    apiBaseUrl: (
      process.env.WAAFIPAY_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL
    ).replace(/\/$/, ""),
    webhookSecret: requireEnv("WAAFIPAY_WEBHOOK_SECRET"),
  };
}

function formatTimestamp(date = new Date()): string {
  const pad = (n: number, width = 2) => String(n).padStart(width, "0");
  return (
    `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ` +
    `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}.` +
    `${pad(date.getUTCMilliseconds(), 3)}`
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function asNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function mapWebhookPayment(
  payment: Record<string, unknown>
): WaafiPayWebhookPayment | undefined {
  const transactionId =
    asString(payment.transaction_id) ?? asString(payment.transactionId);
  const orderId = asString(payment.order_id) ?? asString(payment.orderId);
  const referenceId =
    asString(payment.reference_id) ?? asString(payment.referenceId);
  const currency = asString(payment.currency);
  const status = asString(payment.status);
  const amount = asNumber(payment.amount);

  if (
    !transactionId ||
    !orderId ||
    !referenceId ||
    !currency ||
    !status ||
    amount === undefined
  ) {
    return undefined;
  }

  return {
    transactionId,
    orderId,
    amount,
    currency,
    status,
    referenceId,
    paymentMethod:
      asString(payment.payment_method) ?? asString(payment.paymentMethod),
    description: asString(payment.description),
    date: asString(payment.date),
  };
}

export class WaafiPayProvider implements PaymentProvider {
  async createPurchase(
    input: CreatePurchaseInput
  ): Promise<CreatePurchaseResult> {
    const env = getWaafiPayEnv();
    const requestId = randomUUID();
    const paymentMethod = input.paymentMethod ?? "CREDIT_CARD";

    if (paymentMethod === "MWALLET_ACCOUNT" && !input.payerSubscriptionId) {
      throw new Error(
        "payerSubscriptionId is required when paymentMethod is MWALLET_ACCOUNT"
      );
    }

    const body = {
      schemaVersion: "1.0",
      requestId,
      timestamp: formatTimestamp(),
      channelName: "WEB",
      serviceName: "HPP_PURCHASE",
      serviceParams: {
        merchantUid: env.merchantUid,
        storeId: env.storeId,
        hppKey: env.hppKey,
        paymentMethod,
        hppSuccessCallbackUrl: input.successCallbackUrl,
        hppFailureCallbackUrl: input.failureCallbackUrl,
        hppRespDataFormat: 1,
        ...(input.payerSubscriptionId
          ? {
              payerInfo: {
                subscriptionId: input.payerSubscriptionId,
              },
            }
          : {}),
        transactionInfo: {
          referenceId: input.referenceId,
          amount: input.amount,
          currency: input.currency,
          ...(input.description
            ? { description: input.description }
            : {}),
        },
      },
    };

    const response = await fetch(`${env.apiBaseUrl}/asm`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = (await response.json()) as WaafiPayPurchaseResponse;

    if (!response.ok) {
      throw new Error(
        `WaafiPay HPP_PURCHASE HTTP ${response.status}: ${data.responseMsg ?? "request failed"}`
      );
    }

    if (data.responseCode !== "2001" || data.errorCode !== "0") {
      throw new Error(
        `WaafiPay HPP_PURCHASE failed (${data.responseCode ?? "unknown"}): ${data.responseMsg ?? "RCS_ERROR"}`
      );
    }

    const hppUrl = data.params?.hppUrl;
    const waafiOrderId = data.params?.orderId;
    const referenceId = data.params?.referenceId ?? input.referenceId;

    if (!hppUrl || !waafiOrderId) {
      throw new Error(
        "WaafiPay HPP_PURCHASE response missing hppUrl or orderId"
      );
    }

    const orderType = input.orderType ?? "purchase";
    const itemRef = input.itemRef ?? input.referenceId;
    const order = await createPendingOrder({
      type: orderType,
      itemRef,
      amount: input.amount,
      currency: input.currency,
      referenceId,
      description: input.description
        ? `${input.description} (WaafiPay ${waafiOrderId})`
        : `WaafiPay ${waafiOrderId}`,
      intendedFrequency: input.intendedFrequency,
      status: "pending",
    });

    return {
      hppUrl,
      orderId: order.id,
      referenceId: order.reference_id,
      requestId,
      directPaymentLink: data.params?.directPaymentLink,
    };
  }

  verifyWebhook(input: WebhookVerificationInput): boolean {
    const { webhookSecret } = getWaafiPayEnv();
    const { rawBody, timestamp, eventId, signature } = input;

    if (!timestamp || !eventId || !signature) {
      return false;
    }

    const timestampSeconds = Number(timestamp);
    if (!Number.isFinite(timestampSeconds)) {
      return false;
    }

    const now = Math.floor(Date.now() / 1000);
    if (Math.abs(now - timestampSeconds) > WEBHOOK_MAX_SKEW_SECONDS) {
      return false;
    }

    const signingString = `${timestamp}.${eventId}.${rawBody}`;
    const expected = createHmac("sha256", webhookSecret)
      .update(signingString)
      .digest("hex");

    const expectedBuffer = Buffer.from(expected, "utf8");
    const actualBuffer = Buffer.from(signature, "utf8");

    if (expectedBuffer.length !== actualBuffer.length) {
      return false;
    }

    return timingSafeEqual(expectedBuffer, actualBuffer);
  }

  parseWebhookPayload(rawBody: string): WaafiPayWebhookPayload {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody) as unknown;
    } catch {
      throw new Error("WaafiPay webhook body is not valid JSON");
    }

    if (!isRecord(parsed)) {
      throw new Error("WaafiPay webhook body must be a JSON object");
    }

    const event = asString(parsed.event);
    if (!event) {
      throw new Error("WaafiPay webhook missing event");
    }

    const paymentRecord = isRecord(parsed.payment) ? parsed.payment : undefined;

    return {
      event,
      merchantUid:
        asString(parsed.merchant_uid) ?? asString(parsed.merchantUid),
      message: asString(parsed.message),
      payment: paymentRecord ? mapWebhookPayment(paymentRecord) : undefined,
    };
  }
}

export const waafiPayProvider = new WaafiPayProvider();
