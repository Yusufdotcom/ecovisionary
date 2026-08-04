import type { PaymentProvider } from "@/lib/payments/types";
import { manualMobileMoneyProvider } from "@/lib/payments/manual-mobile-money";
import { waafiPayProvider } from "@/lib/payments/waafipay";

export type {
  CreatePurchaseInput,
  CreatePurchaseResult,
  ManualPaymentInstructions,
  PaymentProvider,
  WaafiPayWebhookPayload,
  WaafiPayWebhookPayment,
  WebhookVerificationInput,
} from "@/lib/payments/types";

export {
  ManualMobileMoneyProvider,
  manualMobileMoneyProvider,
} from "@/lib/payments/manual-mobile-money";
export { WaafiPayProvider, waafiPayProvider } from "@/lib/payments/waafipay";

/**
 * Active payment provider.
 * PAYMENT_PROVIDER=waafipay | manual (default: manual)
 */
export function getPaymentProvider(): PaymentProvider {
  const provider = process.env.PAYMENT_PROVIDER?.trim().toLowerCase();

  if (provider === "waafipay") {
    return waafiPayProvider;
  }

  return manualMobileMoneyProvider;
}
