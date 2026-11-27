import React, { useState } from 'react';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, FileText, Download, CheckCircle, Clock, Users } from 'lucide-react';
import VideoPlayer from '../components/common/VideoPlayer';
import AssignmentModal from '../components/assignments/AssignmentModal';
import { generatePDF } from '../utils/pdfGenerator';
import { courseVideos } from '../utils/videoHelper';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const StepDetails: React.FC = () => {
  const { stepId } = useParams<{ stepId: string }>();
  const { user } = useAuth();
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [savedAnswers, setSavedAnswers] = useState<Record<string, Record<string, unknown>>>({});

  useEffect(() => {
    if (user && stepId) {
      loadStepProgress();
    }
  }, [user, stepId]);

  const loadStepProgress = async () => {
    if (!user || !stepId) return;

    try {
      // Load completed assignments for this step
      const { data: assignments } = await supabase
        .from('assignment_submissions')
        .select('assignment_id, submission_data')
        .eq('user_id', user.id)
        .eq('step_id', parseInt(stepId));

      // Load video completion for this step
      const { data: videos } = await supabase
        .from('video_analytics')
        .select('video_id, completed')
        .eq('user_id', user.id)
        .eq('step_id', parseInt(stepId))
        .eq('completed', true);

      const completedAssignmentIds = assignments?.map(a => a.assignment_id) || [];
      setSavedAnswers(
        Object.fromEntries((assignments || []).map(a => [a.assignment_id, a.submission_data || {}]))
      );
      const completedVideoIds = videos?.map(v => v.video_id) || [];
      
      setCompletedItems([...completedAssignmentIds, ...completedVideoIds]);
    } catch (error) {
      console.error('Failed to load step progress:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAssignmentClick = (assignment: any) => {
    setSelectedAssignment(assignment);
    setIsAssignmentModalOpen(true);
  };

  const handleAssignmentComplete = async (assignmentId: string, data: Record<string, unknown>) => {
    if (!user || !stepId) {
      throw new Error('Please sign in again to save your answers.');
    }

    const now = new Date().toISOString();
    const { error } = await supabase
      .from('assignment_submissions')
      .upsert({
        user_id: user.id,
        assignment_id: assignmentId,
        step_id: parseInt(stepId),
        assignment_type: 'interactive',
        submission_data: data,
        submitted_at: now,
        updated_at: now
      }, {
        onConflict: 'user_id,assignment_id'
      });

    if (error) {
      console.error('Failed to save assignment:', error);
      throw new Error('Your answers could not be saved. Please check your connection and try again.');
    }

    setSavedAnswers(prev => ({ ...prev, [assignmentId]: data }));
    setCompletedItems(prev => (prev.includes(assignmentId) ? prev : [...prev, assignmentId]));
    setIsAssignmentModalOpen(false);
  };

  const handleResourceDownload = (resourceId: string) => {
    generatePDF(resourceId);
  };

  const updateStepProgress = async () => {
    if (!user || !stepId) return;

    const currentStep = stepContent[stepId as keyof typeof stepContent];
    if (!currentStep) return;

    const totalItems = currentStep.videos.length + currentStep.assignments.length;
    const completedCount = completedItems.length;
    const progressPercentage = Math.round((completedCount / totalItems) * 100);

    try {
      await supabase
        .from('course_progress')
        .upsert({
          user_id: user.id,
          step_id: parseInt(stepId),
          status: progressPercentage === 100 ? 'completed' : 'in_progress',
          progress_percentage: progressPercentage,
          [progressPercentage === 100 ? 'completed_at' : 'started_at']: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,step_id'
        });
    } catch (error) {
      console.error('Failed to update step progress:', error);
    }
  };

  // Update progress whenever completed items change
  useEffect(() => {
    if (!isLoading && completedItems.length > 0) {
      updateStepProgress();
    }
  }, [completedItems, isLoading]);

  const stepContent = {
    '1': {
      title: 'Check Your ID',
      subtitle: 'Loving Yourself is the Cornerstone of Self-Actualization',
      description: 'When you cultivate self-love, you develop a deep understanding of your strengths, passions, and values, allowing you to set authentic goals and pursue them with confidence that leads to success.',
      duration: '15 minutes',
      videos: [
        {
          id: 'v1-1',
          title: 'What is Success? The Foundation of Self-Love',
          duration: '2 min',
          description: 'Stedman Graham explains how loving yourself becomes the catalyst for personal growth and leadership development.',
          src: '/videos/stedman-identity-foundation.mp4'
        }
      ],
      assignments: [
        {
          id: 'a1-1',
          title: 'Love List Exercise',
          description: 'Set a timer for 1 minute and write down all the things you love in this world. Then reflect on your top 3 and group them into categories.',
          type: 'creative'
        },
        {
          id: 'a1-2',
          title: 'Loving Your Strengths Assessment',
          description: 'Identify your talents, strengths, beliefs, and passions. Understand how valuing yourself is the key to success.',
          type: 'assessment'
        },
        {
          id: 'a1-3',
          title: 'Self-Actualization Journey Reflection',
          description: 'Reflect on your journey to self-actualization, meaningful relationships, and how you make a positive impact.',
          type: 'journal'
        }
      ],
      resources: [
        {
          id: 'r1-1',
          title: 'IDL Planner Pages 7-10',
          type: 'pdf', 
          description: 'Official IDL planner pages for the Love List exercise and self-reflection activities'
        },
        {
          id: 'r1-2',
          title: 'Identity Leadership Plan Pages 10-11',
          type: 'pdf',
          description: 'Identity Leadership planning pages for strengths assessment and goal setting'
        }
      ]
    },
    '2': {
      title: 'Create Your Vision',
      subtitle: 'Beginning with the End in Mind',
      description: 'Vision is the act or power of imagination. When you apply vision to the future, you can create a mental picture that directs your actions and provides purpose.',
      duration: '20 minutes',
      videos: [
        {
          id: 'v2-1',
          title: 'Setting a Vision and Course for Your Life',
          duration: '1 min',
          description: 'Mr. Graham shares how to set a vision and course for your life, providing direction and purpose for your journey.',
          src: '/videos/stedman-vision-creation.mp4'
        }
      ],
      assignments: [
        {
          id: 'a2-1',
          title: 'Creating Your Vision - Future Life Planning',
          description: 'Envision your future 3, 5, 10, and 20 years from now. Consider both personal and professional aspects of your life.',
          type: 'creative'
        },
        {
          id: 'a2-2',
          title: 'Vision Goal Setting',
          description: 'Set specific goals that will serve as stepping stones toward fulfillment of your vision.',
          type: 'planning'
        },
        {
          id: 'a2-3',
          title: 'Vision Board Creation',
          description: 'Draw out your vision or use a vision board app to visualize your notes and future aspirations.',
          type: 'creative'
        }
      ],
      resources: [
        {
          id: 'r2-1',
          title: 'IDL Planner Pages 13-17 - Creating Your Vision',
          type: 'pdf',
          description: 'Official IDL planner pages for vision creation exercises and future planning activities'
        },
        {
          id: 'r2-2',
          title: 'Chapter 10: Create Your Vision',
          type: 'pdf',
          description: 'Reading material from Identity Leadership book on vision development and goal setting'
        }
      ]
    },
    '3': {
      title: 'Develop Your Travel Plan',
      subtitle: 'Planning Your Path to Success',
      description: 'When you begin to work toward a goal with a plan of action steps, you assert a power and influence over your life. You know who you are, you know where you are going and you know how to get there.',
      duration: '20 minutes',
      videos: [
        {
          id: 'v3-1',
          title: 'Goals and How to Set Proper Goals',
          duration: '1 min',
          description: 'Mr. Graham explains goals and how to set proper goals that will propel you forward.',
          src: '/videos/stedman-strategic-planning.mp4'
        }
      ],
      assignments: [
        {
          id: 'a3-1',
          title: 'Goal Setting Framework',
          description: 'Set realistic, meaningful, well-defined goals that excite and motivate you. Goals must follow natural progression and require positive action.',
          type: 'planning'
        },
        {
          id: 'a3-2',
          title: '7-Day Time Audit',
          description: 'Track how you spend your 24 hours over 7 days. Audit at least 3 days (2 working days and 1 weekend day) to understand your time patterns.',
          type: 'worksheet'
        },
        {
          id: 'a3-3',
          title: 'Weekly Schedule Planning',
          description: 'Create a specific weekly schedule that reflects your action plan and relates directly to your vision. Plan your days to meet your goals.',
          type: 'planning'
        }
      ],
      resources: [
        {
          id: 'r3-1',
          title: 'Identity Leadership Planner 2024 - Pages 19-25',
          type: 'pdf',
          description: 'Time audit pages for tracking how you spend your 24 hours and planning your days to meet your goals'
        },
        {
          id: 'r3-2',
          title: 'Identity Leadership - Chapter 11',
          type: 'pdf',
          description: 'Chapter 11: Develop Your Travel Plan - Reading material on goal setting and strategic planning'
        }
      ]
    },
    '4': {
      title: 'Master the Rules of the Road',
      subtitle: 'Creating Your Personal Guiding Principles',
      description: 'Before putting your plans into action, create your own personal Rules of the Road - guidelines that will keep you on track in pursuit of a better life.',
      duration: '22 minutes',
      videos: [
        {
          id: 'v4-1',
          title: 'Rules of the Road',
          duration: '55 sec',
          description: 'Mr. Graham talks about the Rules of the Road and how they serve as guiding principles.',
          src: '/videos/stedman-personal-code.mp4'
        }
      ],
      assignments: [
        {
          id: 'a4-1',
          title: 'Creating Your Personal Rules of the Road',
          description: 'Write your personal rules of the road to help guide the way you live. Consider what principles are most important to you.',
          type: 'worksheet'
        },
        {
          id: 'a4-2',
          title: 'Managing Distractions & Taking Risks',
          description: 'List distractions you need to manage and identify one risk that would move you toward your vision.',
          type: 'planning'
        },
        {
          id: 'a4-3',
          title: 'Community Reflection & Sharing',
          description: 'Share a quote or guiding principle that resonates with you in the IDL Community.',
          type: 'planning'
        }
      ],
      resources: [
        {
          id: 'r4-1',
          title: 'Identity Leadership - Chapter 12',
          type: 'pdf',
          description: 'Chapter 12: Master the Rules of the Road - Reading material on creating guiding principles'
        },
        {
          id: 'r4-2',
          title: 'Identity Leadership Planner 2024 - Pages 27-32',
          type: 'pdf',
          description: 'Planner pages for creating your personal Rules of the Road and reflection exercises'
        }
      ]
    },
    '5': {
      title: 'Step Into The Outer Limits',
      subtitle: 'Stop Fearing the Unknown',
      description: 'Fear of the unknown is one of the greatest challenges when pursuing success. Learn to overcome your natural fear and step outside what has become comfortable or familiar.',
      duration: '25 minutes',
      videos: [
        {
          id: 'v5-1',
          title: 'Overcoming Fear and Taking Risks',
          duration: '1 min',
          description: 'Stedman Graham explains how to overcome fear of the unknown and take well-calculated risks for great progress.',
          src: '/videos/stedman-breakthrough.mp4'
        }
      ],
      assignments: [
        {
          id: 'a5-1',
          title: 'Pushing Into Your New Comfort Zone',
          description: 'Find something that will push you out of the safety zone and into a new comfort zone. Identify specific actions to expand your boundaries.',
          type: 'planning'
        },
        {
          id: 'a5-2',
          title: 'Confronting Your Fears',
          description: 'Name a fear that is holding you back and develop a specific plan to confront and overcome it through purposeful action.',
          type: 'worksheet'
        },
        {
          id: 'a5-3',
          title: 'Risk-Taking Reflection',
          description: 'Record and reflect on your risk-taking experience: support received, results achieved, courage sources, and problem-solving abilities.',
          type: 'worksheet'
        }
      ],
      resources: [
        {
          id: 'r5-1',
          title: 'Identity Leadership - Chapter 13',
          type: 'pdf',
          description: 'Chapter 13: Step Into The Outer Limits - Reading material on overcoming fear and taking calculated risks'
        },
        {
          id: 'r5-2',
          title: 'Identity Leadership Planner 2024 - Pages 33-38',
          type: 'pdf',
          description: 'Planner pages for comfort zone expansion exercises and fear confrontation activities'
        }
      ]
    },
    '6': {
      title: 'Pilot the Seasons of Change',
      subtitle: 'Be the Change You Want to See in the World',
      description: 'Learn to welcome, accept, and bring about change as a natural part of bettering your life. Develop resilience and flexibility to make change work for you.',
      duration: '28 minutes',
      videos: [
        {
          id: 'v6-1',
          title: 'Piloting the Seasons of Change',
          duration: '1 min',
          description: 'Stedman Graham explains how to navigate change as a natural part of the Nine Step Success Process and make it work for you.',
          src: '/videos/stedman-life-transitions.mp4'
        }
      ],
      assignments: [
        {
          id: 'a6-1',
          title: 'Learning to Be Flexible',
          description: 'Reflect on one change you need to make to achieve your vision. Identify what has stopped you and how to overcome fears and emotions.',
          type: 'planning'
        },
        {
          id: 'a6-2',
          title: 'Letting Go Reflection',
          description: 'Explore what you need to give up to make positive changes, how to handle loss, and strategies for managing stress and emotions.',
          type: 'worksheet'
        },
        {
          id: 'a6-3',
          title: 'Community Reflection on Change',
          description: 'Reflect on Gandhi\'s quote "Be the change you want to see in the world" and share insights about making individual impact.',
          type: 'planning'
        }
      ],
      resources: [
        {
          id: 'r6-1',
          title: 'Identity Leadership - Chapter 14',
          type: 'pdf', 
          description: 'Chapter 14: Pilot the Seasons of Change - Reading material on navigating change and building resilience'
        },
        {
          id: 'r6-2',
          title: 'Identity Leadership Planner 2024 - Pages 39-44',
          type: 'pdf',
          description: 'Planner pages for Learning to Be Flexible and Letting Go exercises'
        }
      ]
    },
    '7': {
      title: 'Build Your Dream Team',
      subtitle: 'Finding Your Dream Team',
      description: 'Build relationships with people who care about you and believe in your goals as you grow and expand the possibilities for your life. Having relationships that strengthen you is vital.',
      duration: '20 minutes',
      videos: [
        {
          id: 'v7-1',
          title: 'Building Your Dream Team',
          duration: '45 sec',
          description: 'Mr. Graham shares what it takes to build a dream team of supportive relationships.',
          src: '/videos/stedman-mentorship.mp4'
        }
      ],
      assignments: [
        {
          id: 'a7-1',
          title: 'Name Your Team',
          description: 'Make a list of the people on your team who care about you and believe in your goals.',
          type: 'planning'
        },
        {
          id: 'a7-2',
          title: '10 Trust-Building Behaviors',
          description: 'Practice the 10 traits and behaviors that build trust and strengthen relationships with your team.',
          type: 'worksheet'
        },
        {
          id: 'a7-3',
          title: 'Supportive Relationship Assessment',
          description: 'Evaluate your current relationships and identify areas for strengthening your support network.',
          type: 'worksheet'
        }
      ],
      resources: [
        {
          id: 'r7-1',
          title: 'Identity Leadership - Chapter 15',
          type: 'pdf',
          description: 'Chapter 15: Build Your Dream Team - Reading material on forming supportive relationships'
        },
        {
          id: 'r7-2',
          title: 'Identity Leadership Planner 2024 - Pages 45-47',
          type: 'pdf',
          description: 'Building Your Team - Planner pages for identifying your support network and trust-building exercises'
        }
      ]
    },
    '8': {
      title: 'Win by a Decision',
      subtitle: 'Make Good Choices',
      description: 'Once you decide who you want to be, you must then decide what you need to do to make it happen. Who you are in this world is largely the result of the decisions you make.',
      duration: '25 minutes',
      videos: [
        {
          id: 'v8-1',
          title: 'Win by a Decision',
          duration: '50 sec',
          description: 'Mr. Graham introduces Step Eight – Win by a Decision and explains how good decisions shape who you become.',
          src: '/videos/stedman-decision-making.mp4'
        }
      ],
      assignments: [
        {
          id: 'a8-1',
          title: 'Good vs Bad Decisions Analysis',
          description: 'Analyze the characteristics of good and bad decisions using the IDL framework to understand how decisions shape your life.',
          type: 'assessment'
        },
        {
          id: 'a8-2',
          title: 'Evaluating Past Decisions',
          description: 'List three of the biggest decisions you have made over the last five years and analyze what made them significant.',
          type: 'worksheet'
        },
        {
          id: 'a8-3',
          title: 'Future Decision Planning',
          description: 'Apply the good decision characteristics to plan upcoming important decisions in your life.',
          type: 'planning'
        }
      ],
      resources: [
        {
          id: 'r8-1',
          title: 'Identity Leadership - Chapter 16',
          type: 'pdf',
          description: 'Chapter 16: Win By Decision - Reading material on making good choices and decision-making principles'
        },
        {
          id: 'r8-2',
          title: 'Identity Leadership Planner 2024 - Pages 48-51',
          type: 'pdf',
          description: 'Planner pages for evaluating decisions and analyzing what makes decisions significant'
        }
      ]
    },
    '9': {
      title: 'Commit to Your Vision',
      subtitle: 'Create the Highest Grandest Vision Possible',
      description: 'Make a total commitment to your vision for a better life and the all-out pursuit of it. Commitment is giving all that you have to get all that you want.',
      duration: '30 minutes',
      videos: [
        {
          id: 'v9-1',
          title: 'Building Lifelong Commitment to Your Vision',
          duration: '1 min',
          description: 'Mr. Graham teaches how to build lifelong commitment to your vision and pursue excellence.',
          src: '/videos/stedman-commitment.mp4'
        }
      ],
      assignments: [
        {
          id: 'a9-1',
          title: 'Staying Focused on the Commitment',
          description: 'Write down commitments you have made, analyze positive results, and make new small commitments to build your power to keep commitments.',
          type: 'worksheet'
        },
        {
          id: 'a9-2',
          title: 'Committing to Excellence',
          description: 'Answer questions about how you can commit to helping others pursue a better life and make a commitment to excellence.',
          type: 'planning'
        },
        {
          id: 'a9-3',
          title: 'The Five Essential Commitments',
          description: 'Commit to: celebrating successes, continuous learning, helping others, growth as lifelong process, and implementing the Success Process.',
          type: 'contract'
        }
      ],
      resources: [
        {
          id: 'r9-1',
          title: 'Identity Leadership - Chapter 17',
          type: 'pdf',
          description: 'Chapter 17: Commit to Your Vision - Reading material on making total commitment to your vision'
        },
        {
          id: 'r9-2',
          title: 'Identity Leadership Planner 2024 - Pages 53-59',
          type: 'pdf',
          description: 'Planner pages for Staying Focused on the Commitment and Committing to Excellence exercises'
        }
      ]
    }
  };

  const currentStep = stepContent[stepId as keyof typeof stepContent];

  if (!currentStep) {
    return (
      <div className="min-h-screen bg-[#000033] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Step Not Found</h1>
          <Link to="/course" className="text-blue-400 hover:text-blue-300">
            Return to Course Journey
          </Link>
        </div>
      </div>
    );
  }

  const completionPercentage = Math.round(
    (completedItems.length / (currentStep.videos.length + currentStep.assignments.length)) * 100
  );

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/course" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Journey
          </Link>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">
              Step {stepId}: {currentStep.title}
            </h1>
            <h2 className="text-xl text-blue-400 mb-4">{currentStep.subtitle}</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-6">
              {currentStep.description}
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-white/60">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {currentStep.duration}
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2" />
                {currentStep.videos.length} Video
              </div>
              <div className="flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                {currentStep.assignments.length} Assignments
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6 mb-8"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-white">Your Progress</h3>
            <span className="text-2xl font-bold text-blue-400">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <p className="text-white/60 text-sm mt-2">
            Complete the video and all assignments to unlock the next step
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <Play className="w-6 h-6 mr-3 text-blue-400" />
              Video with Stedman Graham
            </h3>
            
            <div className="space-y-4">
              {currentStep.videos.map((video, index) => (
                <div key={video.id} className="bg-white/5 border border-white/10 rounded-xl p-6">
                  {(() => {
                    const videoMetadata = courseVideos.find(v => v.id === video.id);
                    return (
                      <VideoPlayer
                        src={video.src}
                        title={video.title}
                        stepId={parseInt(stepId!)}
                        videoId={video.id}
                        vimeoId={videoMetadata?.vimeoId}
                        vimeoHash={videoMetadata?.vimeoHash}
                      />
                    );
                  })()}
                  <div className="mt-4">
                    <p className="text-white/60 text-sm">{video.description}</p>
                    <div className="flex items-center mt-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                        completedItems.includes(video.id)
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {completedItems.includes(video.id) ? (
                          <CheckCircle size={16} />
                        ) : (
                          <Play size={14} />
                        )}
                      </div>
                      <span className={`text-sm ${
                        completedItems.includes(video.id) ? 'text-green-400' : 'text-white/60'
                      }`}>
                        {completedItems.includes(video.id) ? 'Completed' : 'Not started'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Assignments Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <FileText className="w-6 h-6 mr-3 text-purple-400" />
              Assignments
            </h3>
            
            <div className="space-y-4">
              {currentStep.assignments.map((assignment, index) => (
                <div
                  key={assignment.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer"
                  onClick={() => handleAssignmentClick(assignment)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                          completedItems.includes(assignment.id)
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-purple-500/20 text-purple-400'
                        }`}>
                          {completedItems.includes(assignment.id) ? (
                            <CheckCircle size={16} />
                          ) : (
                            <FileText size={14} />
                          )}
                        </div>
                        <h4 className="font-semibold text-white">{assignment.title}</h4>
                      </div>
                      <p className="text-white/60 text-sm mb-2 ml-11">{assignment.description}</p>
                      <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs ml-11 capitalize">
                        {assignment.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Resources Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <Download className="w-6 h-6 mr-3 text-green-400" />
            Downloadable Resources
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStep.resources.map((resource, index) => (
              <div
                key={resource.id}
                className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start flex-1">
                    <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <Download size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white mb-1">{resource.title}</h4>
                      <p className="text-white/60 text-sm mb-2">{resource.description}</p>
                      <span className="text-green-400 text-xs uppercase font-medium">{resource.type}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleResourceDownload(resource.id)}
                    className="bg-green-500/20 hover:bg-green-500/30 text-green-400 px-4 py-2 rounded-lg transition-colors ml-3 flex-shrink-0"
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          {completionPercentage === 100 ? (
            parseInt(stepId!) < 9 ? (
              <Link
                to={`/course/step/${parseInt(stepId!) + 1}`}
                className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                Continue to Next Step
                <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
              </Link>
            ) : (
              <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-2">🎉 Congratulations!</h3>
                <p className="text-white/60 mb-4">
                  You've completed the 9-Step Success Process!
                </p>
                <Link
                  to="/course"
                  className="inline-flex items-center bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Return to Journey Overview
                </Link>
              </div>
            )
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <p className="text-white/60 mb-4">
                Complete the video and all assignments to unlock the next step
              </p>
              <div className="text-white/40">
                {completedItems.length} of {currentStep.videos.length + currentStep.assignments.length} items completed
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Assignment Modal */}
      <AssignmentModal
        assignment={selectedAssignment}
        isOpen={isAssignmentModalOpen}
        onClose={() => setIsAssignmentModalOpen(false)}
        onComplete={handleAssignmentComplete}
        initialData={selectedAssignment ? savedAnswers[selectedAssignment.id] : undefined}
        isCompleted={selectedAssignment ? completedItems.includes(selectedAssignment.id) : false}
      />
    </div>
  );
};

export default StepDetails;