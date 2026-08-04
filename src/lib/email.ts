import { Resend } from "resend";

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function getResend(): Resend {
  return new Resend(requireEnv("RESEND_API_KEY"));
}

function fromAddress(): string {
  return (
    process.env.RESEND_FROM_EMAIL?.trim() || "EcoVisionary <onboarding@resend.dev>"
  );
}

export async function sendAdminPendingOrderEmail(input: {
  referenceId: string;
  amount: number;
  currency: string;
  phone: string;
  confirmationCode: string;
  orderId: string;
}): Promise<void> {
  const adminEmail = requireEnv("ADMIN_EMAIL");
  const resend = getResend();

  const { error } = await resend.emails.send({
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
  });

  if (error) {
    throw new Error(`Resend admin email failed: ${error.message}`);
  }
}

export async function sendBuyerOrderConfirmationEmail(input: {
  to: string;
  referenceId: string;
  amount: number;
  currency: string;
}): Promise<void> {
  const resend = getResend();

  const { error } = await resend.emails.send({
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
  });

  if (error) {
    throw new Error(`Resend buyer email failed: ${error.message}`);
  }
}

export async function sendGetInvolvedInterestEmail(input: {
  name: string;
  email: string;
  interest: "volunteer" | "partner";
  organization?: string;
  message: string;
}): Promise<void> {
  const adminEmail = requireEnv("ADMIN_EMAIL");
  const resend = getResend();
  const interestLabel =
    input.interest === "partner" ? "Partner" : "Volunteer";

  const { error } = await resend.emails.send({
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
  });

  if (error) {
    throw new Error(`Resend get-involved email failed: ${error.message}`);
  }
}
