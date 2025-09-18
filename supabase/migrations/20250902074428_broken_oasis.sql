/*
  # Fix Authentication System

  1. Security Updates
    - Enable RLS on users table
    - Add proper policies for user registration and profile access
    - Fix authentication flow issues

  2. Policy Updates
    - Allow users to insert their own profile during registration
    - Allow users to read and update their own data
    - Maintain service role access for admin functions
*/

-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to recreate them properly
DROP POLICY IF EXISTS "Service role can read all data" ON users;
DROP POLICY IF EXISTS "Service role full access" ON users;
DROP POLICY IF EXISTS "Users can insert own profile during registration" ON users;
DROP POLICY IF EXISTS "Users can read own data" ON users;
DROP POLICY IF EXISTS "Users can update own data" ON users;

-- Create comprehensive policies for users table
CREATE POLICY "Service role full access"
  ON users
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can insert own profile"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can read own profile"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Ensure auth.users table has proper email confirmation settings
-- This is handled by Supabase Auth settings, but we can check the current state

-- Add index for better performance on auth lookups
CREATE INDEX IF NOT EXISTS idx_users_auth_id ON users(id);