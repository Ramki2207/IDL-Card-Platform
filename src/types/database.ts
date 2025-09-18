export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          country: string;
          phone_number: string | null;
          identity_card_number: string | null;
          profile_picture_url: string | null;
          created_at: string;
          updated_at: string;
          last_login: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          first_name: string;
          last_name: string;
          country: string;
          phone_number?: string | null;
          identity_card_number?: string | null;
          profile_picture_url?: string | null;
          created_at?: string;
          updated_at?: string;
          last_login?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string;
          last_name?: string;
          country?: string;
          phone_number?: string | null;
          identity_card_number?: string | null;
          profile_picture_url?: string | null;
          updated_at?: string;
          last_login?: string | null;
        };
      };
      user_sessions: {
        Row: {
          id: string;
          user_id: string;
          session_start: string;
          session_end: string | null;
          duration_minutes: number | null;
          pages_visited: string[];
          device_type: string;
          browser: string;
          country: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_start?: string;
          session_end?: string | null;
          duration_minutes?: number | null;
          pages_visited?: string[];
          device_type: string;
          browser: string;
          country?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          session_start?: string;
          session_end?: string | null;
          duration_minutes?: number | null;
          pages_visited?: string[];
          device_type?: string;
          browser?: string;
          country?: string | null;
        };
      };
      course_progress: {
        Row: {
          id: string;
          user_id: string;
          step_id: number;
          status: 'not_started' | 'in_progress' | 'completed';
          progress_percentage: number;
          started_at: string | null;
          completed_at: string | null;
          time_spent_minutes: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          step_id: number;
          status?: 'not_started' | 'in_progress' | 'completed';
          progress_percentage?: number;
          started_at?: string | null;
          completed_at?: string | null;
          time_spent_minutes?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          step_id?: number;
          status?: 'not_started' | 'in_progress' | 'completed';
          progress_percentage?: number;
          started_at?: string | null;
          completed_at?: string | null;
          time_spent_minutes?: number;
          updated_at?: string;
        };
      };
      assignment_submissions: {
        Row: {
          id: string;
          user_id: string;
          assignment_id: string;
          step_id: number;
          assignment_type: string;
          submission_data: any;
          word_count: number | null;
          completion_time_minutes: number | null;
          submitted_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          assignment_id: string;
          step_id: number;
          assignment_type: string;
          submission_data: any;
          word_count?: number | null;
          completion_time_minutes?: number | null;
          submitted_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          assignment_id?: string;
          step_id?: number;
          assignment_type?: string;
          submission_data?: any;
          word_count?: number | null;
          completion_time_minutes?: number | null;
          submitted_at?: string;
          updated_at?: string;
        };
      };
      video_analytics: {
        Row: {
          id: string;
          user_id: string;
          video_id: string;
          step_id: number;
          watch_duration_seconds: number;
          total_duration_seconds: number;
          completion_percentage: number;
          completed: boolean;
          replay_count: number;
          last_watched_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          video_id: string;
          step_id: number;
          watch_duration_seconds?: number;
          total_duration_seconds: number;
          completion_percentage?: number;
          completed?: boolean;
          replay_count?: number;
          last_watched_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          video_id?: string;
          step_id?: number;
          watch_duration_seconds?: number;
          total_duration_seconds?: number;
          completion_percentage?: number;
          completed?: boolean;
          replay_count?: number;
          last_watched_at?: string;
          updated_at?: string;
        };
      };
      resource_downloads: {
        Row: {
          id: string;
          user_id: string;
          resource_id: string;
          resource_name: string;
          step_id: number;
          downloaded_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          resource_id: string;
          resource_name: string;
          step_id: number;
          downloaded_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          resource_id?: string;
          resource_name?: string;
          step_id?: number;
          downloaded_at?: string;
        };
      };
      admin_users: {
        Row: {
          id: string;
          email: string;
          role: 'admin' | 'super_admin';
          created_at: string;
          last_login: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          role?: 'admin' | 'super_admin';
          created_at?: string;
          last_login?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'admin' | 'super_admin';
          last_login?: string | null;
        };
      };
    };
  };
}