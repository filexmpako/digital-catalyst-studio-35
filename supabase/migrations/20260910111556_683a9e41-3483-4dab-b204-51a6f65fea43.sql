CREATE TABLE public.contact_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  business_name text NOT NULL CHECK (char_length(business_name) BETWEEN 2 AND 150),
  email text NOT NULL CHECK (char_length(email) <= 255),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 30),
  service_interest text NOT NULL CHECK (service_interest IN ('Website Design & Development', 'Custom Systems & Software', 'Digital Visibility & SEO', 'Business Automation Tools', 'Maintenance & Support Plans', 'Not sure yet')),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_leads TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_leads TO authenticated;
GRANT ALL ON public.contact_leads TO service_role;
ALTER TABLE public.contact_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a contact enquiry" ON public.contact_leads FOR INSERT TO anon, authenticated WITH CHECK (status = 'new');

CREATE TABLE public.portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name text NOT NULL CHECK (char_length(business_name) BETWEEN 2 AND 150),
  category text NOT NULL CHECK (category IN ('Websites', 'Systems', 'E-commerce')),
  project_type text NOT NULL CHECK (char_length(project_type) BETWEEN 2 AND 100),
  result text NOT NULL CHECK (char_length(result) BETWEEN 10 AND 500),
  image_label text NOT NULL CHECK (char_length(image_label) BETWEEN 2 AND 100),
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.portfolio_projects TO anon, authenticated;
GRANT ALL ON public.portfolio_projects TO service_role;
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published portfolio projects are public" ON public.portfolio_projects FOR SELECT TO anon, authenticated USING (is_published = true);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER set_contact_leads_updated_at
BEFORE UPDATE ON public.contact_leads
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_portfolio_projects_updated_at
BEFORE UPDATE ON public.portfolio_projects
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.portfolio_projects (business_name, category, project_type, result, image_label, display_order, is_published) VALUES
('Kibo Safari Co. — Sample Project', 'Websites', 'Website Redesign', 'Rebuilt their online presence with a modern, mobile-friendly site that improved customer inquiries.', 'Sample travel website interface', 1, true),
('AfyaConnect Clinic — Sample Project', 'Systems', 'Custom Booking System', 'Built a booking and payment system that eliminated manual scheduling.', 'Sample healthcare booking dashboard', 2, true),
('Zuri Home Market — Sample Project', 'E-commerce', 'E-commerce Platform', 'Launched an online store enabling sales beyond their physical location.', 'Sample online shop interface', 3, true);