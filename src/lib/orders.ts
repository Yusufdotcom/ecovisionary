import type { OrderRow, OrderStatus, OrderType } from "@/lib/database.types";
import {
  advanceNextContactDate,
  computeNextContactDate,
  type IntendedFrequency,
} from "@/lib/frequency";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function createPendingOrder(input: {
  type: OrderType;
  itemRef: string;
  amount: number;
  currency: string;
  referenceId: string;
  description?: string | null;
  intendedFrequency?: IntendedFrequency;
  status?: Extract<OrderStatus, "pending" | "pending_manual_verification">;
}): Promise<Pick<OrderRow, "id" | "reference_id">> {
  const intendedFrequency: IntendedFrequency =
    input.type === "sponsorship"
      ? (input.intendedFrequency ?? "one_time")
      : "one_time";
  const nextContactDate = computeNextContactDate(intendedFrequency);
  const outreachComplete = intendedFrequency === "one_time";
  const status = input.status ?? "pending";

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .insert({
      type: input.type,
      item_ref: input.itemRef,
      amount: input.amount,
      currency: input.currency,
      status,
      reference_id: input.referenceId,
      description: input.description ?? null,
      intended_frequency: intendedFrequency,
      next_contact_date: nextContactDate,
      outreach_complete: outreachComplete,
    })
    .select("id, reference_id")
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to create order: ${error?.message ?? "unknown error"}`
    );
  }

  return data;
}

export async function getOrderById(orderId: string): Promise<OrderRow | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load order: ${error.message}`);
  }

  return data;
}

export async function getOrderByReferenceId(
  referenceId: string
): Promise<OrderRow | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("reference_id", referenceId)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load order by reference: ${error.message}`);
  }

  return data;
}

/**
 * Finalize a WaafiPay `pending` order. Returns null if the row was not pending
 * (missing, or already completed/failed — caller should treat as idempotent).
 */
export async function setWaafiPayOrderStatus(
  orderId: string,
  status: Extract<OrderStatus, "completed" | "failed">
): Promise<OrderRow | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId)
    .eq("status", "pending")
    .select("*")
    .maybeSingle();

  if (error) {
    throw new Error(
      `Failed to update WaafiPay order status: ${error.message}`
    );
  }

  return data;
}

export async function listOrdersByStatus(
  statuses: OrderStatus[]
): Promise<OrderRow[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .in("status", statuses)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to list orders: ${error.message}`);
  }

  return data ?? [];
}

export async function saveManualPaymentDetails(input: {
  orderId: string;
  phone: string;
  confirmationCode: string;
  email?: string;
}): Promise<OrderRow> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .update({
      buyer_phone: input.phone,
      confirmation_code: input.confirmationCode,
      buyer_email: input.email?.trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", input.orderId)
    .eq("status", "pending_manual_verification")
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to save payment details: ${error?.message ?? "order not found"}`
    );
  }

  return data;
}

export async function setOrderStatus(
  orderId: string,
  status: Extract<OrderStatus, "completed" | "failed">
): Promise<OrderRow> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId)
    .eq("status", "pending_manual_verification")
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to update order status: ${error?.message ?? "order not found"}`
    );
  }

  return data;
}

/**
 * Completed sponsorships due for manual outreach.
 * Excludes outreach_complete = true (incl. one-time) regardless of frequency.
 */
export async function listOrdersDueForOutreach(): Promise<OrderRow[]> {
  const today = new Date().toISOString().slice(0, 10);
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("status", "completed")
    .eq("type", "sponsorship")
    .eq("outreach_complete", false)
    .not("next_contact_date", "is", null)
    .lte("next_contact_date", today)
    .order("next_contact_date", { ascending: true });

  if (error) {
    throw new Error(`Failed to list outreach orders: ${error.message}`);
  }

  return data ?? [];
}

/** Advance next_contact_date by the order's intended frequency interval. */
export async function markOrderContacted(orderId: string): Promise<OrderRow> {
  const existing = await getOrderById(orderId);
  if (!existing) {
    throw new Error("Order not found");
  }
  if (existing.outreach_complete) {
    throw new Error("Outreach already complete for this order");
  }
  if (existing.intended_frequency === "one_time") {
    throw new Error("One-time orders are not contacted again");
  }

  const from = existing.next_contact_date ?? new Date().toISOString().slice(0, 10);
  const nextContactDate = advanceNextContactDate(
    existing.intended_frequency,
    from
  );

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .update({
      next_contact_date: nextContactDate,
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId)
    .eq("outreach_complete", false)
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to mark contacted: ${error?.message ?? "order not found"}`
    );
  }

  return data;
}

/** Stop future outreach (opt-out / last contribution). */
export async function markOutreachComplete(orderId: string): Promise<OrderRow> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .update({
      outreach_complete: true,
      next_contact_date: null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId)
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to complete outreach: ${error?.message ?? "order not found"}`
    );
  }

  return data;
}

export type ImpactStats = {
  treesPlanted: number;
  plantsGrowing: number;
  sponsors: number;
};

/** Pre-website movement baseline (EcoVisionary existed before the site). */
const IMPACT_BASELINE = {
  treesPlanted: 900,
  plantsGrowing: 780,
  sponsors: 1,
} as const;

/** Live public impact totals. Returns zeros if the row is missing. */
export async function getImpactStats(): Promise<ImpactStats> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("impact_counter")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to read impact counter: ${error.message}`);
  }

  if (!data) {
    return { ...IMPACT_BASELINE };
  }

  const row = data as {
    trees_count?: number;
    plants_growing_count?: number;
    sponsors_count?: number;
  };

  return {
    treesPlanted: Math.max(
      Number(row.trees_count ?? 0),
      IMPACT_BASELINE.treesPlanted
    ),
    plantsGrowing:
      row.plants_growing_count == null
        ? IMPACT_BASELINE.plantsGrowing
        : Math.max(
            Number(row.plants_growing_count),
            IMPACT_BASELINE.plantsGrowing
          ),
    sponsors:
      row.sponsors_count == null
        ? IMPACT_BASELINE.sponsors
        : Math.max(Number(row.sponsors_count), IMPACT_BASELINE.sponsors),
  };
}

/** @deprecated Prefer getImpactStats() */
export async function getImpactTreesCount(): Promise<number> {
  const stats = await getImpactStats();
  return stats.treesPlanted;
}

export async function incrementImpactCounter(
  by = 1,
  options?: { incrementSponsors?: boolean }
): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { data: current, error: readError } = await supabase
    .from("impact_counter")
    .select("trees_count, sponsors_count")
    .eq("id", 1)
    .single();

  if (readError || !current) {
    throw new Error(
      `Failed to read impact counter: ${readError?.message ?? "missing row"}`
    );
  }

  const nextTrees = current.trees_count + by;
  const nextSponsors = options?.incrementSponsors
    ? Number(current.sponsors_count) + by
    : Number(current.sponsors_count);

  const { data, error } = await supabase
    .from("impact_counter")
    .update({
      trees_count: nextTrees,
      sponsors_count: nextSponsors,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1)
    .select("trees_count")
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to increment impact counter: ${error?.message ?? "unknown"}`
    );
  }

  return data.trees_count;
}
