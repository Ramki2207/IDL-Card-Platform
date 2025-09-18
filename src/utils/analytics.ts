// Analytics tracking utilities for user behavior monitoring
import { supabase } from '../lib/supabase';

export interface UserSession {
  sessionId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  pagesVisited: string[];
  deviceType: 'mobile' | 'tablet' | 'desktop';
  browser: string;
  country?: string;
}

export interface CourseAnalytics {
  userId: string;
  stepId: number;
  action: 'step_started' | 'step_completed' | 'video_watched' | 'assignment_completed' | 'resource_downloaded';
  timestamp: Date;
  metadata?: any;
}

class AnalyticsTracker {
  private currentSession: UserSession | null = null;
  private sessionStartTime: Date | null = null;

  // Initialize session tracking
  startSession(userId: string) {
    this.sessionStartTime = new Date();
    this.currentSession = {
      sessionId: this.generateSessionId(),
      userId,
      startTime: this.sessionStartTime,
      pagesVisited: [window.location.pathname],
      deviceType: this.getDeviceType(),
      browser: this.getBrowser(),
      country: this.getCountry()
    };
    
    // Track page visits
    this.trackPageVisit(window.location.pathname);
  }

  // Track page navigation
  trackPageVisit(path: string) {
    if (this.currentSession && !this.currentSession.pagesVisited.includes(path)) {
      this.currentSession.pagesVisited.push(path);
    }
  }

  // Track course actions
  trackCourseAction(action: CourseAnalytics['action'], stepId: number, metadata?: any) {
    if (!this.currentSession?.userId) return;

    const event = {
      userId: this.currentSession?.userId || 'anonymous',
      stepId,
      action,
      timestamp: new Date(),
      metadata
    };

    // Send to Supabase based on action type
    this.sendToSupabase(event);
  }

  // Track video engagement
  trackVideoEngagement(videoId: string, stepId: number, watchDuration: number, totalDuration: number) {
    const completionPercentage = (watchDuration / totalDuration) * 100;
    const completed = completionPercentage >= 90;

    if (this.currentSession?.userId) {
      // Store video analytics
      supabase
        .from('video_analytics')
        .upsert({
          user_id: this.currentSession.userId,
          video_id: videoId,
          step_id: stepId,
          watch_duration_seconds: Math.round(watchDuration),
          total_duration_seconds: Math.round(totalDuration),
          completion_percentage: Math.round(completionPercentage),
          completed,
          last_watched_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,video_id'
        })
        .then(({ error }) => {
          if (error) console.error('Failed to track video:', error);
        });
    }
  }

  // Track assignment completion
  trackAssignmentCompletion(assignmentId: string, stepId: number, submissionData: any, completionTime: number) {
    if (this.currentSession?.userId) {
      supabase
        .from('assignment_submissions')
        .insert({
          user_id: this.currentSession.userId,
          assignment_id: assignmentId,
          step_id: stepId,
          assignment_type: this.getAssignmentType(assignmentId),
          submission_data: submissionData,
          word_count: this.calculateWordCount(submissionData),
          completion_time_minutes: Math.round(completionTime / 60000),
          submitted_at: new Date().toISOString()
        })
        .then(({ error }) => {
          if (error) console.error('Failed to track assignment:', error);
        });
    }
  }

  // Track resource downloads
  trackResourceDownload(resourceId: string, resourceName: string, stepId: number) {
    if (this.currentSession?.userId) {
      supabase
        .from('resource_downloads')
        .insert({
          user_id: this.currentSession.userId,
          resource_id: resourceId,
          resource_name: resourceName,
          step_id: stepId,
          downloaded_at: new Date().toISOString()
        })
        .then(({ error }) => {
          if (error) console.error('Failed to track download:', error);
        });
    }
  }

