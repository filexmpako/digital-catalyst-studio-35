import { supabase } from "@/integrations/supabase/client";
import type { Lead } from "@/lib/lead-schema";

const CHECK_VIOLATION = "23514";

/**
 * Saves a contact enquiry. A database without the AI services migration rejects the AI service
 * names, so those are stored as "Not sure yet" with the service noted in the message instead of
 * losing the enquiry. The fallback can go once the migration is applied everywhere.
 */
export async function saveLead(lead: Lead) {
  const result = await supabase.from("contact_leads").insert(lead);
  if (result.error?.code !== CHECK_VIOLATION || !lead.service_interest.startsWith("AI ")) {
    return result;
  }
  return supabase.from("contact_leads").insert({
    ...lead,
    service_interest: "Not sure yet",
    message: `[${lead.service_interest}] ${lead.message}`.slice(0, 2000),
  });
}
