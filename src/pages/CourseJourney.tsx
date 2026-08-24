import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Lock, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const CourseJourney: React.FC = () => {
  const { user } = useAuth();
  const [steps, setSteps] = useState([
    {
      id: 1,
      title: 'Check Your ID',
      description: 'Loving yourself is the cornerstone of self-actualization and authentic leadership',
      isCompleted: false,
      isUnlocked: true,
      progress: 0
    },
    {
      id: 2,
      title: 'Create Your Vision',
      description: 'Use the power of imagination to create a mental picture that directs your actions and provides purpose',
      isCompleted: false,
      isUnlocked: true,
      progress: 0
    },
    {
      id: 3,
      title: 'Develop Your Travel Plan',
      description: 'Assert power over your life with a plan of action steps. Know who you are, where you\'re going, and how to get there',
      isCompleted: false,
      isUnlocked: true,
      progress: 0
    },
    {
      id: 4,
      title: 'Master the Rules of the Road',
      description: 'Create your own personal Rules of the Road - guidelines to keep you on track in pursuit of a better life',
      isCompleted: false,
      isUnlocked: false,
      progress: 0
    },
    {
      id: 5,
      title: 'Step Into The Outer Limits',
      description: 'Stop fearing the unknown and push your talents to the outer limits through well-calculated risks',
      isCompleted: false,
      isUnlocked: false,
      progress: 0
    },
    {
      id: 6,
      title: 'Pilot the Seasons of Change',
      description: 'Be the change you want to see in the world. Learn to welcome, accept, and bring about positive change in your life',
      isCompleted: false,
      isUnlocked: false,
      progress: 0
    },
    {
      id: 7,
      title: 'Build Your Dream Team',
      description: 'Build relationships with people who care about you and believe in your goals as you grow and expand possibilities',
      isCompleted: false,
      isUnlocked: false,
      progress: 0
    },
    {
      id: 8,
      title: 'Win by a Decision',
      description: 'Once you decide who you want to be, you must decide what you need to do to make it happen. Good decisions shape who you become.',
      isCompleted: false,
      isUnlocked: false,
      progress: 0
    },
    {
      id: 9,
      title: 'Commit to Your Vision',
      description: 'Make the commitment necessary to achieve your vision',
      isCompleted: false,
      isUnlocked: false,
      progress: 0
    }
  ]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadUserProgress();
    }
  }, [user]);

  const loadUserProgress = async () => {
    if (!user) return;

    try {
      // Get user's course progress
      const { data: progressData, error } = await supabase
        .from('course_progress')
        .select('step_id, progress_percentage, status')
        .eq('user_id', user.id);

      if (error) throw error;

      // Update steps with actual progress and unlock logic
      setSteps(prevSteps => 
        prevSteps.map((step, index) => {
          const userProgress = progressData?.find(p => p.step_id === step.id);
          const progress = userProgress?.progress_percentage || 0;
          const isCompleted = progress === 100;
          
          // TEMPORARY: All steps unlocked for content review
          const isUnlocked = true;
          
          return {
            ...step,
            progress,
            isCompleted,
            isUnlocked
          };
        })
      );
    } catch (error) {
      console.error('Failed to load user progress:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#000033] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white/60">Loading your journey...</p>
        </div>
      </div>
    );
  }

  const completedSteps = steps.filter(step => step.isCompleted).length;
  const overallProgress = Math.round((completedSteps / steps.length) * 100);

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            The 9-Step Success Process
          </h1>
          <p className="text-white/60">
            Follow Stedman Graham's proven 9-step process to discover your authentic identity and create the life you want.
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
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${
                step.isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {step.isUnlocked ? (
                <Link to={`/course/step/${step.id}`}>
                  <div className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-2xl p-6 hover:from-blue-500/20 hover:to-blue-600/20 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                          step.isCompleted 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {step.isCompleted ? (
                            <CheckCircle size={24} />
                          ) : (
                            <Play size={20} />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            Step {step.id}: {step.title}
                          </h3>
                          <p className="text-white/60 text-sm">{step.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white/60 text-sm mb-1">Progress</div>
                        <div className="text-white font-semibold">{step.progress}%</div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${step.progress}%` }}
                      />
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 opacity-50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-gray-500/20 text-gray-400 flex items-center justify-center mr-4">
                        <Lock size={20} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white/60">
                          Step {step.id}: {step.title}
                        </h3>
                        <p className="text-white/40 text-sm">{step.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white/40 text-sm mb-1">Locked</div>
                      <div className="text-white/40 font-semibold">0%</div>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-gray-500/20 h-2 rounded-full w-0" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Overall Journey Progress</h3>
          <div className="flex justify-between text-sm text-white/60 mb-2">
            <span>Steps Completed</span>
            <span>{completedSteps} of 9</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500" 
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <p className="text-white/60 text-sm">
            {completedSteps === 0 
              ? "Welcome to your identity leadership journey! Start with Step 1 to begin your transformation."
              : completedSteps === 9
                ? "Congratulations! You've completed the 9-Step Success Process!"
                : "You're making great progress! Complete each step to unlock the next part of your journey."
            }
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default CourseJourney;