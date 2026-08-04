import type { Metadata } from "next";

import { OrdersAdmin, type AdminOrdersTab } from "@/components/admin/OrdersAdmin";
import {
  listOrdersByStatus,
  listOrdersDueForOutreach,
} from "@/lib/orders";

export const metadata: Metadata = {
  title: "Orders | EcoVisionary Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function AdminOrdersPage({ searchParams }: PageProps) {
  const { tab: tabParam } = await searchParams;
  const tab: AdminOrdersTab =
    tabParam === "outreach" ? "outreach" : "pending";

  let pendingOrders: Awaited<ReturnType<typeof listOrdersByStatus>> = [];
  let outreachOrders: Awaited<ReturnType<typeof listOrdersDueForOutreach>> = [];
  let loadError: string | null = null;

  try {
    const [pending, outreach] = await Promise.all([
      listOrdersByStatus(["pending_manual_verification"]),
      listOrdersDueForOutreach(),
    ]);
    pendingOrders = pending;
    outreachOrders = outreach;
  } catch (error) {
    loadError =
      error instanceof Error ? error.message : "Could not load orders";
  }

  return (
    <main className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Orders
        </h1>
        <p className="text-muted-foreground">
          {tab === "pending"
            ? "Verify mobile money payments against the phone statement, then mark verified or reject."
            : "Completed sponsorships whose next contact date has passed. Reach out manually — nothing charges automatically."}
        </p>
      </div>
      {loadError ? (
        <p className="text-sm text-destructive" role="alert">
          {loadError}
        </p>
      ) : (
        <OrdersAdmin
          tab={tab}
          pendingOrders={pendingOrders}
          outreachOrders={outreachOrders}
        />
      )}
    </main>
  );
}
