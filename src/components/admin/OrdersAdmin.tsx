"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { OrderRow } from "@/lib/database.types";
import {
  frequencyLabel,
  outreachBadge,
} from "@/lib/frequency";

export type AdminOrdersTab = "pending" | "outreach";

type OrdersAdminProps = {
  tab: AdminOrdersTab;
  pendingOrders: OrderRow[];
  outreachOrders: OrderRow[];
};

type AdminAction =
  | "verify"
  | "reject"
  | "mark_contacted"
  | "last_contribution";

function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-md border border-border bg-muted/50 px-2 py-0.5 text-xs font-medium text-foreground">
      {children}
    </span>
  );
}

function contactLabel(order: OrderRow): string {
  return order.buyer_email?.trim() || order.buyer_phone?.trim() || "—";
}

function tierLabel(order: OrderRow): string {
  return order.description?.replace(/^Sponsorship:\s*/i, "") || order.item_ref;
}

export function OrdersAdmin({
  tab,
  pendingOrders,
  outreachOrders,
}: OrdersAdminProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);

  async function runAction(orderId: string, action: AdminAction) {
    setBusyId(orderId);
    setError(null);

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ action }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Update failed");
      }

      setHiddenIds((current) =>
        current.includes(orderId) ? current : [...current, orderId]
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  }

  const source = tab === "pending" ? pendingOrders : outreachOrders;
  const orders = source.filter((order) => !hiddenIds.includes(order.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <Link
          href="/admin/orders"
          className={
            tab === "pending"
              ? "rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              : "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          }
        >
          Pending verification ({pendingOrders.length})
        </Link>
        <Link
          href="/admin/orders?tab=outreach"
          className={
            tab === "outreach"
              ? "rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              : "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          }
        >
          Due for outreach ({outreachOrders.length})
        </Link>
      </div>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {orders.length === 0 ? (
        <p className="text-muted-foreground">
          {tab === "pending"
            ? "No orders awaiting manual verification."
            : "No sponsorships due for outreach."}
        </p>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li
              key={order.id}
              className="rounded-xl border border-border bg-card p-4 shadow-xs"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="break-all font-heading text-lg font-semibold text-foreground">
                      {order.reference_id}
                    </p>
                    {order.type === "sponsorship" ||
                    order.status === "completed" ? (
                      <Badge>{outreachBadge(order)}</Badge>
                    ) : null}
                  </div>

                  {tab === "outreach" ? (
                    <>
                      <p>
                        <span className="font-medium">Name / contact:</span>{" "}
                        {contactLabel(order)}
                      </p>
                      <p>
                        <span className="font-medium">Phone:</span>{" "}
                        {order.buyer_phone || "—"}
                      </p>
                      <p>
                        <span className="font-medium">Tier:</span>{" "}
                        {tierLabel(order)}
                      </p>
                      <p>
                        <span className="font-medium">Frequency:</span>{" "}
                        {frequencyLabel(order.intended_frequency)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Next contact was{" "}
                        {order.next_contact_date
                          ? new Date(
                              `${order.next_contact_date}T12:00:00.000Z`
                            ).toLocaleDateString()
                          : "—"}{" "}
                        · {Number(order.amount)} {order.currency}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-muted-foreground">
                        {Number(order.amount)} {order.currency} · {order.type} ·{" "}
                        {order.item_ref}
                      </p>
                      <p>
                        <span className="font-medium">Phone:</span>{" "}
                        {order.buyer_phone || "—"}
                      </p>
                      <p>
                        <span className="font-medium">Confirmation:</span>{" "}
                        {order.confirmation_code || "—"}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        {order.buyer_email || "—"}
                      </p>
                      {order.type === "sponsorship" ? (
                        <p>
                          <span className="font-medium">Frequency:</span>{" "}
                          {frequencyLabel(order.intended_frequency)}
                        </p>
                      ) : null}
                      <p className="text-xs text-muted-foreground">
                        Created {new Date(order.created_at).toLocaleString()}
                      </p>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {tab === "pending" ? (
                    <>
                      <Button
                        type="button"
                        disabled={
                          busyId === order.id || !order.confirmation_code
                        }
                        onClick={() => runAction(order.id, "verify")}
                      >
                        Mark Verified
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={busyId === order.id}
                        onClick={() => runAction(order.id, "reject")}
                      >
                        Reject
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        type="button"
                        disabled={busyId === order.id}
                        onClick={() => runAction(order.id, "mark_contacted")}
                      >
                        Mark contacted
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={busyId === order.id}
                        onClick={() =>
                          runAction(order.id, "last_contribution")
                        }
                        className="h-auto whitespace-normal text-left"
                      >
                        This is their last contribution
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
