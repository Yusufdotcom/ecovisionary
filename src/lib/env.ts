type PaymentProviderName = "manual" | "waafipay";

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

function activePaymentProvider(): PaymentProviderName {
  const value = readEnv("PAYMENT_PROVIDER")?.toLowerCase();
  return value === "waafipay" ? "waafipay" : "manual";
}

function missing(names: string[]): string[] {
  return names.filter((name) => !readEnv(name));
}

/**
 * Server-only startup check. Required vars depend on PAYMENT_PROVIDER.
 * Optional unset vars are listed as warnings — never shown to visitors.
 */
export function validateServerEnv(): void {
  const provider = activePaymentProvider();

  const requiredAlways = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
  ];

  const requiredForProvider =
    provider === "waafipay"
      ? [
          "WAAFIPAY_MERCHANT_UID",
          "WAAFIPAY_STORE_ID",
          "WAAFIPAY_HPP_KEY",
          "WAAFIPAY_WEBHOOK_SECRET",
        ]
      : ["MANUAL_PAYMENT_NUMBER"];

  const requiredMissing = missing([...requiredAlways, ...requiredForProvider]);

  if (requiredMissing.length > 0) {
    console.error(
      `[env] Missing required variables for PAYMENT_PROVIDER=${provider}: ${requiredMissing.join(", ")}`
    );
  } else {
    console.info(
      `[env] Required variables present for PAYMENT_PROVIDER=${provider}`
    );
  }

  const optional = [
    "NEXT_PUBLIC_SITE_URL",
    "NEXT_PUBLIC_SANITY_PROJECT_ID",
    "NEXT_PUBLIC_SANITY_DATASET",
    "SANITY_API_TOKEN",
    "ADMIN_EMAIL",
    "ADMIN_PASSWORD",
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
    "WAAFIPAY_API_BASE_URL",
    "WAAFIPAY_API_USER_ID",
    "WAAFIPAY_API_KEY",
  ];

  // When on manual, WaafiPay credentials are optional (and should not be required).
  if (provider === "manual") {
    optional.push(
      "WAAFIPAY_MERCHANT_UID",
      "WAAFIPAY_STORE_ID",
      "WAAFIPAY_HPP_KEY",
      "WAAFIPAY_WEBHOOK_SECRET"
    );
  } else {
    optional.push("MANUAL_PAYMENT_NUMBER");
  }

  const optionalUnset = missing(optional);
  if (optionalUnset.length > 0) {
    console.warn(
      `[env] Optional variables unset (features may be limited): ${optionalUnset.join(", ")}`
    );
  }
}
