import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Download, CheckCircle, FileText, Target, PenTool, Lightbulb, Calendar, Users, Brain, Award, Handshake, Eye } from 'lucide-react';

interface Assignment {
  id: string;
  title: string;
  description: string;
  type: string;
}

interface AssignmentModalProps {
  assignment: Assignment | null;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (assignmentId: string, data: any) => void;
  isCompleted: boolean;
}

const AssignmentModal: React.FC<AssignmentModalProps> = ({
  assignment,
  isOpen,
  onClose,
  onComplete,
  isCompleted
}) => {
  const [assignmentData, setAssignmentData] = useState<any>({});
  const [isSaving, setIsSaving] = useState(false);

  // Reset data when assignment changes
  useEffect(() => {
    if (assignment) {
      setAssignmentData({});
    }
  }, [assignment]);

  if (!assignment) return null;

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onComplete(assignment.id, assignmentData);
    setIsSaving(false);
  };

  const getAssignmentIcon = (type: string) => {
    switch (type) {
      case 'reflection': return <Brain className="w-5 h-5 text-blue-400" />;
      case 'planning': return <Target className="w-5 h-5 text-green-400" />;
      case 'writing': return <PenTool className="w-5 h-5 text-purple-400" />;
      case 'assessment': return <CheckCircle className="w-5 h-5 text-orange-400" />;
      case 'vision': return <Eye className="w-5 h-5 text-cyan-400" />;
      default: return <FileText className="w-5 h-5 text-gray-400" />;
    }
  };

  const hasContent = () => {
    return Object.values(assignmentData).some(value => 
      typeof value === 'string' && value.trim().length > 0
    );
  };

  const handleInputChange = (field: string, value: any) => {
    setAssignmentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const renderAssignmentContent = () => {
    switch (assignment.id) {
      // Step 1 Assignments
      case 'a5-1':
        return (
          <div className="space-y-6">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-red-400 mb-2">Love List Exercise</h4>
              <p className="text-white/80 text-sm mb-4">
                Set a timer for 1 minute and write down all the things you love in this world. Then reflect on your top 3 and group them into categories.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Part 1: Love List (1 Minute Timer)</label>
                  <textarea
                    placeholder="Write down ALL the things you love in this world..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500 h-32"
                    value={formData.loveList || ''}
                    onChange={(e) => handleInputChange('loveList', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Top 3 Most Important</label>
                  <input
                    type="text"
                    placeholder="Select your top 3 words/things..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500"
                    value={formData.top3 || ''}
                    onChange={(e) => handleInputChange('top3', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Group into Categories & Explain Why</label>
                  <textarea
                    placeholder="Group your top 3 into categories and explain why they're important..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-red-500 h-24"
                    value={formData.categories || ''}
                    onChange={(e) => handleInputChange('categories', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'a1-2':
        return (
          <div className="space-y-6">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-purple-400 mb-2">Loving Your Strengths Assessment</h4>
              <p className="text-white/80 text-sm mb-4">
                Rate your belief in each strength from 1-10. Remember: everyone has talents. A talent is what you do well and enjoy doing.
              </p>
              <div className="space-y-3">
                {['My Talents', 'My Creativity', 'My Problem-Solving', 'My Communication', 'My Empathy', 
                  'My Resilience', 'My Vision', 'My Leadership', 'My Authenticity', 'My Potential'].map((strength, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-white/80">{strength}</span>
                    <div className="flex space-x-1">
                      {[1,2,3,4,5,6,7,8,9,10].map(num => (
                        <button
                          key={num}
                          onClick={() => handleInputChange(`strength_${index}`, num)}
                          className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                            formData[`strength_${index}`] === num
                              ? 'bg-purple-500 text-white'
                              : 'bg-white/10 text-white/60 hover:bg-white/20'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'a1-3':
        return (
          <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Self-Actualization Journey Reflection</h4>
              <p className="text-white/80 text-sm mb-4">
                Reflect on your journey to self-actualization, meaningful relationships, and how you make a positive impact.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">What does self-actualization mean to you?</label>
                  <textarea
                    placeholder="Describe your understanding of self-actualization..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={formData.selfActualization || ''}
                    onChange={(e) => handleInputChange('selfActualization', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">How do you create meaningful relationships?</label>
                  <textarea
                    placeholder="Describe how you build and maintain meaningful relationships..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={formData.relationships || ''}
                    onChange={(e) => handleInputChange('relationships', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">How do you make a positive impact?</label>
                  <textarea
                    placeholder="Describe how you contribute positively to others and your community..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={formData.impact || ''}
                    onChange={(e) => handleInputChange('impact', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      // Step 2 Assignments
      case 'a6-3':
        return (
          <div className="space-y-6">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-green-400 mb-2">Creating Your Vision - Future Life Planning</h4>
              <p className="text-white/80 text-sm mb-4">
                Envision your future 3, 5, 10, and 20 years from now. Consider both personal and professional aspects of your life.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">3 Years from Now</label>
                  <textarea
                    placeholder="Where do you see yourself in 3 years? What will you have accomplished?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-20"
                    value={formData.threeYears || ''}
                    onChange={(e) => handleInputChange('threeYears', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">5 Years from Now</label>
                  <textarea
                    placeholder="Describe your life and achievements in 5 years..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-20"
                    value={formData.fiveYears || ''}
                    onChange={(e) => handleInputChange('fiveYears', e.target.value)}
                  />
                </div>
                <>
                  <div>
                    <label className="block text-white font-medium mb-2">10 Years from Now</label>
                    <textarea
                      placeholder="What will your life look like in 10 years?"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-20"
                      value={formData.tenYears || ''}
                      onChange={(e) => handleInputChange('tenYears', e.target.value)}
                    />
                  </div>
                </>
                <div>
                  <label className="block text-white font-medium mb-2">20 Years from Now</label>
                  <textarea
                    placeholder="Envision your ultimate life vision 20 years from now..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-20"
                    value={formData.twentyYears || ''}
                    onChange={(e) => handleInputChange('twentyYears', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'a2-2':
        return (
          <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Vision Goal Setting</h4>
              <p className="text-white/80 text-sm mb-4">
                Set specific goals that will serve as stepping stones toward fulfillment of your vision.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Short-term Goals (3-6 months)</label>
                  <textarea
                    placeholder="List 3-5 goals you want to achieve in the next 3-6 months..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={formData.shortTermGoals || ''}
                    onChange={(e) => handleInputChange('shortTermGoals', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Medium-term Goals (1-2 years)</label>
                  <textarea
                    placeholder="What do you want to accomplish in 1-2 years?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={formData.mediumTermGoals || ''}
                    onChange={(e) => handleInputChange('mediumTermGoals', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Long-term Goals (3-5 years)</label>
                  <textarea
                    placeholder="Describe your major long-term goals..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={formData.longTermGoals || ''}
                    onChange={(e) => handleInputChange('longTermGoals', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'a2-3':
        return (
          <div className="space-y-6">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-purple-400 mb-2">Vision Board Creation</h4>
              <p className="text-white/80 text-sm mb-4">
                Draw out your vision or use a vision board app to visualize your notes and future aspirations.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Visual Elements for Your Vision Board</label>
                  <textarea
                    placeholder="Describe the images, colors, and visual elements that represent your vision..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-24"
                    value={formData.visualElements || ''}
                    onChange={(e) => handleInputChange('visualElements', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Key Themes and Categories</label>
                  <textarea
                    placeholder="What are the main themes of your vision? (Career, relationships, health, etc.)"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-24"
                    value={formData.themes || ''}
                    onChange={(e) => handleInputChange('themes', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Inspirational Words and Phrases</label>
                  <textarea
                    placeholder="List powerful words and phrases that inspire and motivate you..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-24"
                    value={formData.inspirationalWords || ''}
                    onChange={(e) => handleInputChange('inspirationalWords', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      // Step 3 Assignments
      case 'a9-3':
        return (
          <div className="space-y-6">
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-orange-400 mb-2">Goal Setting Framework</h4>
              <p className="text-white/80 text-sm mb-4">
                Set realistic, meaningful, well-defined goals that excite and motivate you. Goals must follow natural progression and require positive action.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Goal 1: Most Important Goal</label>
                  <input
                    type="text"
                    placeholder="What is your most important goal right now?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 mb-2"
                    value={formData.goal1 || ''}
                    onChange={(e) => handleInputChange('goal1', e.target.value)}
                  />
                  <textarea
                    placeholder="Why is this goal meaningful to you? How will it move you toward your vision?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 h-20"
                    value={formData.goal1Why || ''}
                    onChange={(e) => handleInputChange('goal1Why', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Goal 2: Secondary Priority</label>
                  <input
                    type="text"
                    placeholder="What is your second most important goal?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 mb-2"
                    value={formData.goal2 || ''}
                    onChange={(e) => handleInputChange('goal2', e.target.value)}
                  />
                  <textarea
                    placeholder="How does this goal support your overall vision?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 h-20"
                    value={formData.goal2Why || ''}
                    onChange={(e) => handleInputChange('goal2Why', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Goal 3: Supporting Goal</label>
                  <input
                    type="text"
                    placeholder="What is your third goal?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 mb-2"
                    value={formData.goal3 || ''}
                    onChange={(e) => handleInputChange('goal3', e.target.value)}
                  />
                  <textarea
                    placeholder="How does this goal complement your other goals?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500 h-20"
                    value={formData.goal3Why || ''}
                    onChange={(e) => handleInputChange('goal3Why', e.target.value)}
                  />
                </div>
              </div>
            </div>
        );

      case 'a6-1':
        return (
          <div className="space-y-6">
            <div className="bg-teal-500/10 border border-teal-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-teal-400 mb-2">7-Day Time Audit</h4>
              <p className="text-white/80 text-sm mb-4">
                Track how you spend your 24 hours over 7 days. Audit at least 3 days (2 working days and 1 weekend day) to understand your time patterns.
              </p>
              <div className="space-y-4">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
                  <div key={day}>
                    <label className="block text-white font-medium mb-2">{day}</label>
                    <textarea
                      placeholder={`How did you spend your time on ${day}? Include work, personal time, sleep, etc.`}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-teal-500 h-16"
                      value={formData[`day${index + 1}`] || ''}
                      onChange={(e) => handleInputChange(`day${index + 1}`, e.target.value)}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-white font-medium mb-2">Time Audit Reflection</label>
                  <textarea
                    placeholder="What patterns do you notice? Where is your time being wasted? What changes need to be made?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-teal-500 h-24"
                    value={formData.reflection || ''}
                    onChange={(e) => handleInputChange('reflection', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'a3-3':
        return (
          <div className="space-y-6">
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-cyan-400 mb-2">Weekly Schedule Planning</h4>
              <p className="text-white/80 text-sm mb-4">
                Create a specific weekly schedule that reflects your action plan and relates directly to your vision. Plan your days to meet your goals.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Ideal Weekly Schedule</label>
                  <textarea
                    placeholder="Design your ideal weekly schedule. Include time blocks for goals, work, personal development, relationships, etc."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-500 h-32"
                    value={formData.weeklySchedule || ''}
                    onChange={(e) => handleInputChange('weeklySchedule', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Daily Goal-Related Activities</label>
                  <textarea
                    placeholder="What specific activities will you do each day to move toward your goals?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-500 h-24"
                    value={formData.dailyActivities || ''}
                    onChange={(e) => handleInputChange('dailyActivities', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Time Management Strategies</label>
                  <textarea
                    placeholder="How will you manage your time more effectively? What systems will you use?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-500 h-24"
                    value={formData.timeManagement || ''}
                    onChange={(e) => handleInputChange('timeManagement', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">10 Years From Now</label>
                  <textarea
                    value={assignmentData.tenYears || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, tenYears: e.target.value})}
                    placeholder="Describe your long-term vision - what legacy are you building?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">20 Years From Now</label>
                  <textarea
                    value={assignmentData.twentyYears || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, twentyYears: e.target.value})}
                    placeholder="What is your ultimate life vision? How do you want to be remembered?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a2-3') {
          // Step 2 Assignment 3: Vision Board Creation
          return (
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">Vision Board Creation</h4>
                <p className="text-white/80 text-sm">
                  Draw out your vision or use a vision board app to visualize your notes and future aspirations.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Visual Elements for Your Vision Board</label>
                  <textarea
                    value={assignmentData.visualElements || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, visualElements: e.target.value})}
                    placeholder="Describe the images, words, colors, and symbols you would include on your vision board..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Key Themes and Categories</label>
                  <textarea
                    value={assignmentData.visionThemes || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, visionThemes: e.target.value})}
                    placeholder="What are the main themes? (Career, Family, Health, Travel, Impact, etc.)"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Daily Actions Inspired by Your Vision</label>
                  <textarea
                    value={assignmentData.visionActions || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, visionActions: e.target.value})}
                    placeholder="What daily actions will you take to move toward this vision?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a4-1') {
          return (
            <div className="space-y-6">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 className="text-purple-300 font-semibold mb-2">Zig Ziglar Quote</h4>
                <p className="text-white/80 text-sm italic">
                  "You are free to choose, but the choices you make today will determine what you will have, be, and do in the tomorrow of your life."
                </p>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="text-blue-300 font-semibold mb-2">Sample Rules of the Road</h4>
                <div className="text-white/80 text-sm space-y-2">
                  <p>💗 Be as honest as possible. You have no value to other people if they cannot believe what you say.</p>
                  <p>⚒️ Do the work that is required. What you put into any project is reflected in how it turns out.</p>
                  <p>➕ Maintain a positive attitude. Being positive begins with eliminating the negative.</p>
                  <p>💭 Take the time to think things through. Those who think and plan get the greatest benefit.</p>
                  <p>🖼️ Look at the big picture. This perspective offers leadership and opens greater opportunities.</p>
                </div>
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">My Personal Rules of the Road</label>
                <textarea
                  name="personalRules"
                  placeholder="Write your personal rules of the road to help guide the way you live. Write as many as you think are pertinent to you..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-32"
                  value={assignmentData.personalRules || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, personalRules: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Why These Rules Matter to Me</label>
                <textarea
                  name="rulesImportance"
                  placeholder="Explain why these rules are important and how they will help guide your decisions..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-24"
                  value={assignmentData.rulesImportance || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, rulesImportance: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">How I Will Review and Apply These Rules</label>
                <textarea
                  name="reviewPlan"
                  placeholder="Describe how you will review these rules often to help you stay on track..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-24"
                  value={assignmentData.reviewPlan || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, reviewPlan: e.target.value})}
                />
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a4-2') {
          return (
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 className="text-green-300 font-semibold mb-2">Managing Distractions & Taking Strategic Risks</h4>
                <p className="text-white/80 text-sm">
                  Identify what distractions you need to manage and what strategic risk could move you toward your vision.
                </p>
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Distractions I Need to Manage</label>
                <textarea
                  name="distractions"
                  placeholder="List the distractions that could prevent you from following your Rules of the Road and achieving your goals..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-24"
                  value={assignmentData.distractions || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, distractions: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">One Strategic Risk I Could Take Today</label>
                <textarea
                  name="strategicRisk"
                  placeholder="What is the one risk you could take today that would move you most efficiently and effectively toward fulfilling your vision and goal?"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-24"
                  value={assignmentData.strategicRisk || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, strategicRisk: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">How This Risk Aligns with My Rules</label>
                <textarea
                  name="riskAlignment"
                  placeholder="Explain how taking this risk aligns with your personal Rules of the Road..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-24"
                  value={assignmentData.riskAlignment || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, riskAlignment: e.target.value})}
                />
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a4-3') {
          return (
            <div className="space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="text-blue-300 font-semibold mb-2">Community Reflection & Sharing</h4>
                <p className="text-white/80 text-sm">
                  After considering your values, reflect on a quote or guiding principle that resonates with you to share with the IDL Community.
                </p>
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Favorite Quote or Guiding Principle</label>
                <textarea
                  name="favoriteQuote"
                  placeholder="Share a quote or guiding principle that resonates with you and explains why it's meaningful..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                  value={assignmentData.favoriteQuote || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, favoriteQuote: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">How This Principle Guides My Decisions</label>
                <textarea
                  name="principleApplication"
                  placeholder="Explain how this principle helps guide your decisions and actions in daily life..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                  value={assignmentData.principleApplication || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, principleApplication: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Community Sharing Plan</label>
                <textarea
                  name="sharingPlan"
                  placeholder="How do you plan to engage with and support others in the IDL Community?"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                  value={assignmentData.sharingPlan || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, sharingPlan: e.target.value})}
                />
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a5-1') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Pushing Into Your New Comfort Zone</h3>
              <p className="text-white/60 mb-6">
                Find something that will push you out of the safety zone and into a new comfort zone. The Yerkes-Dodson Law shows that performance increases with optimal stress levels.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">My Current Safety Zone (What feels comfortable and familiar):</label>
                  <textarea
                    name="currentSafetyZone"
                    placeholder="Describe what feels safe and comfortable in your current life..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.currentSafetyZone || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, currentSafetyZone: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">New Comfort Zone Challenge (What will push me to grow):</label>
                  <textarea
                    name="newComfortZone"
                    placeholder="Describe something specific that will push you out of your safety zone..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.newComfortZone || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, newComfortZone: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Specific Actions I Will Take:</label>
                  <textarea
                    name="specificActions"
                    placeholder="List the specific steps you will take to push into this new comfort zone..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.specificActions || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, specificActions: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How I Will Know I've Succeeded:</label>
                  <textarea
                    name="successMetrics"
                    placeholder="What will indicate that you've successfully expanded your comfort zone..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.successMetrics || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, successMetrics: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a5-2') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Confronting Your Fears</h3>
              <p className="text-white/60 mb-6">
                One method for gaining the faith and confidence necessary to take on your fears is to purposely confront them. Name a fear and develop a plan to overcome it.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">The fear that is holding me back from pursuing a better life is:</label>
                  <textarea
                    name="fearHoldingBack"
                    placeholder="Be specific about the fear that is limiting your progress..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.fearHoldingBack || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, fearHoldingBack: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">To overcome this fear, I will take these actions:</label>
                  <textarea
                    name="actionsToOvercome"
                    placeholder="List specific, actionable steps you will take to confront and overcome this fear..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.actionsToOvercome || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, actionsToOvercome: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Timeline for Taking Action:</label>
                  <textarea
                    name="actionTimeline"
                    placeholder="When will you start? What's your timeline for confronting this fear..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.actionTimeline || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, actionTimeline: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Support I Will Need:</label>
                  <textarea
                    name="supportNeeded"
                    placeholder="What support, resources, or encouragement will help you face this fear..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.supportNeeded || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, supportNeeded: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a5-3') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Risk-Taking Reflection</h3>
              <p className="text-white/60 mb-6">
                After taking a risk or confronting a fear, record your answers and reflect on the following questions about your experience.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">The people who supported you in taking this risk were:</label>
                  <textarea
                    name="supportPeople"
                    placeholder="Who encouraged, helped, or believed in you during this risk-taking experience..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.supportPeople || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, supportPeople: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Taking this risk resulted in:</label>
                  <textarea
                    name="riskResults"
                    placeholder="What were the outcomes, lessons learned, or changes that resulted from taking this risk..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.riskResults || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, riskResults: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">I had the courage to face my fears in taking this risk because:</label>
                  <textarea
                    name="courageSource"
                    placeholder="What gave you the strength and courage to move forward despite your fears..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.courageSource || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, courageSource: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">I believed in my ability to overcome obstacles and solve problems in taking this risk because:</label>
                  <textarea
                    name="beliefSource"
                    placeholder="What experiences, skills, or inner resources gave you confidence in your problem-solving abilities..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    value={assignmentData.beliefSource || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, beliefSource: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a6-1') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Learning to Be Flexible</h3>
              <p className="text-white/60 mb-6">
                Think about your vision for your life and identify one change you need to make to achieve that vision. Reflect on what has stopped you and how to overcome fears and emotions.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">The change I would like to make is:</label>
                  <textarea
                    name="changeToMake"
                    placeholder="Identify one specific change you need to make to achieve your vision..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.changeToMake || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, changeToMake: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What has stopped you from making this change in the past?</label>
                  <textarea
                    name="pastObstacles"
                    placeholder="Reflect on barriers, fears, or circumstances that have prevented this change..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.pastObstacles || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, pastObstacles: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What fears and emotions can you anticipate when making this change?</label>
                  <textarea
                    name="fearsEmotions"
                    placeholder="Identify emotional reactions you might experience during this change..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.fearsEmotions || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, fearsEmotions: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What criticisms from within yourself and from others will accompany this change?</label>
                  <textarea
                    name="anticipatedCriticisms"
                    placeholder="Consider internal self-doubt and external criticism you might face..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.anticipatedCriticisms || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, anticipatedCriticisms: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How will making this change make your life better?</label>
                  <textarea
                    name="lifeBenefits"
                    placeholder="Describe the positive impact this change will have on your life..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.lifeBenefits || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, lifeBenefits: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a6-2') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Letting Go Reflection</h3>
              <p className="text-white/60 mb-6">
                Explore what you need to give up to make positive changes, how to handle loss, and strategies for managing stress and emotions.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">What will you give up to make the change you want?</label>
                  <textarea
                    name="thingsToGiveUp"
                    placeholder="Identify habits, relationships, or situations you need to let go of..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.thingsToGiveUp || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, thingsToGiveUp: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Will these things be hard to give up? If so, why?</label>
                  <textarea
                    name="difficultyLettingGo"
                    placeholder="Reflect on the emotional attachment and difficulty of letting go..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.difficultyLettingGo || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, difficultyLettingGo: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How would you feel if you let go of them?</label>
                  <textarea
                    name="feelingsAfterLettingGo"
                    placeholder="Imagine and describe how you would feel after letting go..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.feelingsAfterLettingGo || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, feelingsAfterLettingGo: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What would help you let go of them?</label>
                  <textarea
                    name="helpLettingGo"
                    placeholder="Identify support, strategies, or mindset shifts that would help..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.helpLettingGo || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, helpLettingGo: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Has anger ever negatively affected how you adapted to what was a positive change?</label>
                  <textarea
                    name="angerImpactOnChange"
                    placeholder="Reflect on times when anger hindered your adaptation to positive changes..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    value={assignmentData.angerImpactOnChange || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, angerImpactOnChange: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What are ways to unload stress and relax?</label>
                  <textarea
                    name="stressReliefMethods"
                    placeholder="List your personal strategies for managing stress and finding relaxation..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    value={assignmentData.stressReliefMethods || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, stressReliefMethods: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a6-3') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Community Reflection on Change</h3>
              <p className="text-white/60 mb-6">
                Reflect on Gandhi's quote "Be the change you want to see in the world" and consider your individual impact.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">What do you think is the possible meaning of Gandhi's statement?</label>
                  <textarea
                    name="gandhiQuoteMeaning"
                    placeholder="Reflect on what 'Be the change you want to see in the world' means to you..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.gandhiQuoteMeaning || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, gandhiQuoteMeaning: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Do you think you can make an impact at your individual level?</label>
                  <textarea
                    name="individualImpact"
                    placeholder="Reflect on your ability to create meaningful change as an individual..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.individualImpact || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, individualImpact: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">If there is only one thing you could change about yourself, what would that be?</label>
                  <textarea
                    name="oneThingToChange"
                    placeholder="Identify the most important personal change you would make..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.oneThingToChange || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, oneThingToChange: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How can you focus your energy on your 24 hours (the equalizer)?</label>
                  <textarea
                    name="focusEnergy24Hours"
                    placeholder="Reflect on how to better utilize your time and avoid comparison traps..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    value={assignmentData.focusEnergy24Hours || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, focusEnergy24Hours: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a7-1') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Name Your Team</h3>
              <p className="text-white/60 mb-6">
                "We need to remember that we are created creative and can invent new sceneries as frequently as they are required." - Maya Angelou
              </p>
              <p className="text-white/60 mb-6">
                Make a list of the people on your team who care about you and believe in your goals. Consider people in different areas of your life.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Family & Personal Support</label>
                  <textarea
                    value={assignmentData.family_support || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, family_support: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="List family members and close friends who support your goals..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Professional & Career Support</label>
                  <textarea
                    value={assignmentData.professional_support || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, professional_support: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="List mentors, colleagues, coaches, or advisors who support your career goals..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Community & Spiritual Support</label>
                  <textarea
                    value={assignmentData.community_support || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, community_support: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="List community members, spiritual advisors, or group members who support your growth..."
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a7-2') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">10 Trust-Building Behaviors</h3>
              <p className="text-white/60 mb-6">
                Successful relationships are based upon trust and a shared sense that you can depend on each other. Practice these 10 traits and behaviors with your team.
              </p>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6">
                <h4 className="text-blue-400 font-semibold mb-3">The 10 Trust-Building Behaviors:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-white/80">
                  <div>• Do what you say you will do</div>
                  <div>• Listen without judgment</div>
                  <div>• Be there</div>
                  <div>• Pay what you owe when it is due</div>
                  <div>• Act honorably even in face of temptation</div>
                  <div>• Tell the truth about yourself and others</div>
                  <div>• Be a source of strength</div>
                  <div>• Acknowledge your mistakes</div>
                  <div>• Share your blessings without looking for praise</div>
                  <div>• Put the welfare of others before your own</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Which behaviors do you practice well?</label>
                  <textarea
                    value={assignmentData.strong_behaviors || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, strong_behaviors: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="Identify the trust-building behaviors you already practice consistently..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Which behaviors need improvement?</label>
                  <textarea
                    value={assignmentData.improvement_behaviors || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, improvement_behaviors: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="Identify behaviors you need to work on to build stronger trust with your team..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Action plan for improvement</label>
                  <textarea
                    value={assignmentData.improvement_plan || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, improvement_plan: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="Create a specific plan for practicing and improving these trust-building behaviors..."
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a7-3') {
          return (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-white mb-4">Supportive Relationship Assessment</h3>
              <p className="text-white/60 mb-6">
                Evaluate your current relationships and identify areas for strengthening your support network. Remember: forming and maintaining supportive, positive relationships is essential to your success.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Relationships that strengthen you</label>
                  <textarea
                    value={assignmentData.strengthening_relationships || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, strengthening_relationships: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="List relationships that give you strength, support your goals, and believe in your vision..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Relationships that need strengthening</label>
                  <textarea
                    value={assignmentData.needs_strengthening || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, needs_strengthening: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="Identify relationships that could be more supportive with better communication and trust..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Building new supportive relationships</label>
                  <textarea
                    value={assignmentData.new_relationships || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, new_relationships: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24"
                    placeholder="What types of new relationships do you need? Where might you find people who share your vision for a better life?"
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a8-1') {
          return (
            <div className="space-y-6">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-purple-400 mb-2">Good vs Bad Decisions Analysis</h4>
                <p className="text-white/80 text-sm">
                  Analyze the characteristics of good and bad decisions to understand how your choices shape your life.
                </p>
              </div>
              
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h5 className="font-semibold text-green-400 mb-3">Characteristics of Good Decisions</h5>
                <ul className="text-white/80 text-sm space-y-1">
                  <li>• Good decisions open opportunities</li>
                  <li>• Good decisions make you feel good about yourself</li>
                  <li>• Good decisions allow you to express your talents, skills, and knowledge</li>
                  <li>• Good decisions move you closer to your goals</li>
                  <li>• Good decisions cause you to always look to the future</li>
                  <li>• Good decisions increase your potential</li>
                </ul>
              </div>
              
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                <h5 className="font-semibold text-red-400 mb-3">Characteristics of Bad Decisions</h5>
                <ul className="text-white/80 text-sm space-y-1">
                  <li>• Bad decisions put you on a dead-end street</li>
                  <li>• Bad decisions result in second thoughts</li>
                  <li>• Bad decisions inspire feelings of regret</li>
                  <li>• Bad decisions are a lure for critics</li>
                  <li>• Bad decisions bring cynicism</li>
                  <li>• Bad decisions are a lure for misfortune</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                
                <div>
                  <label className="block text-white font-medium mb-2">Recent Good Decision Analysis</label>
                  <textarea
                    value={assignmentData.goodDecision || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goodDecision: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={4}
                    placeholder="Describe a recent good decision you made and which characteristics it demonstrated..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Learning from Bad Decisions</label>
                  <textarea
                    value={assignmentData.badDecision || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, badDecision: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={4}
                    placeholder="Describe a past bad decision and what you learned from it..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Future Decision Strategy</label>
                  <textarea
                    value={assignmentData.strategy || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, strategy: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={3}
                    placeholder="How will you use these characteristics to make better decisions in the future?"
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a8-2') {
          return (
            <div className="space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">Evaluating Past Decisions</h4>
                <p className="text-white/80 text-sm">
                  Think back and list three of the biggest decisions you have made over the last five years. Analyze what made each decision significant.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Decision #1</label>
                  <textarea
                    value={assignmentData.decision1 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, decision1: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="Describe the first big decision..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What made Decision #1 significant?</label>
                  <textarea
                    value={assignmentData.factors1 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, factors1: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="The expense? Time consumed? Lifestyle changes? Risks involved?"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Decision #2</label>
                  <textarea
                    value={assignmentData.decision2 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, decision2: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="Describe the second big decision..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What made Decision #2 significant?</label>
                  <textarea
                    value={assignmentData.factors2 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, factors2: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="The expense? Time consumed? Lifestyle changes? Risks involved?"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Decision #3</label>
                  <textarea
                    value={assignmentData.decision3 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, decision3: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="Describe the third big decision..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What made Decision #3 significant?</label>
                  <textarea
                    value={assignmentData.factors3 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, factors3: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={2}
                    placeholder="The expense? Time consumed? Lifestyle changes? Risks involved?"
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a8-3') {
          return (
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">Future Decision Planning</h4>
                <p className="text-white/80 text-sm">
                  Apply the good decision characteristics to plan upcoming important decisions in your life.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Upcoming Important Decision</label>
                  <textarea
                    value={assignmentData.upcomingDecision || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, upcomingDecision: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={3}
                    placeholder="Describe an important decision you need to make soon..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How will this decision open opportunities?</label>
                  <textarea
                    value={assignmentData.opportunities || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, opportunities: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={3}
                    placeholder="What opportunities could this decision create for you?"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How will this decision move you closer to your goals?</label>
                  <textarea
                    value={assignmentData.goals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goals: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={3}
                    placeholder="How does this decision align with and advance your goals?"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How will this decision allow you to express your talents?</label>
                  <textarea
                    value={assignmentData.talents || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, talents: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={3}
                    placeholder="How will this decision let you use your skills, talents, and knowledge?"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Decision Action Plan</label>
                  <textarea
                    value={assignmentData.actionPlan || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, actionPlan: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={4}
                    placeholder="What steps will you take to ensure this is a good decision that increases your potential?"
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a9-1') {
          return (
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">Staying Focused on the Commitment</h4>
                <p className="text-white/80 text-sm">
                  Write down commitments you have made, analyze positive results, and make new small commitments to build your power to keep commitments.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <h5 className="text-white font-semibold">Step One: Current Commitments</h5>
                  <div>
                    <label className="block text-white font-medium mb-2">I have committed to:</label>
                    <textarea
                      value={assignmentData.currentCommitments || ''}
                      onChange={(e) => setAssignmentData({...assignmentData, currentCommitments: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                      rows={4}
                      placeholder="List commitments you have made to family, friends, relationships, social causes, career path..."
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h5 className="text-white font-semibold">Step Two: Positive Results</h5>
                  <div>
                    <label className="block text-white font-medium mb-2">For each commitment kept, what positive results have occurred?</label>
                    <textarea
                      value={assignmentData.positiveResults || ''}
                      onChange={(e) => setAssignmentData({...assignmentData, positiveResults: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                      rows={4}
                      placeholder="Describe the positive outcomes from keeping your commitments..."
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h5 className="text-white font-semibold">Step Three: New Small Commitments</h5>
                  <div>
                    <label className="block text-white font-medium mb-2">In the next week, I commit to three actions that will move me closer to my vision:</label>
                    <textarea
                      value={assignmentData.newCommitments || ''}
                      onChange={(e) => setAssignmentData({...assignmentData, newCommitments: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                      rows={4}
                      placeholder="1. [Action 1]&#10;2. [Action 2]&#10;3. [Action 3]"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a9-2') {
          return (
            <div className="space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">Committing to Excellence</h4>
                <p className="text-white/80 text-sm">
                  Success is found through the pursuit of excellence. Answer questions to help you make a commitment to excellence.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">How can you commit to helping others pursue a better life? Be as specific as possible—if you'd like, name a particular person you could help.</label>
                  <textarea
                    value={assignmentData.helpingOthers || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, helpingOthers: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={5}
                    placeholder="Describe specific ways you can help others pursue a better life. Name specific people if possible..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">What does committing to excellence mean to you personally?</label>
                  <textarea
                    value={assignmentData.excellenceCommitment || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, excellenceCommitment: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={4}
                    placeholder="Define what excellence means to you and how you will pursue it..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How will you maintain this commitment to excellence in your daily life?</label>
                  <textarea
                    value={assignmentData.dailyExcellence || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, dailyExcellence: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500"
                    rows={3}
                    placeholder="Describe daily practices and habits that will help you maintain excellence..."
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a9-3') {
          return (
            <div className="space-y-6">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-purple-400 mb-2">The Five Essential Commitments</h4>
                <p className="text-white/80 text-sm">
                  Make these five commitments that will help you begin your journey to sustained success.
                </p>
              </div>
              
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <h5 className="text-white font-semibold mb-3">The Five Commitments:</h5>
                <ul className="space-y-2 text-white/80 text-sm">
                  <li>✅ Commit to celebrating your successes</li>
                  <li>✅ Commit to continuous spiritual, intellectual, and emotional learning</li>
                  <li>✅ Commit to helping others pursue a better life</li>
                  <li>✅ Commit to growth as a lifelong process</li>
                  <li>✅ Commit to implementing a Success Process in your life</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">1. How will you commit to celebrating your successes?</label>
                  <textarea
                    value={assignmentData.celebratingSuccesses || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, celebratingSuccesses: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={3}
                    placeholder="Describe how you will acknowledge and celebrate your achievements..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">2. How will you commit to continuous learning (spiritual, intellectual, emotional)?</label>
                  <textarea
                    value={assignmentData.continuousLearning || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, continuousLearning: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={3}
                    placeholder="Describe your plan for ongoing spiritual, intellectual, and emotional growth..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">3. How will you commit to helping others pursue a better life?</label>
                  <textarea
                    value={assignmentData.helpingOthersCommitment || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, helpingOthersCommitment: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={3}
                    placeholder="Describe specific ways you will help others in their journey..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">4. How will you commit to growth as a lifelong process?</label>
                  <textarea
                    value={assignmentData.lifelongGrowth || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, lifelongGrowth: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={3}
                    placeholder="Describe your commitment to never stop growing and improving..."
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">5. How will you commit to implementing the Success Process in your life?</label>
                  <textarea
                    value={assignmentData.successProcessCommitment || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, successProcessCommitment: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={3}
                    placeholder="Describe how you will continue using the 9-Step Success Process..."
                  />
                </div>
            </div>
        }
      case 'a9-1':
        return (
          <div className="space-y-6">
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-400 mb-2">Vision Board Creation</h4>
              <p className="text-white/80 text-sm">
                Create a comprehensive vision that encompasses all areas of your life and what you want to achieve.
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">Career & Professional Goals (Next 1-5 Years)</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-24 resize-none"
                  placeholder="List your specific career achievements and professional milestones..."
                  value={assignmentData.careerGoals || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, careerGoals: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Personal & Life Goals</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-24 resize-none"
                  placeholder="Education, career, relationships, personal growth..."
                  value={assignmentData.lifeGoals || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, lifeGoals: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Values That Will Guide This Vision</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500"
                  placeholder="List 3-5 core values that will guide your decisions..."
                  value={assignmentData.guidingValues || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, guidingValues: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Visual Elements for Your Board</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-20 resize-none"
                  placeholder="Describe images, symbols, or words you would include on your vision board..."
                  value={assignmentData.visualElements || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, visualElements: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Daily Actions to Achieve This Vision</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-20 resize-none"
                  placeholder="What specific actions will you take daily to move toward this vision?"
                  value={assignmentData.dailyActions || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, dailyActions: e.target.value})}
                />
              </div>
            </div>
          </div>
        );

      case 'planning':
        if (assignment.id === 'a3-1') {
          // Step 3 Assignment 1: Goal Setting Framework
          return (
            <div className="space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">Goal Setting Framework</h4>
                <p className="text-white/80 text-sm">
                  Set realistic, meaningful, well-defined goals that excite and motivate you. Goals must follow natural progression and require positive action.
                </p>
              </div>
              
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h5 className="font-semibold text-green-400 mb-2">Goal Setting Criteria ✅</h5>
                <div className="text-white/80 text-sm space-y-1">
                  <p>✅ Realistic and attainable</p>
                  <p>✅ Meaningful, both short- and long-term</p>
                  <p>✅ Well-defined with specific accomplishments and clear timing</p>
                  <p>✅ Excite and motivate YOU</p>
                  <p>✅ Follow natural progression (logical step-by-step)</p>
                  <p>✅ May need fine-tuning - evaluate along your journey</p>
                  <p>✅ Require and challenge you to take positive action</p>
                  <p>✅ Do not isolate you - strive for balance</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Goal 1: Most Important Goal</label>
                  <textarea
                    value={assignmentData.goal1 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goal1: e.target.value})}
                    placeholder="What is your most important goal right now? Make it specific and meaningful..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Goal 2: Career/Professional Goal</label>
                  <textarea
                    value={assignmentData.goal2 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goal2: e.target.value})}
                    placeholder="What career or professional goal excites you most?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Goal 3: Personal Growth Goal</label>
                  <textarea
                    value={assignmentData.goal3 || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goal3: e.target.value})}
                    placeholder="What personal growth or relationship goal is important to you?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Natural Progression Plan</label>
                  <textarea
                    value={assignmentData.progression || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, progression: e.target.value})}
                    placeholder="How do these goals build on each other? What's the logical sequence?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Positive Actions Required</label>
                  <textarea
                    value={assignmentData.positiveActions || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, positiveActions: e.target.value})}
                    placeholder="What specific positive actions will you take to achieve these goals?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a3-2') {
          return (
            <div className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-400 mb-2">7-Day Time Audit</h4>
                <p className="text-white/80 text-sm">
                  Track how you spend your 24 hours over 7 days. Audit at least 3 days (2 working days and 1 weekend day) to understand your time patterns.
                </p>
              </div>
              
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mb-4">
                <p className="text-yellow-300 text-sm">📊 Track your actual time usage for at least 3 days before completing this exercise!</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Day 1 Time Breakdown (Working Day)</label>
                  <textarea
                    value={assignmentData.day1Audit || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, day1Audit: e.target.value})}
                    placeholder="Hour by hour: 6am-Sleep, 7am-Exercise, 8am-Breakfast, 9am-Work, etc..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={6}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Day 2 Time Breakdown (Working Day)</label>
                  <textarea
                    value={assignmentData.day2Audit || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, day2Audit: e.target.value})}
                    placeholder="Track another working day to see patterns..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={6}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Day 3 Time Breakdown (Weekend Day)</label>
                  <textarea
                    value={assignmentData.day3Audit || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, day3Audit: e.target.value})}
                    placeholder="How do you spend your weekend time differently?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={6}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Time Patterns Analysis</label>
                  <textarea
                    value={assignmentData.timePatterns || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, timePatterns: e.target.value})}
                    placeholder="What patterns do you notice? Where is time being wasted? What activities align with your goals?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a3-3') {
          // Step 3 Assignment 3: Weekly Schedule Planning
          return (
            <div className="space-y-6">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-purple-400 mb-2">Weekly Schedule Planning</h4>
                <p className="text-white/80 text-sm">
                  Create a specific weekly schedule that reflects your action plan and relates directly to your vision. Plan your days to meet your goals.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Ideal Weekly Schedule</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                      <div key={day} className="bg-white/5 rounded-lg p-3">
                        <label className="block text-white font-medium mb-2 text-sm">{day}</label>
                        <textarea
                          value={assignmentData[day.toLowerCase()] || ''}
                          onChange={(e) => setAssignmentData({...assignmentData, [day.toLowerCase()]: e.target.value})}
                          placeholder="Key activities and time blocks..."
                          className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                          rows={4}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Goal-Aligned Activities</label>
                  <textarea
                    value={assignmentData.goalActivities || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goalActivities: e.target.value})}
                    placeholder="Which activities in your schedule directly support your goals? How much time do you allocate to them?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Time Optimization Strategy</label>
                  <textarea
                    value={assignmentData.timeOptimization || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, timeOptimization: e.target.value})}
                    placeholder="How will you optimize your time to better align with your vision and goals?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        if (assignment.id === 'a2-2') {
          // Step 2 Assignment 2: Vision Goal Setting
          return (
            <div className="space-y-6">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-purple-400 mb-2">Vision Goal Setting</h4>
                <p className="text-white/80 text-sm">
                  Set specific goals that will serve as stepping stones toward fulfillment of your vision.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Short-term Goals (1-2 years)</label>
                  <textarea
                    value={assignmentData.shortTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, shortTermGoals: e.target.value})}
                    placeholder="What specific goals will you achieve in the next 1-2 years to move toward your vision?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Medium-term Goals (3-5 years)</label>
                  <textarea
                    value={assignmentData.mediumTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, mediumTermGoals: e.target.value})}
                    placeholder="What major milestones will you reach in 3-5 years?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Long-term Goals (10+ years)</label>
                  <textarea
                    value={assignmentData.longTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, longTermGoals: e.target.value})}
                    placeholder="What are your ultimate life achievements and legacy goals?"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        return (
          <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Planning Assignment</h4>
              <p className="text-white/80 text-sm">
                Create a structured plan to achieve your goals and vision.
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">Current Situation Analysis</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                  placeholder="Assess where you are now in relation to your goals..."
                  value={assignmentData.currentSituation || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, currentSituation: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Specific Action Plan</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-32 resize-none"
                  placeholder="Detail the specific steps you will take to move forward..."
                  value={assignmentData.actionPlan || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, actionPlan: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Timeline and Milestones</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                  placeholder="Set realistic timelines and key milestones for your plan..."
                  value={assignmentData.timeline || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, timeline: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Resources and Support Needed</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                  placeholder="What resources, skills, or support will you need to succeed?"
                  value={assignmentData.resources || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, resources: e.target.value})}
                />
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="bg-gray-500/10 border border-gray-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-gray-400 mb-2">Assignment Content</h4>
              <p className="text-white/80 text-sm">
                Complete this assignment to continue your personal development journey.
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">Your Response</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gray-500 h-32 resize-none"
                  placeholder="Share your thoughts and reflections..."
                  value={assignmentData.response || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, response: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Key Insights</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gray-500 h-24 resize-none"
                  placeholder="What key insights did you gain from this exercise?"
                  value={assignmentData.insights || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, insights: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Action Steps</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-gray-500 h-20 resize-none"
                  placeholder="What actions will you take based on this assignment?"
                  value={assignmentData.actionSteps || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, actionSteps: e.target.value})}
                />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-gray-900 rounded-xl border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  {getAssignmentIcon(assignment.type)}
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white">{assignment.title}</h2>
                  <p className="text-white/60 text-sm">{assignment.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {isCompleted && (
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span>Completed</span>
                  </div>
                )}
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-white/60" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              {renderAssignmentContent()}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-white/10 bg-gray-900/50">
              <div className="text-sm text-white/60">
                {hasContent() ? 'Ready to save your progress' : 'Start working on this assignment'}
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-white/60 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={!hasContent() || isSaving}
                  className="flex items-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  {isSaving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Progress</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AssignmentModal;