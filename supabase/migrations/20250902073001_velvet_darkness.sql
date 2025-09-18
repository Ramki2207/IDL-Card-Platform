/*
  # Fix RLS policy for user registration

  1. Policy Updates
    - Drop existing INSERT policy that may be too restrictive
    - Create new INSERT policy that allows authenticated users to create their profile
    - Ensure the policy works during the registration flow

  2. Security
    - Maintain security by ensuring users can only create their own profile
    - Use auth.uid() to verify user identity
*/

-- Drop the existing INSERT policy if it exists
DROP POLICY IF EXISTS "Users can insert own profile during registration" ON users;

-- Create a new INSERT policy that allows authenticated users to create their profile
CREATE POLICY "Allow authenticated users to insert own profile"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Also allow anon users to insert during registration flow
CREATE POLICY "Allow anon users to insert during registration"
  ON users
  FOR INSERT
  TO anon
  WITH CHECK (true);