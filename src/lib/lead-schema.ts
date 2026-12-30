import { z } from "zod";

/** Shared by the contact form and the email function; mirrors the contact_leads table checks. */
export const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  business_name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  service_interest: z.enum([
    "Website Design & Development",
    "Custom Systems & Software",
    "Digital Visibility & SEO",
    "Business Automation Tools",
    "Maintenance & Support Plans",
    "AI Solutions",
    "AI Consultation",
    "Not sure yet",
  ]),
  message: z.string().trim().min(10).max(2000),
});

export type Lead = z.infer<typeof leadSchema>;
