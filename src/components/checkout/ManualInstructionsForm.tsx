"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ManualInstructionsFormProps = {
  orderId: string;
};

const fieldClassName = cn(
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground",
  "placeholder:text-muted-foreground",
  "focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
);

export function ManualInstructionsForm({ orderId }: ManualInstructionsFormProps) {
  const [phone, setPhone] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    try {
      const response = await fetch("/api/checkout/manual-details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          phone,
          confirmationCode,
          email: email || undefined,
        }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Could not save payment details");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-xl border border-primary/20 bg-forest-50 px-5 py-6"
        role="status"
      >
        <h2 className="font-heading text-xl font-semibold text-foreground">
          We&apos;ll confirm your payment shortly
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thanks — we received your phone number and confirmation code. Our team
          will verify the payment against the statement. This is not a
          confirmation that payment is complete yet.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="phone" className="text-sm font-medium">
          Phone number used to send payment
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={fieldClassName}
          placeholder="e.g. 61xxxxxxx"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="confirmationCode" className="text-sm font-medium">
          Mobile money confirmation code (from SMS)
        </label>
        <input
          id="confirmationCode"
          name="confirmationCode"
          type="text"
          required
          value={confirmationCode}
          onChange={(event) => setConfirmationCode(event.target.value)}
          className={fieldClassName}
          placeholder="Paste the confirmation code"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email for receipt (optional)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClassName}
          placeholder="you@example.com"
        />
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Submitting…" : "Submit payment details"}
      </Button>
    </form>
  );
}
