import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type SiteSettings = Omit<Tables<"site_settings">, "id" | "updated_at">;

/** Shown until the saved settings load, or if they can't be loaded. */
export const DEFAULT_SETTINGS: SiteSettings = {
  starter_price: "TSh 50,000",
  growth_price: "TSh 250,000",
  enterprise_price: "TSh 550,000",
  ai_solutions_price: "",
  ai_consultation_price: "",
  phone: "+255 742 898 915",
  whatsapp: "255742898915",
  email: "Rehobothtechtz@gmail.com",
  instagram_url: "https://www.instagram.com/rehobothtecbnologiestz/",
};

export const SETTINGS_KEY = ["site-settings"];

export async function fetchSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase
    .from("site_settings")
    .select(
      "starter_price,growth_price,enterprise_price,ai_solutions_price,ai_consultation_price,phone,whatsapp,email,instagram_url",
    )
    .single();
  if (error) throw error;
  return data;
}

export function useSiteSettings(): SiteSettings {
  const { data } = useQuery({
    queryKey: SETTINGS_KEY,
    queryFn: fetchSettings,
    retry: false,
    staleTime: 5 * 60_000,
  });
  return data ?? DEFAULT_SETTINGS;
}

export function whatsappLink(number: string, message?: string) {
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
