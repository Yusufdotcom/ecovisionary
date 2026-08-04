import type { OrderRow, OrderStatus } from "@/lib/database.types";
import { advanceNextContactDate } from "@/lib/frequency";
import { getSupabaseAdmin } from "@/lib/supabase";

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

export async function incrementImpactCounter(by = 1): Promise<number> {
  const supabase = getSupabaseAdmin();
  const { data: current, error: readError } = await supabase
    .from("impact_counter")
    .select("trees_count")
    .eq("id", 1)
    .single();

  if (readError || !current) {
    throw new Error(
      `Failed to read impact counter: ${readError?.message ?? "missing row"}`
    );
  }

  const next = current.trees_count + by;
  const { data, error } = await supabase
    .from("impact_counter")
    .update({
      trees_count: next,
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
