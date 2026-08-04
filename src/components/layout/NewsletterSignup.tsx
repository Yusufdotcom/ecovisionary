"use client";

import { Button } from "@/components/ui/button";

export function NewsletterSignup() {
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
      }}
      noValidate
    >
      <label className="block space-y-2">
        <span className="text-sm font-medium text-forest-100">Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="h-10 w-full rounded-md border border-forest-700 bg-forest-800 px-3 text-sm text-white placeholder:text-forest-200 focus-visible:border-sun-400 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sun-400/40"
        />
      </label>
      <Button
        type="submit"
        className="w-full bg-sun-500 text-accent-foreground hover:bg-sun-400"
      >
        Subscribe
      </Button>
    </form>
  );
}
