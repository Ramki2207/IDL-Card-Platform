import React, { useState } from 'react';
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, FileText, Download, CheckCircle, Clock, Users } from 'lucide-react';
import VideoPlayer from '../components/common/VideoPlayer';
import AssignmentModal from '../components/assignments/AssignmentModal';
import { generatePDF } from '../utils/pdfGenerator';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const StepDetails: React.FC = () => {
  const { stepId } = useParams<{ stepId: string }>();
  const { user } = useAuth();
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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
        .select('assignment_id')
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
      const completedVideoIds = videos?.map(v => v.video_id) || [];
      
      setCompletedItems([...completedAssignmentIds, ...completedVideoIds]);
    } catch (error) {
      console.error('Failed to load step progress:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleCompletion = (itemId: string) => {
    setCompletedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleAssignmentClick = (assignment: any) => {
    setSelectedAssignment(assignment);
    setIsAssignmentModalOpen(true);
  };

  const handleAssignmentComplete = (assignmentId: string, data: any) => {
    saveAssignmentCompletion(assignmentId, data);
  };

  const saveAssignmentCompletion = async (assignmentId: string, data: any) => {
    if (!user || !stepId) return;

    try {
      // Save assignment submission
      await supabase
        .from('assignment_submissions')
        .upsert({
          user_id: user.id,
          assignment_id: assignmentId,
          step_id: parseInt(stepId),
          assignment_type: 'interactive',
          submission_data: data,
          submitted_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,assignment_id'
        });

      // Update completed items
      toggleCompletion(assignmentId);
      
      // Update overall step progress
      await updateStepProgress();
    } catch (error) {
      console.error('Failed to save assignment:', error);
    }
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
      subtitle: 'Discover Your Athletic Identity',
      description: 'Understanding who you are as an athlete and as a person beyond sports is the foundation of identity leadership.',
      duration: '15 minutes',
      videos: [
        {
          id: 'v1-1',
          title: 'Your Athletic Identity vs. Personal Identity',
          duration: '45 sec',
          description: 'Stedman Graham explains the critical difference between your worth as a person and your performance as an athlete.',
          src: '/videos/stedman-athletic-identity.mp4'
        }
      ],
      assignments: [
        {
          id: 'a1-1',
          title: 'Athletic Identity Map',
          description: 'Create a visual map showing your identity as an athlete vs. your identity as a person.',
          type: 'worksheet'
        },
        {
          id: 'a1-2',
          title: 'Core Values Assessment for Athletes',
          description: 'Identify the 5 core values that drive your athletic performance and life decisions.',
          type: 'assessment'
        },
        {
          id: 'a1-3',
          title: 'Beyond the Game Reflection',
          description: 'Write about who you are when you\'re not competing or training.',
          type: 'journal'
        }
      ],
      resources: [
        {
          id: 'r1-1',
          title: 'Athletic Identity Worksheet',
          type: 'pdf',
          description: 'Comprehensive worksheet to map your athletic vs. personal identity'
        },
        {
          id: 'r1-2',
          title: 'Core Values Assessment Tool',
          type: 'pdf',
          description: 'Professional assessment tool to identify your core values'
        }
      ]
    },
    '2': {
      title: 'Create Your Vision',
      subtitle: 'Athletic Dreams & Life Purpose',
      description: 'Develop a clear vision that encompasses both your athletic goals and your life beyond sports.',
      duration: '20 minutes',
      videos: [
        {
          id: 'v2-1',
          title: 'Visioning for Athletic Success',
          duration: '1 min',
          description: 'Stedman Graham shares the power of creating compelling visions that integrate athletic achievement with life purpose.',
          src: '/videos/stedman-athletic-vision.mp4'
        }
      ],
      assignments: [
        {
          id: 'a2-1',
          title: 'Athletic Vision Board',
          description: 'Create a vision board that includes both athletic achievements and life goals.',
          type: 'creative'
        },
        {
          id: 'a2-2',
          title: 'Letter from Future Champion Self',
          description: 'Write a letter from your future self who has achieved both athletic and life success.',
          type: 'journal'
        },
        {
          id: 'a2-3',
          title: 'Purpose Statement for Athletes',
          description: 'Craft a personal mission statement that integrates your athletic and life purposes.',
          type: 'worksheet'
        }
      ],
      resources: [
        {
          id: 'r2-1',
          title: 'Athletic Vision Planning Template',
          type: 'pdf',
          description: 'Step-by-step template for creating your comprehensive athletic vision'
        },
        {
          id: 'r2-2',
          title: 'Transition Planning Guide',
          type: 'pdf',
          description: 'Guide for planning transitions in your athletic career'
        }
      ]
    },
    '3': {
      title: 'Develop Your Travel Plan',
      subtitle: 'Strategic Planning for Athletic Excellence',
      description: 'Create a comprehensive roadmap that balances athletic training, competition, and personal development.',
      duration: '18 minutes',
      videos: [
        {
          id: 'v3-1',
          title: 'Goal Setting for Peak Performance',
          duration: '50 sec',
          description: 'Stedman Graham reveals the essentials of setting and achieving both short-term and long-term athletic goals.',
          src: '/videos/stedman-goal-setting.mp4'
        }
      ],
      assignments: [
        {
          id: 'a3-1',
          title: 'Athletic Development Timeline',
          description: 'Create a detailed timeline for your athletic career with key milestones.',
          type: 'planning'
        },
        {
          id: 'a3-2',
          title: 'Training & Life Balance Plan',
          description: 'Design a weekly schedule that optimizes both athletic training and personal growth.',
          type: 'worksheet'
        },
        {
          id: 'a3-3',
          title: 'Mental Performance Goals',
          description: 'Set specific mental training goals to enhance your competitive performance.',
          type: 'assessment'
        }
      ],
      resources: [
        {
          id: 'r3-1',
          title: 'Athletic Planning Template',
          type: 'pdf',
          description: 'Comprehensive template for strategic athletic planning'
        },
        {
          id: 'r3-2',
          title: 'Mental Training Exercises',
          type: 'pdf',
          description: 'Collection of mental training exercises for peak performance'
        }
      ]
    },
    '4': {
      title: 'Master the Rules of the Road',
      subtitle: 'Athletic Principles & Life Standards',
      description: 'Establish the fundamental principles that will guide your decisions both in competition and in life.',
      duration: '22 minutes',
      videos: [
        {
          id: 'v4-1',
          title: 'The Athlete\'s Code: Non-Negotiable Standards',
          duration: '55 sec',
          description: 'Stedman Graham discusses developing personal standards that maintain your integrity in all situations.',
          src: '/videos/stedman-athlete-code.mp4'
        }
      ],
      assignments: [
        {
          id: 'a4-1',
          title: 'Personal Athletic Code',
          description: 'Create your own code of conduct that governs your behavior in training and competition.',
          type: 'worksheet'
        },
        {
          id: 'a4-2',
          title: 'Pressure Decision Scenarios',
          description: 'Practice decision-making through various high-pressure athletic scenarios.',
          type: 'simulation'
        },
        {
          id: 'a4-3',
          title: 'Discipline Tracking System',
          description: 'Design a system to track and maintain discipline in your daily routines.',
          type: 'planning'
        }
      ],
      resources: [
        {
          id: 'r4-1',
          title: 'Athletic Code Template',
          type: 'pdf',
          description: 'Template for creating your personal athletic code of conduct'
        },
        {
          id: 'r4-2',
          title: 'Decision-Making Framework',
          type: 'pdf',
          description: 'Framework for making identity-based decisions'
        }
      ]
    },
    '5': {
      title: 'Step Into The Outer Limits',
      subtitle: 'Breaking Athletic & Personal Barriers',
      description: 'Push beyond your comfort zone to achieve breakthrough performance in sports and life.',
      duration: '25 minutes',
      videos: [
        {
          id: 'v5-1',
          title: 'The Psychology of Peak Performance',
          duration: '1 min',
          description: 'Stedman Graham explores the mental aspects of achieving your absolute best in competition.',
          src: '/videos/stedman-peak-performance.mp4'
        }
      ],
      assignments: [
        {
          id: 'a5-1',
          title: 'Comfort Zone Challenge Map',
          description: 'Identify areas where you need to push beyond comfort zones in training and competition.',
          type: 'assessment'
        },
        {
          id: 'a5-2',
          title: '30-Day Breakthrough Challenge',
          description: 'Design and commit to a 30-day challenge that pushes your athletic limits.',
          type: 'challenge'
        },
        {
          id: 'a5-3',
          title: 'Fear Transformation Worksheet',
          description: 'Convert your biggest athletic fears into actionable performance strategies.',
          type: 'worksheet'
        }
      ],
      resources: [
        {
          id: 'r5-1',
          title: 'Peak Performance Checklist',
          type: 'pdf',
          description: 'Comprehensive checklist for achieving peak performance'
        },
        {
          id: 'r5-2',
          title: 'Breakthrough Training Guide',
          type: 'pdf',
          description: 'Guide for pushing beyond your current limits'
        }
      ]
    },
    '6': {
      title: 'Pilot the Seasons of Change',
      subtitle: 'Navigating Athletic Career Transitions',
      description: 'Master the art of adapting to changes in your athletic career and personal life.',
      duration: '28 minutes',
      videos: [
        {
          id: 'v6-1',
          title: 'The Athletic Career Lifecycle',
          duration: '1 min',
          description: 'Stedman Graham guides you through the different phases of an athletic career and how to navigate each one.',
          src: '/videos/stedman-career-lifecycle.mp4'
        }
      ],
      assignments: [
        {
          id: 'a6-1',
          title: 'Career Transition Timeline',
          description: 'Map out potential transitions in your athletic career and preparation strategies.',
          type: 'planning'
        },
        {
          id: 'a6-2',
          title: 'Resilience Building Plan',
          description: 'Create a comprehensive plan for building mental and emotional resilience.',
          type: 'worksheet'
        },
        {
          id: 'a6-3',
          title: 'Change Adaptation Strategies',
          description: 'Develop specific strategies for adapting to various types of change.',
          type: 'strategy'
        }
      ],
      resources: [
        {
          id: 'r6-1',
          title: 'Transition Planning Workbook',
          type: 'pdf',
          description: 'Comprehensive workbook for planning career transitions'
        },
        {
          id: 'r6-2',
          title: 'Resilience Assessment Tool',
          type: 'pdf',
          description: 'Tool for assessing and building resilience'
        }
      ]
    },
    '7': {
      title: 'Build Your Dream Team',
      subtitle: 'Creating Your Athletic Support Network',
      description: 'Assemble the right team of coaches, mentors, and supporters to maximize your potential.',
      duration: '20 minutes',
      videos: [
        {
          id: 'v7-1',
          title: 'The Power of Athletic Mentorship',
          duration: '45 sec',
          description: 'Stedman Graham explains how to find and work with mentors who can accelerate your development.',
          src: '/videos/stedman-mentorship.mp4'
        }
      ],
      assignments: [
        {
          id: 'a7-1',
          title: 'Dream Team Blueprint',
          description: 'Design your ideal support team including coaches, mentors, and advisors.',
          type: 'planning'
        },
        {
          id: 'a7-2',
          title: 'Mentor Outreach Strategy',
          description: 'Create a plan for connecting with potential mentors in your sport and beyond.',
          type: 'strategy'
        },
        {
          id: 'a7-3',
          title: 'Relationship Investment Plan',
          description: 'Develop strategies for nurturing and maintaining key relationships.',
          type: 'worksheet'
        }
      ],
      resources: [
        {
          id: 'r7-1',
          title: 'Team Building Template',
          type: 'pdf',
          description: 'Template for building your ideal support team'
        },
        {
          id: 'r7-2',
          title: 'Mentorship Guide',
          type: 'pdf',
          description: 'Complete guide to finding and working with mentors'
        }
      ]
    },
    '8': {
      title: 'Win by a Decision',
      subtitle: 'Athletic Decision-Making Excellence',
      description: 'Master the art of making decisions that align with your identity and lead to success.',
      duration: '25 minutes',
      videos: [
        {
          id: 'v8-1',
          title: 'Identity-Based Decision Making',
          duration: '50 sec',
          description: 'Stedman Graham teaches how to make decisions based on who you are, not just what you want.',
          src: '/videos/stedman-decision-making.mp4'
        }
      ],
      assignments: [
        {
          id: 'a8-1',
          title: 'Decision-Making Framework',
          description: 'Create a personal framework for making important athletic and life decisions.',
          type: 'framework'
        },
        {
          id: 'a8-2',
          title: 'Strategic Competition Plan',
          description: 'Develop strategic approaches for your next major competition or season.',
          type: 'strategy'
        },
        {
          id: 'a8-3',
          title: 'Values-Based Choice Audit',
          description: 'Review recent decisions and assess alignment with your core values.',
          type: 'assessment'
        }
      ],
      resources: [
        {
          id: 'r8-1',
          title: 'Decision Matrix Template',
          type: 'pdf',
          description: 'Template for making complex decisions using a matrix approach'
        },
        {
          id: 'r8-2',
          title: 'Strategic Planning Workbook',
          type: 'pdf',
          description: 'Workbook for strategic planning and decision making'
        }
      ]
    },
    '9': {
      title: 'Commit to Your Vision',
      subtitle: 'Sustaining Athletic & Life Excellence',
      description: 'Develop the commitment and systems needed to achieve your long-term vision.',
      duration: '30 minutes',
      videos: [
        {
          id: 'v9-1',
          title: 'The Championship Mindset: Sustained Excellence',
          duration: '1 min',
          description: 'Stedman Graham shares the mental approach needed for long-term success in athletics and life.',
          src: '/videos/stedman-championship-mindset.mp4'
        }
      ],
      assignments: [
        {
          id: 'a9-1',
          title: 'Commitment Contract',
          description: 'Create a formal commitment to your athletic and life vision with specific actions.',
          type: 'contract'
        },
        {
          id: 'a9-2',
          title: 'Accountability Partnership Plan',
          description: 'Establish accountability partnerships to support your long-term goals.',
          type: 'planning'
        },
        {
          id: 'a9-3',
          title: 'Legacy Vision Statement',
          description: 'Define the legacy you want to leave through your athletic career and beyond.',
          type: 'vision'
        }
      ],
      resources: [
        {
          id: 'r9-1',
          title: 'Commitment Planning Guide',
          type: 'pdf',
          description: 'Guide for creating and maintaining long-term commitments'
        },
        {
          id: 'r9-2',
          title: 'Legacy Building Workbook',
          type: 'pdf',
          description: 'Workbook for defining and building your legacy'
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
                  <VideoPlayer
                    src={video.src}
                    title={video.title}
                    stepId={parseInt(stepId!)}
                    videoId={video.id}
                  />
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
                  You've completed your Identity Leadership journey for athletes!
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
        isCompleted={selectedAssignment ? completedItems.includes(selectedAssignment.id) : false}
      />
    </div>
  );
};

export default StepDetails;