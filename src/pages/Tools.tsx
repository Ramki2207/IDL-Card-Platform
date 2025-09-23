import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, BookOpen } from 'lucide-react';
import { generatePDF } from '../utils/pdfGenerator';

const Tools = () => {
  const handleResourceDownload = (resourceId: string) => {
    generatePDF(resourceId);
  };

  const stepResources = [
    {
      stepId: 1,
      title: 'Step 1: Check Your ID',
      subtitle: 'Loving Yourself is the Cornerstone of Self-Actualization',
      resources: [
        {
          id: 'r1-1',
          title: 'IDL Planner Pages 7-10',
          description: 'Official IDL planner pages for the Love List exercise and self-reflection activities'
        },
        {
          id: 'r1-2',
          title: 'Identity Leadership Plan Pages 10-11',
          description: 'Identity Leadership planning pages for strengths assessment and goal setting'
        }
      ]
    },
    {
      stepId: 2,
      title: 'Step 2: Create Your Vision',
      subtitle: 'Beginning with the End in Mind',
      resources: [
        {
          id: 'r2-1',
          title: 'IDL Planner Pages 13-17 - Creating Your Vision',
          description: 'Official IDL planner pages for vision creation exercises and future planning activities'
        },
        {
          id: 'r2-2',
          title: 'Chapter 10: Create Your Vision',
          description: 'Reading material from Identity Leadership book on vision development and goal setting'
        }
      ]
    },
    {
      stepId: 3,
      title: 'Step 3: Develop Your Travel Plan',
      subtitle: 'Planning Your Path to Success',
      resources: [
        {
          id: 'r3-1',
          title: 'Identity Leadership Planner 2024 - Pages 19-25',
          description: 'Time audit pages for tracking how you spend your 24 hours and planning your days to meet your goals'
        },
        {
          id: 'r3-2',
          title: 'Identity Leadership - Chapter 11',
          description: 'Chapter 11: Develop Your Travel Plan - Reading material on goal setting and strategic planning'
        }
      ]
    },
    {
      stepId: 4,
      title: 'Step 4: Master the Rules of the Road',
      subtitle: 'Creating Your Personal Guiding Principles',
      resources: [
        {
          id: 'r4-1',
          title: 'Identity Leadership - Chapter 12',
          description: 'Chapter 12: Master the Rules of the Road - Reading material on creating guiding principles'
        },
        {
          id: 'r4-2',
          title: 'Identity Leadership Planner 2024 - Pages 27-32',
          description: 'Planner pages for creating your personal Rules of the Road and reflection exercises'
        }
      ]
    },
    {
      stepId: 5,
      title: 'Step 5: Step Into The Outer Limits',
      subtitle: 'Stop Fearing the Unknown',
      resources: [
        {
          id: 'r5-1',
          title: 'Identity Leadership - Chapter 13',
          description: 'Chapter 13: Step Into The Outer Limits - Reading material on overcoming fear and taking calculated risks'
        },
        {
          id: 'r5-2',
          title: 'Identity Leadership Planner 2024 - Pages 33-38',
          description: 'Planner pages for comfort zone expansion exercises and fear confrontation activities'
        }
      ]
    },
    {
      stepId: 6,
      title: 'Step 6: Pilot the Seasons of Change',
      subtitle: 'Be the Change You Want to See in the World',
      resources: [
        {
          id: 'r6-1',
          title: 'Identity Leadership - Chapter 14',
          description: 'Chapter 14: Pilot the Seasons of Change - Reading material on navigating change and building resilience'
        },
        {
          id: 'r6-2',
          title: 'Identity Leadership Planner 2024 - Pages 39-44',
          description: 'Planner pages for Learning to Be Flexible and Letting Go exercises'
        }
      ]
    },
    {
      stepId: 7,
      title: 'Step 7: Build Your Dream Team',
      subtitle: 'Finding Your Dream Team',
      resources: [
        {
          id: 'r7-1',
          title: 'Identity Leadership - Chapter 15',
          description: 'Chapter 15: Build Your Dream Team - Reading material on forming supportive relationships'
        },
        {
          id: 'r7-2',
          title: 'Identity Leadership Planner 2024 - Pages 45-47',
          description: 'Building Your Team - Planner pages for identifying your support network and trust-building exercises'
        }
      ]
    },
    {
      stepId: 8,
      title: 'Step 8: Win by a Decision',
      subtitle: 'Make Good Choices',
      resources: [
        {
          id: 'r8-1',
          title: 'Identity Leadership - Chapter 16',
          description: 'Chapter 16: Win By Decision - Reading material on making good choices and decision-making principles'
        },
        {
          id: 'r8-2',
          title: 'Identity Leadership Planner 2024 - Pages 48-51',
          description: 'Planner pages for evaluating decisions and analyzing what makes decisions significant'
        }
      ]
    },
    {
      stepId: 9,
      title: 'Step 9: Commit to Your Vision',
      subtitle: 'Create the Highest Grandest Vision Possible',
      resources: [
        {
          id: 'r9-1',
          title: 'Identity Leadership - Chapter 17',
          description: 'Chapter 17: Commit to Your Vision - Reading material on making total commitment to your vision'
        },
        {
          id: 'r9-2',
          title: 'Identity Leadership Planner 2024 - Pages 53-59',
          description: 'Planner pages for Staying Focused on the Commitment and Committing to Excellence exercises'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Downloadable Resources
          </h1>
          <p className="text-white/60">
            Access all the worksheets, planners, and reading materials for the 9-Step Success Process. 
            Download the resources you need to complete your assignments and deepen your learning.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-12">
          {stepResources.map((step, stepIndex) => (
            <motion.div
              key={step.stepId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: stepIndex * 0.1 }}
              className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
            >
              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="font-bold text-sm">{step.stepId}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">{step.title}</h2>
                    <p className="text-blue-400 text-sm">{step.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {step.resources.map((resource, resourceIndex) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (stepIndex * 0.1) + (resourceIndex * 0.05) }}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start flex-1">
                        <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                          {resource.title.includes('Chapter') ? (
                            <BookOpen size={18} />
                          ) : (
                            <FileText size={18} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-white mb-1 text-sm leading-tight">
                            {resource.title}
                          </h3>
                          <p className="text-white/60 text-xs leading-relaxed">
                            {resource.description}
                          </p>
                          <div className="mt-2">
                            <span className="text-green-400 text-xs uppercase font-medium">PDF</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleResourceDownload(resource.id)}
                        className="bg-green-500/20 hover:bg-green-500/30 text-green-400 p-2 rounded-lg transition-colors ml-3 flex-shrink-0 group-hover:scale-105 transform duration-200"
                        title="Download PDF"
                      >
                        <Download size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-6 text-center"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Complete Resource Library</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-400">18</div>
              <div className="text-white/60 text-sm">Total Resources</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">9</div>
              <div className="text-white/60 text-sm">Book Chapters</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">9</div>
              <div className="text-white/60 text-sm">Planner Sections</div>
            </div>
          </div>
          <p className="text-white/60 text-sm mt-4">
            All resources are professionally formatted PDFs ready for download and use
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Tools;