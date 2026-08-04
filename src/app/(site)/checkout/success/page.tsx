import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Payment successful",
  description: "Thank you — your EcoVisionary payment was successful.",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{
    referenceId?: string;
    reference_id?: string;
    orderId?: string;
    order_id?: string;
  }>;
};

function pickReference(
  params: Awaited<PageProps["searchParams"]>
): string | null {
  const value =
    params.referenceId?.trim() ||
    params.reference_id?.trim() ||
    params.orderId?.trim() ||
    params.order_id?.trim();
  return value || null;
}

export default async function CheckoutSuccessPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const reference = pickReference(params);

  return (
    <main>
      <Section>
        <Container className="max-w-2xl space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Checkout
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Thank you
            </h1>
            <p className="text-muted-foreground">
              Your payment was successful. If you left an email, a confirmation
              will follow once we finish processing — and your support helps the
              garden keep growing.
            </p>
            {reference ? (
              <p className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-foreground">
                <span className="font-medium">Reference:</span>{" "}
                <span className="break-all font-mono">{reference}</span>
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/sponsor"
              className={cn(
                buttonVariants({
                  className:
                    "bg-accent text-accent-foreground hover:bg-accent/90",
                })
              )}
            >
              Sponsor a tree
            </Link>
            <Link
              href="/shop"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Visit the shop
            </Link>
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              Back home
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
