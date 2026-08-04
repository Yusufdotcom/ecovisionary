import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ManualInstructionsForm } from "@/components/checkout/ManualInstructionsForm";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { OrderRow } from "@/lib/database.types";
import {
  formatContactDate,
  frequencyLabel,
} from "@/lib/frequency";
import { getOrderById } from "@/lib/orders";

export const metadata: Metadata = {
  title: "Complete mobile money payment",
  description:
    "Pay via mobile money using our USSD instructions, then submit your confirmation code for verification.",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{ orderId?: string }>;
};

function sponsorshipIntentionCopy(order: OrderRow): string | null {
  if (order.type !== "sponsorship") return null;

  if (order.intended_frequency === "one_time") {
    return "You've chosen a one-time sponsorship. We won't set a follow-up contact date, and nothing renews automatically.";
  }

  const label = frequencyLabel(order.intended_frequency);
  const dateText = order.next_contact_date
    ? formatContactDate(order.next_contact_date)
    : "your next interval";

  return `You've chosen to sponsor ${label} — we'll reach out around ${dateText} for your next contribution. You won't be charged automatically.`;
}

export default async function ManualInstructionsPage({ searchParams }: PageProps) {
  const { orderId } = await searchParams;
  if (!orderId) notFound();

  let order;
  try {
    order = await getOrderById(orderId);
  } catch {
    notFound();
  }

  if (!order || order.status !== "pending_manual_verification") {
    notFound();
  }

  const paymentNumber =
    process.env.MANUAL_PAYMENT_NUMBER?.trim() || "Unavailable";
  const amountText = Number.isInteger(Number(order.amount))
    ? String(Number(order.amount))
    : Number(order.amount).toFixed(2);
  const ussdCode = `*712*612***XX*${amountText}#`;
  const intentionCopy = sponsorshipIntentionCopy(order);

  return (
    <main>
      <Section>
        <Container className="max-w-2xl space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Checkout
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Mobile money payment
            </h1>
            <p className="text-muted-foreground">
              Send the payment from your phone, then paste the SMS confirmation
              code below. We&apos;ll verify it before marking your order
              complete.
            </p>
            {intentionCopy ? (
              <p className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm leading-relaxed text-foreground">
                {intentionCopy}
              </p>
            ) : null}
          </div>

          <div className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-xs">
            <h2 className="font-heading text-xl font-semibold">Instructions</h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-medium text-foreground">Amount</dt>
                <dd className="mt-1 text-muted-foreground">
                  {amountText} {order.currency}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Pay to number</dt>
                <dd className="mt-1 break-all font-mono text-base text-foreground">
                  {paymentNumber}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">USSD</dt>
                <dd className="mt-1 break-all font-mono text-base text-foreground">
                  {ussdCode}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Order reference</dt>
                <dd className="mt-1 break-all font-mono text-foreground">
                  {order.reference_id}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">
              Include the reference in the payment description when possible so
              we can match it faster. Nothing auto-renews — each contribution is
              a separate one-time mobile money payment.
            </p>
          </div>

          <div className="space-y-4 rounded-xl border border-border bg-card p-5 shadow-xs">
            <h2 className="font-heading text-xl font-semibold">
              After you pay
            </h2>
            <ManualInstructionsForm orderId={order.id} />
          </div>

          <p className="text-sm text-muted-foreground">
            Need help?{" "}
            <Link
              href="/contact"
              className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Contact us
            </Link>
            .
          </p>
        </Container>
      </Section>
    </main>
  );
}
