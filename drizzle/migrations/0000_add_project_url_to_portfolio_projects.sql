ALTER TABLE public.portfolio_projects ADD COLUMN project_url text;
COMMENT ON COLUMN public.portfolio_projects.project_url IS 'Optional live link to the published project';