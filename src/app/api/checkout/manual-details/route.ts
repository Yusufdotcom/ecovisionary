import { NextResponse } from "next/server";

import { sendAdminPendingOrderEmail } from "@/lib/email";
import { getOrderById, saveManualPaymentDetails } from "@/lib/orders";

type Body = {
  orderId?: string;
  phone?: string;
  confirmationCode?: string;
  email?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const orderId = body.orderId?.trim();
    const phone = body.phone?.trim();
    const confirmationCode = body.confirmationCode?.trim();
    const email = body.email?.trim();

    if (!orderId || !phone || !confirmationCode) {
      return NextResponse.json(
        { error: "orderId, phone, and confirmationCode are required" },
        { status: 400 }
      );
    }

    const existing = await getOrderById(orderId);
    if (!existing) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    if (existing.status !== "pending_manual_verification") {
      return NextResponse.json(
        { error: "Order is not awaiting manual verification" },
        { status: 409 }
      );
    }

    const order = await saveManualPaymentDetails({
      orderId,
      phone,
      confirmationCode,
      email,
    });

    await sendAdminPendingOrderEmail({
      orderId: order.id,
      referenceId: order.reference_id,
      amount: Number(order.amount),
      currency: order.currency,
      phone,
      confirmationCode,
    });

    return NextResponse.json({
      ok: true,
      message: "We'll confirm your payment shortly",
      status: order.status,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save payment details";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
