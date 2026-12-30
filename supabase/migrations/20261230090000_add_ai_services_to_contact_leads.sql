ALTER TABLE public.contact_leads DROP CONSTRAINT IF EXISTS contact_leads_service_interest_check;
ALTER TABLE public.contact_leads ADD CONSTRAINT contact_leads_service_interest_check
  CHECK (service_interest IN ('Website Design & Development', 'Custom Systems & Software', 'Digital Visibility & SEO', 'Business Automation Tools', 'Maintenance & Support Plans', 'AI Solutions', 'AI Consultation', 'Not sure yet'));
