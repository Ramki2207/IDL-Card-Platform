/*
# Add gender column to users table

1. Modified Tables
   - `users`
     - Added `gender` (text, nullable) — stores the user's gender selection from registration

2. Important Notes
   - This is a non-destructive additive change
   - Existing rows will have NULL for gender
*/

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
    AND table_name = 'users'
    AND column_name = 'gender'
  ) THEN
    ALTER TABLE public.users ADD COLUMN gender text;
  END IF;
END $$;
