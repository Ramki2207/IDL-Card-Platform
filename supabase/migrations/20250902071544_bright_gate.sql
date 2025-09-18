/*
  # Identity Leadership Database Schema

  1. New Tables
    - `users` - User profiles and account information
    - `user_sessions` - Session tracking for analytics
    - `course_progress` - Step-by-step progress tracking
    - `assignment_submissions` - Assignment completion data
    - `video_analytics` - Video engagement tracking
    - `resource_downloads` - PDF download tracking
    - `admin_users` - Admin authentication

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users and admin access
    - Secure admin-only data access

  3. Analytics Features
    - Comprehensive user behavior tracking
    - Real-time progress monitoring
    - Detailed engagement metrics
*/

-- Users table for profile information
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  country text NOT NULL,
  phone_number text,
  identity_card_number text,
  profile_picture_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  last_login timestamptz
);

-- User sessions for analytics tracking
CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  session_start timestamptz DEFAULT now(),
  session_end timestamptz,
  duration_minutes integer,
  pages_visited text[] DEFAULT '{}',
  device_type text NOT NULL,
  browser text NOT NULL,
  country text,
  created_at timestamptz DEFAULT now()
);

-- Course progress tracking
CREATE TABLE IF NOT EXISTS course_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  step_id integer NOT NULL CHECK (step_id >= 1 AND step_id <= 9),
  status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  progress_percentage integer DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  started_at timestamptz,
  completed_at timestamptz,
  time_spent_minutes integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, step_id)
);

-- Assignment submissions tracking
CREATE TABLE IF NOT EXISTS assignment_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  assignment_id text NOT NULL,
  step_id integer NOT NULL CHECK (step_id >= 1 AND step_id <= 9),
  assignment_type text NOT NULL,
  submission_data jsonb NOT NULL,
  word_count integer,
  completion_time_minutes integer,
  submitted_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Video analytics tracking
CREATE TABLE IF NOT EXISTS video_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  video_id text NOT NULL,
  step_id integer NOT NULL CHECK (step_id >= 1 AND step_id <= 9),
  watch_duration_seconds integer DEFAULT 0,
  total_duration_seconds integer NOT NULL,
  completion_percentage integer DEFAULT 0 CHECK (completion_percentage >= 0 AND completion_percentage <= 100),
  completed boolean DEFAULT false,
  replay_count integer DEFAULT 0,
  last_watched_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Resource downloads tracking
CREATE TABLE IF NOT EXISTS resource_downloads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  resource_id text NOT NULL,
  resource_name text NOT NULL,
  step_id integer NOT NULL CHECK (step_id >= 1 AND step_id <= 9),
  downloaded_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
  created_at timestamptz DEFAULT now(),
  last_login timestamptz
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Users can read and update their own data
CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Users can read their own sessions
CREATE POLICY "Users can read own sessions"
  ON user_sessions
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Users can read their own progress
CREATE POLICY "Users can read own progress"
  ON course_progress
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own progress"
  ON course_progress
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Users can read their own assignments
CREATE POLICY "Users can read own assignments"
  ON assignment_submissions
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create assignments"
  ON assignment_submissions
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Users can read their own video analytics
CREATE POLICY "Users can read own video analytics"
  ON video_analytics
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create video analytics"
  ON video_analytics
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Users can read their own downloads
CREATE POLICY "Users can read own downloads"
  ON resource_downloads
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create downloads"
  ON resource_downloads
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Admin policies (service role only)
CREATE POLICY "Service role can read all data"
  ON users
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can read all sessions"
  ON user_sessions
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can read all progress"
  ON course_progress
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can read all assignments"
  ON assignment_submissions
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can read all video analytics"
  ON video_analytics
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can read all downloads"
  ON resource_downloads
  FOR SELECT
  TO service_role
  USING (true);

CREATE POLICY "Service role can manage admin users"
  ON admin_users
  FOR ALL
  TO service_role
  USING (true);

-- Insert default admin user
INSERT INTO admin_users (email, role) 
VALUES ('admin@stedmangraham.com', 'super_admin')
ON CONFLICT (email) DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_card_number ON users(identity_card_number);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_created_at ON user_sessions(created_at);
CREATE INDEX IF NOT EXISTS idx_course_progress_user_id ON course_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_course_progress_step_id ON course_progress(step_id);
CREATE INDEX IF NOT EXISTS idx_assignment_submissions_user_id ON assignment_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_assignment_submissions_step_id ON assignment_submissions(step_id);
CREATE INDEX IF NOT EXISTS idx_video_analytics_user_id ON video_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_video_analytics_step_id ON video_analytics(step_id);
CREATE INDEX IF NOT EXISTS idx_resource_downloads_user_id ON resource_downloads(user_id);
CREATE INDEX IF NOT EXISTS idx_resource_downloads_step_id ON resource_downloads(step_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_course_progress_updated_at BEFORE UPDATE ON course_progress FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assignment_submissions_updated_at BEFORE UPDATE ON assignment_submissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_video_analytics_updated_at BEFORE UPDATE ON video_analytics FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();