/*
  # Fix Authentication System

  1. Security Updates
    - Update RLS policies for proper user registration and login
    - Allow authenticated users to insert their own profile during registration
    - Allow service role to manage user data

  2. Policy Changes
    - Fix INSERT policy for user registration
    - Ensure proper authentication flow
*/

-- Drop existing problematic policies
DROP POLICY IF EXISTS "Allow anon users to insert during registration" ON users;
DROP POLICY IF EXISTS "Allow authenticated users to insert own profile" ON users;

-- Create proper INSERT policy for registration
CREATE POLICY "Users can insert own profile during registration"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Ensure service role can manage all data
CREATE POLICY "Service role full access"
  ON users
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);