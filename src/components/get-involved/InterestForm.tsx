"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type InterestType = "volunteer" | "partner";

type FormState = {
  name: string;
  email: string;
  interest: InterestType;
  organization: string;
  message: string;
  isAdult: boolean;
};

const initialState: FormState = {
  name: "",
  email: "",
  interest: "volunteer",
  organization: "",
  message: "",
  isAdult: false,
};

const fieldClassName = cn(
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground",
  "placeholder:text-muted-foreground",
  "focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
);

export function InterestForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField<K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setSubmitted(false);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.isAdult || pending) return;

    setPending(true);
    setError(null);
    setSubmitted(false);

    try {
      const response = await fetch("/api/get-involved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          interest: form.interest,
          organization: form.organization.trim() || undefined,
          message: form.message.trim(),
          isAdult: form.isAdult,
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? "Could not send your interest form");
      }

      setSubmitted(true);
      setForm(initialState);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send form");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-2xl">
          Share your interest
        </CardTitle>
        <CardDescription className="text-base">
          For adult volunteers and partners only. We do not collect personal
          information from children through this form.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <label className="block space-y-2">
            <span className="text-sm font-medium">Full name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={fieldClassName}
              placeholder="Your name"
              disabled={pending}
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={fieldClassName}
              placeholder="you@example.com"
              disabled={pending}
            />
          </label>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium">I want to</legend>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="interest"
                  value="volunteer"
                  checked={form.interest === "volunteer"}
                  onChange={() => updateField("interest", "volunteer")}
                  className="size-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  disabled={pending}
                />
                Volunteer
              </label>
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="interest"
                  value="partner"
                  checked={form.interest === "partner"}
                  onChange={() => updateField("interest", "partner")}
                  className="size-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  disabled={pending}
                />
                Partner with us
              </label>
            </div>
          </fieldset>

          {form.interest === "partner" ? (
            <label className="block space-y-2">
              <span className="text-sm font-medium">
                Organization{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </span>
              <input
                type="text"
                name="organization"
                value={form.organization}
                onChange={(e) => updateField("organization", e.target.value)}
                className={fieldClassName}
                placeholder="Organization name"
                disabled={pending}
              />
            </label>
          ) : null}

          <label className="block space-y-2">
            <span className="text-sm font-medium">Message</span>
            <textarea
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              className={cn(fieldClassName, "h-auto min-h-28 resize-y py-2")}
              placeholder="Tell us how you'd like to help"
              disabled={pending}
            />
          </label>

          <label className="flex items-start gap-3 text-sm leading-relaxed">
            <input
              type="checkbox"
              name="isAdult"
              checked={form.isAdult}
              onChange={(e) => updateField("isAdult", e.target.checked)}
              required
              className="mt-1 size-4 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              disabled={pending}
            />
            <span>
              I confirm I am an adult (18+) submitting this interest form for
              myself or my organization.
            </span>
          </label>

          <Button
            type="submit"
            size="lg"
            className="w-full sm:w-auto"
            disabled={pending || !form.isAdult}
          >
            {pending ? "Sending…" : "Send interest"}
          </Button>

          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}

          {submitted ? (
            <p
              className="rounded-md bg-muted px-3 py-2 text-sm"
              role="status"
            >
              Thanks — we received your interest and will be in touch by email.
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
