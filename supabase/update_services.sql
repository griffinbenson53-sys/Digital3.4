-- Update Services
-- Run this to update the service name and features

UPDATE public.services
SET 
  name = 'Websites & Web Apps',
  features = ARRAY[
    'Mobile-first design', 
    'SEO optimized', 
    'CMS integration', 
    'Custom animations', 
    'Analytics setup',
    'API development',
    'Database management'
  ]
WHERE name = 'Performance Websites & Web Apps';

-- Verify the update
SELECT 
  '✅ Service Updated' as status,
  name,
  features
FROM public.services
WHERE name = 'Websites & Web Apps';
