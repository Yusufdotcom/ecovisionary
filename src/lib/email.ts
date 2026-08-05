import { Resend } from "resend";

function warnEmail(context: string, detail: unknown): void {
  const message =
    detail instanceof Error
      ? detail.message
      : typeof detail === "string"
        ? detail
        : "unknown error";
  console.warn(`[email] ${context}: ${message}`);
}

function fromAddress(): string {
  return (
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "EcoVisionary <onboarding@resend.dev>"
  );
}

function getResendOrNull(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    warnEmail("skip send", "Missing environment variable: RESEND_API_KEY");
    return null;
  }
  return new Resend(apiKey);
}

function requireAdminEmailOrNull(): string | null {
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  if (!adminEmail) {
    warnEmail("skip send", "Missing environment variable: ADMIN_EMAIL");
    return null;
  }
  return adminEmail;
}

/**
 * Sends email via Resend. Never throws — logs a warning and returns false on
 * missing config or provider errors so checkout/forms keep succeeding.
 */
async function sendSafely(
  context: string,
  send: (resend: Resend) => Promise<{ error: { message: string } | null }>
): Promise<boolean> {
  try {
    const resend = getResendOrNull();
    if (!resend) return false;

    const { error } = await send(resend);
    if (error) {
      warnEmail(context, error.message);
      return false;
    }
    return true;
  } catch (error) {
    warnEmail(context, error);
    return false;
  }
}

export async function sendAdminPendingOrderEmail(input: {
  referenceId: string;
  amount: number;
  currency: string;
  phone: string;
  confirmationCode: string;
  orderId: string;
}): Promise<boolean> {
  const adminEmail = requireAdminEmailOrNull();
  if (!adminEmail) return false;

  return sendSafely("admin pending order email failed", (resend) =>
    resend.emails.send({
      from: fromAddress(),
      to: adminEmail,
      subject: `Pending mobile money order ${input.referenceId}`,
      text: [
        "A buyer submitted mobile money payment details for verification.",
        "",
        `Order ID: ${input.orderId}`,
        `Reference: ${input.referenceId}`,
        `Amount: ${input.amount} ${input.currency}`,
        `Phone: ${input.phone}`,
        `Confirmation code: ${input.confirmationCode}`,
        "",
        "Cross-check against the phone statement, then Mark Verified or Reject in /admin/orders.",
      ].join("\n"),
    })
  );
}

export async function sendBuyerOrderConfirmationEmail(input: {
  to: string;
  referenceId: string;
  amount: number;
  currency: string;
}): Promise<boolean> {
  return sendSafely("buyer confirmation email failed", (resend) =>
    resend.emails.send({
      from: fromAddress(),
      to: input.to,
      subject: `Payment confirmed — ${input.referenceId}`,
      text: [
        "Thank you for supporting EcoVisionary.",
        "",
        "We've confirmed your payment.",
        `Reference: ${input.referenceId}`,
        `Amount: ${input.amount} ${input.currency}`,
        "",
        "Your contribution helps children grow trees for a greener tomorrow.",
      ].join("\n"),
    })
  );
}

export async function sendGetInvolvedInterestEmail(input: {
  name: string;
  email: string;
  interest: "volunteer" | "partner";
  organization?: string;
  message: string;
}): Promise<boolean> {
  const adminEmail = requireAdminEmailOrNull();
  if (!adminEmail) return false;

  const interestLabel =
    input.interest === "partner" ? "Partner" : "Volunteer";

  return sendSafely("get-involved interest email failed", (resend) =>
    resend.emails.send({
      from: fromAddress(),
      to: adminEmail,
      replyTo: input.email,
      subject: `Get Involved: ${interestLabel} interest from ${input.name}`,
      text: [
        "New Get Involved interest form submission (adult confirmed).",
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Interest: ${interestLabel}`,
        input.organization
          ? `Organization: ${input.organization}`
          : "Organization: —",
        "",
        "Message:",
        input.message,
      ].join("\n"),
    })
  );
}
