import { NextResponse } from "next/server";

import { sendBuyerOrderConfirmationEmail } from "@/lib/email";
import {
  getOrderById,
  incrementImpactCounter,
  markOrderContacted,
  markOutreachComplete,
  setOrderStatus,
} from "@/lib/orders";

type RouteContext = {
  params: Promise<{ id: string }>;
};

type Body = {
  action?: "verify" | "reject" | "mark_contacted" | "last_contribution";
};

function unauthorized(): NextResponse {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function isAdminAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected) return false;

  const header = request.headers.get("authorization");
  if (!header?.startsWith("Basic ")) return false;

  try {
    const decoded = atob(header.slice(6));
    const separator = decoded.indexOf(":");
    if (separator === -1) return false;
    const password = decoded.slice(separator + 1);
    return password === expected;
  } catch {
    return false;
  }
}

export async function POST(request: Request, context: RouteContext) {
  if (!isAdminAuthorized(request)) {
    return unauthorized();
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Body;
    const action = body.action;

    if (
      action !== "verify" &&
      action !== "reject" &&
      action !== "mark_contacted" &&
      action !== "last_contribution"
    ) {
      return NextResponse.json(
        {
          error:
            'action must be "verify", "reject", "mark_contacted", or "last_contribution"',
        },
        { status: 400 }
      );
    }

    const existing = await getOrderById(id);
    if (!existing) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (action === "mark_contacted" || action === "last_contribution") {
      if (existing.status !== "completed" || existing.type !== "sponsorship") {
        return NextResponse.json(
          {
            error:
              "Only completed sponsorship orders can be updated for outreach",
          },
          { status: 409 }
        );
      }

      const order =
        action === "mark_contacted"
          ? await markOrderContacted(id)
          : await markOutreachComplete(id);

      return NextResponse.json({ order });
    }

    if (existing.status !== "pending_manual_verification") {
      return NextResponse.json(
        { error: "Only pending manual orders can be verified or rejected" },
        { status: 409 }
      );
    }

    if (action === "reject") {
      const order = await setOrderStatus(id, "failed");
      return NextResponse.json({ order });
    }

    const order = await setOrderStatus(id, "completed");
    await incrementImpactCounter(1, {
      incrementSponsors: order.type === "sponsorship",
    });

    if (order.buyer_email) {
      await sendBuyerOrderConfirmationEmail({
        to: order.buyer_email,
        referenceId: order.reference_id,
        amount: Number(order.amount),
        currency: order.currency,
      });
    }

    return NextResponse.json({ order });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update order";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
