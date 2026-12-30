import type { Tables } from "@/integrations/supabase/types";

export type LeadRow = Tables<"contact_leads">;

export const LEAD_STATUSES = ["new", "contacted", "qualified", "closed"] as const;

/** Turns a number as customers type it (0742..., +255 742...) into the form wa.me needs. */
export function toWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  if (digits.startsWith("0")) return `255${digits.slice(1)}`;
  if (digits.length === 9) return `255${digits}`;
  return digits;
}

const CSV_COLUMNS = [
  "created_at",
  "name",
  "business_name",
  "email",
  "phone",
  "service_interest",
  "status",
  "message",
  "admin_notes",
] as const;

export function leadsToCsv(leads: LeadRow[]) {
  const cell = (value: string | null) => {
    // Visitors write these values, so stop spreadsheets from running them as formulas.
    const safe = (value ?? "").replace(/^(?=[=+\-@\t\r])/, "'");
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return [
    CSV_COLUMNS.join(","),
    ...leads.map((lead) => CSV_COLUMNS.map((column) => cell(lead[column])).join(",")),
  ].join("\r\n");
}
