/*
  # Add unique constraint to video_analytics table

  1. Changes
    - Add unique constraint on (user_id, video_id) to video_analytics table
    - This enables upsert operations to work correctly

  2. Security
    - No changes to existing RLS policies
*/

-- Add unique constraint to video_analytics table for upsert operations
ALTER TABLE video_analytics 
ADD CONSTRAINT video_analytics_user_video_unique 
UNIQUE (user_id, video_id);