import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Payment unsuccessful",
  description:
    "Your EcoVisionary payment did not complete. You can try again or contact us.",
  robots: { index: false, follow: false },
};

type PageProps = {
  searchParams: Promise<{
    referenceId?: string;
    reference_id?: string;
    orderId?: string;
    order_id?: string;
    message?: string;
    responseMsg?: string;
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

export default async function CheckoutFailurePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const reference = pickReference(params);
  const message =
    params.message?.trim() || params.responseMsg?.trim() || null;

  return (
    <main>
      <Section>
        <Container className="max-w-2xl space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-medium tracking-wide text-primary uppercase">
              Checkout
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Payment not completed
            </h1>
            <p className="text-muted-foreground">
              We couldn&apos;t confirm this payment. No charge should have gone
              through — you can try again from the shop or sponsor page, or
              reach out if something looks wrong.
            </p>
            {message ? (
              <p className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-foreground">
                {message}
              </p>
            ) : null}
            {reference ? (
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Reference:</span>{" "}
                <span className="break-all font-mono">{reference}</span>
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className={cn(
                buttonVariants({
                  className:
                    "bg-accent text-accent-foreground hover:bg-accent/90",
                })
              )}
            >
              Try the shop again
            </Link>
            <Link
              href="/sponsor"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Sponsor a tree
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              Contact us
            </Link>
          </div>
        </Container>
      </Section>
    </main>
  );
}
