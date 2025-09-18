/*
  # Fix users table RLS policies for registration

  1. Security Changes
    - Drop existing problematic INSERT policy on users table
    - Create new INSERT policy that allows authenticated users to insert their own profile
    - Ensure the policy properly checks auth.uid() = id for new rows

  2. Notes
    - This fixes the "new row violates row-level security policy" error during registration
    - The policy allows users to insert their own profile data when the id matches their auth.uid()
*/

-- Drop the existing INSERT policy that might be causing issues
DROP POLICY IF EXISTS "Users can insert own profile" ON public.users;

-- Create a new INSERT policy that properly allows profile creation during registration
CREATE POLICY "Enable insert for authenticated users own profile"
  ON public.users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);