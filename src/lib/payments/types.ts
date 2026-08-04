import type { OrderType } from "@/lib/database.types";
import type { IntendedFrequency } from "@/lib/frequency";

export type CreatePurchaseInput = {
  /** Merchant-side order / transaction reference */
  referenceId: string;
  amount: number;
  currency: string;
  description?: string;
  successCallbackUrl: string;
  failureCallbackUrl: string;
  /**
   * WaafiPay payment method (e.g. CREDIT_CARD, MWALLET_ACCOUNT).
   * Defaults to CREDIT_CARD for hosted checkout.
   */
  paymentMethod?: string;
  /** Required when paymentMethod is MWALLET_ACCOUNT (international mobile). */
  payerSubscriptionId?: string;
  /** Order classification for Supabase persistence (manual provider). */
  orderType?: OrderType;
  /** Sanity document id or SKU reference. */
  itemRef?: string;
  /**
   * Sponsorship contact intention only — never auto-charges.
   * Persisted by providers that create Supabase orders (manual today).
   */
  intendedFrequency?: IntendedFrequency;
};

export type ManualPaymentInstructions = {
  paymentNumber: string;
  ussdCode: string;
  amount: number;
  currency: string;
};

export type CreatePurchaseResult = {
  /**
   * Redirect target after create — WaafiPay HPP URL, or local
   * `/checkout/manual-instructions` for the manual provider.
   */
  hppUrl: string;
  orderId: string;
  referenceId: string;
  requestId: string;
  directPaymentLink?: string;
  manualInstructions?: ManualPaymentInstructions;
};

export type WebhookVerificationInput = {
  /** Raw HTTP body string (must match bytes WaafiPay signed). */
  rawBody: string;
  timestamp: string;
  eventId: string;
  signature: string;
};

export type WaafiPayWebhookPayment = {
  transactionId: string;
  orderId: string;
  amount: number;
  currency: string;
  status: string;
  referenceId: string;
  paymentMethod?: string;
  description?: string;
  date?: string;
};

export type WaafiPayWebhookPayload = {
  event: string;
  merchantUid?: string;
  payment?: WaafiPayWebhookPayment;
  message?: string;
};

/**
 * Provider-agnostic payment surface. Page/API code should depend on this,
 * not on a specific provider, so switching is an env / factory change.
 */
export interface PaymentProvider {
  createPurchase(input: CreatePurchaseInput): Promise<CreatePurchaseResult>;
  verifyWebhook(input: WebhookVerificationInput): boolean;
  parseWebhookPayload(rawBody: string): WaafiPayWebhookPayload;
}
