/*
  # Fix users table INSERT policy

  1. Security Changes
    - Add INSERT policy for users table to allow new user registration
    - Allow authenticated users to create their own profile during signup

  This resolves the RLS policy violation error when users try to register.
*/

-- Add INSERT policy for users table
CREATE POLICY "Users can create own profile"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);