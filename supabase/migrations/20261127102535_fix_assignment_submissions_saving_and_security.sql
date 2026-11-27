/*
# Fix assignment saving and secure assignment answers

1. Modified Tables
   - `assignment_submissions`
     - Adds a unique rule on (user_id, assignment_id) so each user has one saved answer per assignment.
       The app saves with "insert or update" keyed on these two columns; without this rule every save failed.

2. Security
   - Enables row level security on `assignment_submissions` (previously anyone could read every user's answers).
   - Signed-in users can only view, create, update and delete their own submissions.
   - Removes the anonymous role's access to this table.

3. Notes
   1. Table was empty at time of migration, so the unique rule cannot conflict with existing data.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'assignment_submissions_user_assignment_key'
  ) THEN
    ALTER TABLE assignment_submissions
      ADD CONSTRAINT assignment_submissions_user_assignment_key UNIQUE (user_id, assignment_id);
  END IF;
END $$;

ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON assignment_submissions FROM anon;
REVOKE TRUNCATE, REFERENCES, TRIGGER ON assignment_submissions FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON assignment_submissions TO authenticated;

DROP POLICY IF EXISTS "Users can view own submissions" ON assignment_submissions;
CREATE POLICY "Users can view own submissions"
ON assignment_submissions FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own submissions" ON assignment_submissions;
CREATE POLICY "Users can create own submissions"
ON assignment_submissions FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own submissions" ON assignment_submissions;
CREATE POLICY "Users can update own submissions"
ON assignment_submissions FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own submissions" ON assignment_submissions;
CREATE POLICY "Users can delete own submissions"
ON assignment_submissions FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