  // End session
  endSession() {
    if (this.currentSession && this.sessionStartTime) {
      this.currentSession.endTime = new Date();
      
      // Calculate session duration
      const duration = this.currentSession.endTime.getTime() - this.sessionStartTime.getTime();
      const durationMinutes = Math.round(duration / 60000);
      
      // Store session in Supabase
      supabase
        .from('user_sessions')
        .insert({
          user_id: this.currentSession.userId,
          session_start: this.currentSession.startTime.toISOString(),
          session_end: this.currentSession.endTime.toISOString(),
          duration_minutes: durationMinutes,
          pages_visited: this.currentSession.pagesVisited,
          device_type: this.currentSession.deviceType,
          browser: this.currentSession.browser,
          country: this.currentSession.country
        })
        .then(({ error }) => {
          if (error) console.error('Failed to store session:', error);
        });
    }

    this.currentSession = null;
    this.sessionStartTime = null;
  }

  // Send analytics events to appropriate Supabase tables
  private async sendToSupabase(event: any) {
    // This method handles different types of analytics events
    // and routes them to the appropriate Supabase tables
    try {
      switch (event.action) {
        case 'step_started':
        case 'step_completed':
          await supabase
            .from('course_progress')
            .upsert({
              user_id: event.userId,
              step_id: event.stepId,
              status: event.action === 'step_completed' ? 'completed' : 'in_progress',
              progress_percentage: event.action === 'step_completed' ? 100 : 50,
              [event.action === 'step_completed' ? 'completed_at' : 'started_at']: new Date().toISOString(),
              updated_at: new Date().toISOString()
            }, {
              onConflict: 'user_id,step_id'
            });
          break;
      }
    } catch (error) {
      console.error('Failed to send analytics to Supabase:', error);
    }
  }

  private getAssignmentType(assignmentId: string): string {
    // Extract assignment type from ID pattern
    if (assignmentId.includes('worksheet')) return 'worksheet';
    if (assignmentId.includes('assessment')) return 'assessment';
    if (assignmentId.includes('journal')) return 'journal';
    if (assignmentId.includes('creative')) return 'creative';
    if (assignmentId.includes('planning')) return 'planning';
    return 'other';
  }

  // Utility methods
  private generateSessionId(): string {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    const userAgent = navigator.userAgent.toLowerCase();
    if (/mobile|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(userAgent)) {
      return 'mobile';
    } else if (/tablet|ipad/i.test(userAgent)) {
      return 'tablet';
    }
    return 'desktop';
  }

  private getBrowser(): string {
    const userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.includes('chrome')) return 'Chrome';
    if (userAgent.includes('firefox')) return 'Firefox';
    if (userAgent.includes('safari')) return 'Safari';
    if (userAgent.includes('edge')) return 'Edge';
    return 'Other';
  }

  private getCountry(): string {
    // In real implementation, use IP geolocation service
    // For demo, return a mock country
    return 'United States';
  }

  private calculateWordCount(submissionData: any): number {
    if (!submissionData) return 0;
    
    const text = Object.values(submissionData)
      .filter(value => typeof value === 'string')
      .join(' ');
    
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
  }
}

// Export singleton instance
export const analytics = new AnalyticsTracker();

// Hook for easy analytics integration
export const useAnalytics = () => {
  return {
    trackPageVisit: (path: string) => analytics.trackPageVisit(path),
    trackCourseAction: (action: CourseAnalytics['action'], stepId: number, metadata?: any) => 
      analytics.trackCourseAction(action, stepId, metadata),
    trackVideoEngagement: (videoId: string, stepId: number, watchDuration: number, totalDuration: number) =>
      analytics.trackVideoEngagement(videoId, stepId, watchDuration, totalDuration),
    trackAssignmentCompletion: (assignmentId: string, stepId: number, submissionData: any, completionTime: number) =>
      analytics.trackAssignmentCompletion(assignmentId, stepId, submissionData, completionTime),
    trackResourceDownload: (resourceId: string, resourceName: string, stepId: number) =>
      analytics.trackResourceDownload(resourceId, resourceName, stepId)
  };
};