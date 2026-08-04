import { NextResponse } from "next/server";

import { sendGetInvolvedInterestEmail } from "@/lib/email";

type Body = {
  name?: string;
  email?: string;
  interest?: string;
  organization?: string;
  message?: string;
  isAdult?: boolean;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const organization = body.organization?.trim() || undefined;
    const message = body.message?.trim() ?? "";
    const interest =
      body.interest === "partner" || body.interest === "volunteer"
        ? body.interest
        : null;

    if (!body.isAdult) {
      return NextResponse.json(
        { error: "Adult confirmation is required" },
        { status: 400 }
      );
    }
    if (!name || name.length > 120) {
      return NextResponse.json(
        { error: "A valid name is required" },
        { status: 400 }
      );
    }
    if (!email || !isValidEmail(email) || email.length > 254) {
      return NextResponse.json(
        { error: "A valid email is required" },
        { status: 400 }
      );
    }
    if (!interest) {
      return NextResponse.json(
        { error: 'interest must be "volunteer" or "partner"' },
        { status: 400 }
      );
    }
    if (!message || message.length > 4000) {
      return NextResponse.json(
        { error: "A message is required" },
        { status: 400 }
      );
    }
    if (organization && organization.length > 200) {
      return NextResponse.json(
        { error: "Organization name is too long" },
        { status: 400 }
      );
    }

    await sendGetInvolvedInterestEmail({
      name,
      email,
      interest,
      organization: interest === "partner" ? organization : undefined,
      message,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not send interest form";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
