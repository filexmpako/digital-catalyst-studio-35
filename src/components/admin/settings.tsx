import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toWhatsAppNumber } from "@/lib/lead-tools";
import { fetchSettings, SETTINGS_KEY, type SiteSettings } from "@/lib/site-settings";
import { FormField, LoadError, Loading } from "./shared";

const price = z.string().trim().min(1, "Enter a price").max(60);
const optionalPrice = z.string().trim().max(60);

const settingsSchema = z.object({
  starter_price: price,
  growth_price: price,
  enterprise_price: price,
  ai_solutions_price: optionalPrice,
  ai_consultation_price: optionalPrice,
  phone: z.string().trim().min(7, "Enter a phone number").max(30),
  whatsapp: z
    .string()
    .transform(toWhatsAppNumber)
    .refine((v) => /^[1-9]\d{7,14}$/.test(v), { message: "Enter a full number, e.g. 255..." }),
  email: z.string().trim().email("Enter a valid email").max(255),
  instagram_url: z
    .string()
    .trim()
    .max(300)
    .refine((v) => /^https:\/\//i.test(v) && URL.canParse(v), {
      message: "Enter a full link starting with https://",
    }),
});

type Field = { name: keyof SiteSettings; label: string; hint?: string };

const groups: { title: string; fields: Field[] }[] = [
  {
    title: "Package prices",
    fields: [
      { name: "starter_price", label: "Starter" },
      { name: "growth_price", label: "Growth" },
      {
        name: "enterprise_price",
        label: "Enterprise",
        hint: "Also shown on the System Development page",
      },
    ],
  },
  {
    title: "AI service prices",
    fields: [
      {
        name: "ai_solutions_price",
        label: "AI Solutions",
        hint: "Leave empty to say the price is confirmed first",
      },
      {
        name: "ai_consultation_price",
        label: "AI Consultation",
        hint: "Leave empty to say the fee is confirmed first",
      },
    ],
  },
  {
    title: "Contact details",
    fields: [
      { name: "phone", label: "Phone shown on the website" },
      { name: "whatsapp", label: "WhatsApp number" },
      { name: "email", label: "Email shown on the website" },
      { name: "instagram_url", label: "Instagram link" },
    ],
  },
];

export function Settings() {
  const queryClient = useQueryClient();
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [busy, setBusy] = useState(false);
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: SETTINGS_KEY,
    queryFn: fetchSettings,
  });

  if (isPending) return <Loading />;
  if (isError) return <LoadError what="settings" onRetry={() => void refetch()} />;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = settingsSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      toast.error("Please correct the marked fields.");
      return;
    }
    setErrors({});
    setBusy(true);
    const { error } = await supabase
      .from("site_settings")
      .update(parsed.data)
      .eq("id", true)
      .select("id")
      .single();
    setBusy(false);
    if (error) {
      toast.error("Couldn't save. Please try again.");
      return;
    }
    queryClient.setQueryData(SETTINGS_KEY, parsed.data);
    toast.success("Your website has been updated");
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {groups.map((group) => (
        <fieldset key={group.title} className="rounded-xl border border-border bg-card p-6">
          <legend className="float-left mb-4 w-full text-lg font-extrabold">{group.title}</legend>
          <div className="clear-both grid gap-5 sm:grid-cols-2">
            {group.fields.map((field) => (
              <FormField
                key={field.name}
                label={field.label}
                error={errors[field.name]?.[0]}
                {...(field.hint ? { hint: field.hint } : {})}
              >
                <Input name={field.name} defaultValue={data[field.name]} />
              </FormField>
            ))}
          </div>
        </fieldset>
      ))}
      <Button type="submit" disabled={busy}>
        {busy ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
