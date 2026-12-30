-- Who may use /admin. Rows are added from the database only: no policy lets an account grant itself access.
CREATE TABLE public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.admin_users FROM anon, authenticated;
GRANT ALL ON public.admin_users TO service_role;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Takes no argument, so a caller can only ask about their own account.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid());
$$;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

-- Enquiries
ALTER TABLE public.contact_leads ADD COLUMN admin_notes text CHECK (char_length(admin_notes) <= 5000);
DROP POLICY "Anyone can submit a contact enquiry" ON public.contact_leads;
CREATE POLICY "Anyone can submit a contact enquiry" ON public.contact_leads
  FOR INSERT TO anon, authenticated WITH CHECK (status = 'new' AND admin_notes IS NULL);
CREATE POLICY "Admins can read enquiries" ON public.contact_leads
  FOR SELECT TO authenticated USING ((SELECT public.is_admin()));
CREATE POLICY "Admins can update enquiries" ON public.contact_leads
  FOR UPDATE TO authenticated USING ((SELECT public.is_admin())) WITH CHECK ((SELECT public.is_admin()));
CREATE POLICY "Admins can delete enquiries" ON public.contact_leads
  FOR DELETE TO authenticated USING ((SELECT public.is_admin()));

-- Portfolio
GRANT INSERT, UPDATE, DELETE ON public.portfolio_projects TO authenticated;
ALTER TABLE public.portfolio_projects ADD CONSTRAINT portfolio_projects_project_url_check
  CHECK (project_url ~* '^https?://');
CREATE POLICY "Admins can read all projects" ON public.portfolio_projects
  FOR SELECT TO authenticated USING ((SELECT public.is_admin()));
CREATE POLICY "Admins can add projects" ON public.portfolio_projects
  FOR INSERT TO authenticated WITH CHECK ((SELECT public.is_admin()));
CREATE POLICY "Admins can update projects" ON public.portfolio_projects
  FOR UPDATE TO authenticated USING ((SELECT public.is_admin())) WITH CHECK ((SELECT public.is_admin()));
CREATE POLICY "Admins can delete projects" ON public.portfolio_projects
  FOR DELETE TO authenticated USING ((SELECT public.is_admin()));

-- Prices and contact details: always exactly one row
CREATE TABLE public.site_settings (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  starter_price text NOT NULL DEFAULT 'TSh 50,000' CHECK (char_length(starter_price) BETWEEN 1 AND 60),
  growth_price text NOT NULL DEFAULT 'TSh 250,000' CHECK (char_length(growth_price) BETWEEN 1 AND 60),
  enterprise_price text NOT NULL DEFAULT 'TSh 550,000' CHECK (char_length(enterprise_price) BETWEEN 1 AND 60),
  ai_solutions_price text NOT NULL DEFAULT '' CHECK (char_length(ai_solutions_price) <= 60),
  ai_consultation_price text NOT NULL DEFAULT '' CHECK (char_length(ai_consultation_price) <= 60),
  phone text NOT NULL DEFAULT '+255 742 898 915' CHECK (char_length(phone) BETWEEN 7 AND 30),
  whatsapp text NOT NULL DEFAULT '255742898915' CHECK (whatsapp ~ '^[1-9][0-9]{7,14}$'),
  email text NOT NULL DEFAULT 'Rehobothtechtz@gmail.com' CHECK (char_length(email) BETWEEN 3 AND 255),
  instagram_url text NOT NULL DEFAULT 'https://www.instagram.com/rehobothtecbnologiestz/' CHECK (instagram_url ~* '^https://' AND char_length(instagram_url) <= 300),
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO public.site_settings DEFAULT VALUES;
REVOKE ALL ON public.site_settings FROM anon, authenticated;
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT UPDATE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Site settings are public" ON public.site_settings
  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can update site settings" ON public.site_settings
  FOR UPDATE TO authenticated USING ((SELECT public.is_admin())) WITH CHECK ((SELECT public.is_admin()));
CREATE TRIGGER set_site_settings_updated_at
BEFORE UPDATE ON public.site_settings
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- TRUNCATE ignores row level security, so signed-in accounts and visitors must not hold it.
REVOKE TRUNCATE ON public.contact_leads, public.portfolio_projects FROM anon, authenticated;
