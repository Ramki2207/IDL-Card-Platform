/*
  # Fix users table INSERT policy for registration

  1. Policy Changes
    - Drop existing INSERT policy that prevents registration
    - Create new INSERT policy that allows authenticated users to create profiles
    - Policy allows users to insert records where the id matches their auth.uid()

  2. Security
    - Maintains security by ensuring users can only create profiles for themselves
    - Prevents users from creating profiles for other users
*/

-- Drop the existing INSERT policy that's causing issues
DROP POLICY IF EXISTS "Users can create own profile" ON users;

-- Create a new INSERT policy that allows registration
CREATE POLICY "Users can insert own profile"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);