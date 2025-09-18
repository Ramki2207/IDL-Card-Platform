/*
  # Fix users table INSERT policy for registration

  1. Policy Changes
    - Drop existing INSERT policy that only allows authenticated users
    - Create new INSERT policy that allows both anon and authenticated users
    - This enables user registration flow where anon users can create their profile

  2. Security
    - Maintains security by ensuring users can only insert their own data (auth.uid() = id)
    - Allows registration process to complete successfully
*/

-- Drop the existing INSERT policy
DROP POLICY IF EXISTS "Users can insert own profile" ON users;

-- Create new INSERT policy that allows both anon and authenticated users
CREATE POLICY "Users can insert own profile during registration"
  ON users
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (auth.uid() = id);