import { NextResponse } from "next/server";

import { sendBuyerOrderConfirmationEmail } from "@/lib/email";
import {
  getOrderByReferenceId,
  incrementImpactCounter,
  setWaafiPayOrderStatus,
} from "@/lib/orders";
import { waafiPayProvider } from "@/lib/payments";

const FAILURE_STATUSES = new Set([
  "FAILED",
  "DECLINED",
  "CANCELED",
  "CANCELLED",
  "EXPIRED",
  "TIMEOUT",
]);

function header(request: Request, name: string): string {
  return request.headers.get(name)?.trim() ?? "";
}

export async function POST(request: Request) {
  const rawBody = await request.text();

  let eventName: string | undefined;
  try {
    const peek = JSON.parse(rawBody) as { event?: unknown };
    eventName = typeof peek.event === "string" ? peek.event : undefined;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Registration ping — unsigned; acknowledge without HMAC verification.
  if (eventName === "webhook.test") {
    return NextResponse.json({ ok: true, event: "webhook.test" });
  }

  const timestamp = header(request, "x-webhook-timestamp");
  const eventId = header(request, "x-webhook-event-id");
  const signature = header(request, "x-webhook-signature");

  let verified = false;
  try {
    verified = waafiPayProvider.verifyWebhook({
      rawBody,
      timestamp,
      eventId,
      signature,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook verification failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  if (!verified) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const payload = waafiPayProvider.parseWebhookPayload(rawBody);

    if (payload.event === "refund") {
      return NextResponse.json({
        ok: true,
        event: payload.event,
        handled: false,
        reason: "refund events are acknowledged but not applied yet",
      });
    }

    if (payload.event !== "authorization") {
      return NextResponse.json({
        ok: true,
        event: payload.event,
        handled: false,
        reason: "unhandled event type",
      });
    }

    const payment = payload.payment;
    if (!payment) {
      return NextResponse.json(
        { error: "authorization webhook missing payment payload" },
        { status: 400 }
      );
    }

    const order = await getOrderByReferenceId(payment.referenceId);
    if (!order) {
      return NextResponse.json(
        { error: "No matching order for referenceId", referenceId: payment.referenceId },
        { status: 404 }
      );
    }

    if (order.status === "completed" || order.status === "failed") {
      return NextResponse.json({
        ok: true,
        event: payload.event,
        eventId,
        orderId: order.id,
        status: order.status,
        alreadyFinalized: true,
      });
    }

    const paymentStatus = payment.status.toUpperCase();

    if (paymentStatus === "APPROVED") {
      const updated = await setWaafiPayOrderStatus(order.id, "completed");
      if (!updated) {
        const latest = await getOrderByReferenceId(payment.referenceId);
        return NextResponse.json({
          ok: true,
          event: payload.event,
          eventId,
          orderId: order.id,
          status: latest?.status ?? order.status,
          alreadyFinalized: true,
        });
      }

      await incrementImpactCounter(1, {
        incrementSponsors: updated.type === "sponsorship",
      });

      let confirmationEmailSent = false;
      if (updated.buyer_email) {
        try {
          await sendBuyerOrderConfirmationEmail({
            to: updated.buyer_email,
            referenceId: updated.reference_id,
            amount: Number(updated.amount),
            currency: updated.currency,
          });
          confirmationEmailSent = true;
        } catch (emailError) {
          console.error(
            "WaafiPay webhook: confirmation email failed",
            emailError
          );
        }
      }

      return NextResponse.json({
        ok: true,
        event: payload.event,
        eventId,
        orderId: updated.id,
        status: updated.status,
        confirmationEmailSent,
      });
    }

    if (FAILURE_STATUSES.has(paymentStatus)) {
      const updated = await setWaafiPayOrderStatus(order.id, "failed");
      if (!updated) {
        const latest = await getOrderByReferenceId(payment.referenceId);
        return NextResponse.json({
          ok: true,
          event: payload.event,
          eventId,
          orderId: order.id,
          status: latest?.status ?? order.status,
          alreadyFinalized: true,
        });
      }

      return NextResponse.json({
        ok: true,
        event: payload.event,
        eventId,
        orderId: updated.id,
        status: updated.status,
      });
    }

    return NextResponse.json({
      ok: true,
      event: payload.event,
      eventId,
      orderId: order.id,
      handled: false,
      reason: `unhandled payment status: ${payment.status}`,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook processing failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
