import React from 'react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle, Play, Clock, Trophy, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const Dashboard = () => {
  const { user } = useAuth();
  const [courseSteps, setCourseSteps] = useState([
    { id: 1, title: 'Check Your ID', progress: 0 },
    { id: 2, title: 'Create Your Vision', progress: 0 },
    { id: 3, title: 'Develop Your Travel Plan', progress: 0 },
    { id: 4, title: 'Master the Rules of the Road', progress: 0 },
    { id: 5, title: 'Step Into The Outer Limits', progress: 0 },
    { id: 6, title: 'Pilot the Seasons of Change', progress: 0 },
    { id: 7, title: 'Build Your Dream Team', progress: 0 },
    { id: 8, title: 'Win by a Decision', progress: 0 },
    { id: 9, title: 'Commit to Your Vision', progress: 0 }
  ]);
  const [completedAssignments, setCompletedAssignments] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadUserProgress();
    }
  }, [user]);

  const loadUserProgress = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      
      // Load course progress
      const { data: progressData } = await supabase
        .from('course_progress')
        .select('*')
        .eq('user_id', user.id)
        .order('step_id');
      
      // Load completed assignments
      const { data: assignmentsData } = await supabase
        .from('assignment_submissions')
        .select('*')
        .eq('user_id', user.id)
        .order('submitted_at', { ascending: false });
      
      // Load recent activity (video analytics)
      const { data: videoData } = await supabase
        .from('video_analytics')
        .select('*')
        .eq('user_id', user.id)
        .order('last_watched_at', { ascending: false })
        .limit(10);
      
      // Update course steps with actual progress
      const updatedSteps = courseSteps.map(step => {
        const stepProgress = progressData?.find(p => p.step_id === step.id);
        return {
          ...step,
          progress: stepProgress?.progress_percentage || 0
        };
      });
      
      setCourseSteps(updatedSteps);
      
      // Process assignments data
      const processedAssignments = assignmentsData?.map(assignment => ({
        id: assignment.assignment_id,
        title: assignment.assignment_id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        step: assignment.step_id,
        type: assignment.assignment_type,
        description: `Completed assignment for Step ${assignment.step_id}`,
        submittedAt: assignment.submitted_at
      })) || [];
      
      setCompletedAssignments(processedAssignments);
      
      // Process recent activity
      const processedActivity = videoData?.map((video, index) => ({
        id: index + 1,
        type: video.completed ? 'video_completed' : 'video_started',
        title: video.completed ? `Completed: Step ${video.step_id} Video` : `Started: Step ${video.step_id} Video`,
        time: getTimeAgo(video.last_watched_at),
        step: video.step_id
      })) || [];
      
      setRecentActivity(processedActivity);
      
    } catch (error) {
      console.error('Failed to load user progress:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  const overallProgress = Math.round(
    courseSteps.reduce((sum, step) => sum + step.progress, 0) / courseSteps.length
  );

  const completedSteps = courseSteps.filter(step => step.progress === 100).length;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#000033] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white/60">Loading your progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <h1 className="text-2xl font-bold text-center text-white mb-2">
          Your Identity Leadership Journey
        </h1>
        <p className="text-center text-white/60 max-w-md mx-auto">
          Track your progress through Stedman Graham's proven 9-step process for discovering your authentic identity and purpose.
        </p>
        <div className="flex items-center justify-center gap-3 mt-4 pt-4 border-t border-white/5">
          <span className="text-white/30 text-xs uppercase tracking-wider">Powered by</span>
          <img 
            src="/New_Facilities.png" 
            alt="The Bridge - Leadership Strategy & Development" 
            className="h-14 object-contain opacity-60"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Overall Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mr-4">
                <Trophy className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Overall Progress</h2>
                <p className="text-white/60">Identity Leadership Process</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-400">{overallProgress}%</div>
              <div className="text-white/60 text-sm">{completedSteps} of 9 steps</div>
            </div>
          </div>
          
          <div className="w-full bg-white/10 rounded-full h-3 mb-4">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          
          <div className="flex justify-between text-sm text-white/60">
            <span>Started your journey</span>
            <span>Identity Leadership Mastery</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Course Progress */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Target className="w-6 h-6 mr-3 text-blue-400" />
              Course Progress
            </h3>
            
            <div className="space-y-3">
              {courseSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4"
                >
                  <div className="flex items-start justify-between mb-2 gap-3">
                    <div className="flex items-start min-w-0 flex-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        step.progress === 100 
                          ? 'bg-green-500/20 text-green-400' 
                          : step.progress > 0
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-white/10 text-white/40'
                      } flex-shrink-0`}>
                        {step.progress === 100 ? (
                          <CheckCircle size={16} />
                        ) : step.progress > 0 ? (
                          <Play size={14} />
                        ) : (
                          <span className="text-xs font-semibold">{step.id}</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-medium text-white text-sm leading-tight">
                          Step {step.id}: {step.title}
                        </h4>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className={`text-sm font-semibold ${
                        step.progress === 100 ? 'text-green-400' : 'text-white/60'
                      }`}>
                        {step.progress}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        step.progress === 100 
                          ? 'bg-gradient-to-r from-green-500 to-green-400'
                          : 'bg-gradient-to-r from-blue-500 to-blue-400'
                      }`}
                      style={{ width: `${step.progress}%` }}
                    />
                  </div>
                  
                  {step.progress > 0 && (
                    <div className="mt-2">
                      <Link 
                        to={`/course/step/${step.id}`}
                        className="text-blue-400 hover:text-blue-300 text-xs transition-colors break-words"
                      >
                        {step.progress === 100 ? 'Review Step' : 'Continue Step'} →
                      </Link>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Completed Assignments */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Download className="w-6 h-6 mr-3 text-green-400" />
              Completed Assignments
            </h3>
            
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        activity.type === 'video_completed' 
                          ? 'bg-green-500/20 text-green-400'
                          : activity.type === 'assignment_completed'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-purple-500/20 text-purple-400'
                      }`}>
                        {activity.type === 'video_completed' ? (
                          <CheckCircle size={16} />
                        ) : activity.type === 'assignment_completed' ? (
                          <Download size={16} />
                        ) : (
                          <Play size={16} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-white text-sm break-words">{activity.title}</h4>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-white/60 text-xs">{activity.time}</span>
                          <span className="bg-white/10 text-white/60 px-2 py-1 rounded text-xs">
                            Step {activity.step}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                <Clock className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <h4 className="text-white font-medium mb-2">No Activity Yet</h4>
                <p className="text-white/60 text-sm">Start your journey to see your progress here</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Clock className="w-6 h-6 mr-3 text-purple-400" />
            Recent Activity
          </h3>
          
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'video_completed' 
                      ? 'bg-green-500/20 text-green-400'
                      : activity.type === 'assignment_completed'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-purple-500/20 text-purple-400'
                  }`}>
                    {activity.type === 'video_completed' ? (
                      <CheckCircle size={16} />
                    ) : activity.type === 'assignment_completed' ? (
                      <Download size={16} />
                    ) : (
                      <Play size={16} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white text-sm break-words">{activity.title}</h4>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-white/60 text-xs">{activity.time}</span>
                      <span className="bg-white/10 text-white/60 px-2 py-1 rounded text-xs">
                        Step {activity.step}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Ready to Continue?</h3>
            <p className="text-white/60 mb-6 break-words">
              Continue building your authentic identity with the next step in your journey.
            </p>
            {overallProgress === 0 ? (
              <Link
                to="/course/step/1"
                className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity text-sm sm:text-base"
              >
                <span className="hidden sm:inline">Start Step 1: Check Your Identity</span>
                <span className="sm:hidden">Start Step 1</span>
              </Link>
            ) : (
              <Link
                to={`/course/step/${Math.min(completedSteps + 1, 9)}`}
                className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity text-sm sm:text-base"
              >
                <span className="hidden sm:inline">Continue Step {Math.min(completedSteps + 1, 9)}</span>
                <span className="sm:hidden">Continue Step {Math.min(completedSteps + 1, 9)}</span>
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;