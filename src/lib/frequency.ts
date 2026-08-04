export type IntendedFrequency =
  | "one_time"
  | "monthly"
  | "quarterly"
  | "yearly";

export const FREQUENCY_OPTIONS: Array<{
  value: IntendedFrequency;
  label: string;
}> = [
  { value: "one_time", label: "One-time" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "yearly", label: "Yearly" },
];

export function isIntendedFrequency(value: unknown): value is IntendedFrequency {
  return (
    value === "one_time" ||
    value === "monthly" ||
    value === "quarterly" ||
    value === "yearly"
  );
}

export function frequencyLabel(frequency: IntendedFrequency): string {
  switch (frequency) {
    case "monthly":
      return "monthly";
    case "quarterly":
      return "quarterly";
    case "yearly":
      return "yearly";
    default:
      return "one-time";
  }
}

function addInterval(from: Date, frequency: IntendedFrequency): Date {
  const next = new Date(from);
  if (frequency === "monthly") {
    next.setMonth(next.getMonth() + 1);
  } else if (frequency === "quarterly") {
    next.setMonth(next.getMonth() + 3);
  } else if (frequency === "yearly") {
    next.setFullYear(next.getFullYear() + 1);
  }
  return next;
}

/** ISO date (YYYY-MM-DD) or null for one-time. */
export function computeNextContactDate(
  frequency: IntendedFrequency,
  from: Date = new Date()
): string | null {
  if (frequency === "one_time") return null;
  return addInterval(from, frequency).toISOString().slice(0, 10);
}

export function advanceNextContactDate(
  frequency: IntendedFrequency,
  from: string | Date = new Date()
): string | null {
  if (frequency === "one_time") return null;
  const base = typeof from === "string" ? new Date(`${from}T12:00:00.000Z`) : from;
  return addInterval(base, frequency).toISOString().slice(0, 10);
}

export function formatContactDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${isoDate}T12:00:00.000Z`));
}

export function outreachBadge(order: {
  intended_frequency: IntendedFrequency;
  next_contact_date: string | null;
  outreach_complete: boolean;
}): string {
  if (order.intended_frequency === "one_time" || order.outreach_complete) {
    if (order.intended_frequency === "one_time") {
      return "One-time — done";
    }
    return "Recurring — outreach complete";
  }

  if (order.next_contact_date) {
    return `Recurring — next contact ${formatContactDate(order.next_contact_date)}`;
  }

  return "Recurring — no contact date";
}
