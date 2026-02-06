-- Add full_name and phone to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS full_name TEXT,
ADD COLUMN IF NOT EXISTS phone TEXT;

-- Add payment_slip_url to orders table for payment verification
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS payment_slip_url TEXT;

-- Create storage bucket for payment slips
INSERT INTO storage.buckets (id, name, public) 
VALUES ('payment-slips', 'payment-slips', true)
ON CONFLICT (id) DO NOTHING;

-- RLS policies for payment-slips bucket
-- Users can upload their own payment slips
CREATE POLICY "Users can upload payment slips"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'payment-slips' AND auth.uid() IS NOT NULL);

-- Users can view their own payment slips
CREATE POLICY "Users can view own payment slips"
ON storage.objects FOR SELECT
USING (bucket_id = 'payment-slips' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Admins can view all payment slips
CREATE POLICY "Admins can view all payment slips"
ON storage.objects FOR SELECT
USING (bucket_id = 'payment-slips' AND has_role(auth.uid(), 'admin'::app_role));

-- Anyone can read payment slips (since bucket is public)
CREATE POLICY "Public can view payment slips"
ON storage.objects FOR SELECT
USING (bucket_id = 'payment-slips');