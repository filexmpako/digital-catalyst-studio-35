ALTER TABLE public.portfolio_projects ADD COLUMN project_url text;

UPDATE public.portfolio_projects
SET business_name = 'ShopeX+',
    project_type = 'Business Management System',
    result = 'Built a system that helps shop owners track sales, invoices, payments, expenses, and customer debts, with its own dashboard per business.',
    image_label = 'ShopeX+ business management dashboard',
    project_url = 'https://shopexplus.store'
WHERE business_name = 'AfyaConnect Clinic — Sample Project';
