-- Backfill: Create profiles for existing users who don't have profiles yet
INSERT INTO public.profiles (user_id, email, created_at)
SELECT 
  au.id,
  au.email,
  au.created_at
FROM auth.users au
LEFT JOIN public.profiles p ON p.user_id = au.id
WHERE p.id IS NULL
ON CONFLICT (user_id) DO NOTHING;

-- Backfill: Create user_roles for existing users who don't have roles yet
INSERT INTO public.user_roles (user_id, role, created_at)
SELECT 
  au.id,
  'user'::app_role,
  au.created_at
FROM auth.users au
LEFT JOIN public.user_roles ur ON ur.user_id = au.id
WHERE ur.id IS NULL
ON CONFLICT (user_id, role) DO NOTHING;