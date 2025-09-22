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

  // Check if assignment has enough content to be considered complete
  const hasContent = () => {
    const values = Object.values(assignmentData);
    return values.some(value => value && String(value).trim().length > 0);
  };

  const getAssignmentIcon = (type: string) => {
    switch (type) {
      case 'worksheet': return <FileText className="w-5 h-5" />;
      case 'assessment': return <Target className="w-5 h-5" />;
      case 'journal': return <PenTool className="w-5 h-5" />;
      case 'creative': return <Lightbulb className="w-5 h-5" />;
      case 'planning': return <Calendar className="w-5 h-5" />;
      case 'simulation': return <Users className="w-5 h-5" />;
      case 'challenge': return <Award className="w-5 h-5" />;
      case 'strategy': return <Brain className="w-5 h-5" />;
      case 'framework': return <Target className="w-5 h-5" />;
      case 'contract': return <Handshake className="w-5 h-5" />;
      case 'vision': return <Eye className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const renderAssignmentContent = () => {
    switch (assignment.type) {
      case 'worksheet':
        return (
          <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Instructions</h4>
              <p className="text-white/80 text-sm">
                Complete the Love List exercise and reflection. This will help you understand what truly matters to you and discover your authentic self.
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">1. Love List (Set timer for 1 minute)</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                  placeholder="Write down ALL the things you love in this world (people, activities, experiences, values, etc.)..."
                  value={assignmentData.loveList || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, loveList: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">2. Top 3 Things You Love Most</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                  placeholder="Select the top 3 words/things that mean the most to you from your list..."
                  value={assignmentData.topThree || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, topThree: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">3. Group Into Categories</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                  placeholder="Group your top 3 into categories (relationships, activities, values, etc.) and explain why..."
                  value={assignmentData.categories || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, categories: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">4. Prioritize Categories</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                  placeholder="Rank your categories in order of importance and explain your reasoning..."
                  value={assignmentData.priorities || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, priorities: e.target.value})}
                />
              </div>
            </div>
          </div>
        );

      case 'assessment':
        return (
          <div className="space-y-6">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-purple-400 mb-2">Loving Your Strengths Assessment</h4>
              <p className="text-white/80 text-sm">
                The value you give yourself is directly related to the value the world provides you. Rate your belief in these strengths from 1-10.
              </p>
            </div>
            
            {[
              'My Talents', 'My Creativity', 'My Problem-Solving', 'My Communication', 'My Empathy',
              'My Resilience', 'My Vision', 'My Leadership', 'My Authenticity', 'My Potential'
            ].map((value, index) => (
              <div key={value} className="p-3 bg-white/5 rounded-lg">
                <div className="flex flex-col space-y-3">
                  <span className="text-white font-medium">{value}</span>
                  <div className="flex flex-wrap gap-2">
                    {[1,2,3,4,5,6,7,8,9,10].map(num => (
                      <button
                        key={num}
                        onClick={() => setAssignmentData({
                          ...assignmentData,
                          [`value_${value.toLowerCase()}`]: num
                        })}
                        className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                          assignmentData[`strength_${value.toLowerCase().replace(/\s+/g, '_')}`] === num
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/60 hover:bg-white/20'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            
            <div>
              <label className="block text-white font-medium mb-2">Strengths & Talents Reflection</label>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500 h-24 resize-none"
                placeholder="Based on your ratings, identify your top strengths and talents. How can you believe in these more? What proof does life provide when you value yourself?"
                value={assignmentData.reflection || ''}
                onChange={(e) => setAssignmentData({...assignmentData, reflection: e.target.value})}
              />
            </div>
          </div>
        );

      case 'journal':
        return (
          <div className="space-y-6">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-green-400 mb-2">Self-Actualization Journey Reflection</h4>
              <p className="text-white/80 text-sm">
                Reflect on your journey to self-actualization, meaningful relationships, and making a positive impact. Remember that self-actualization is a journey, not a destination.
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white font-medium mb-2">My journey to self-actualization means...</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-32 resize-none"
                  placeholder="Understanding who you are and acting according to your values, ethics, and beliefs. What does this journey look like for you?"
                  value={assignmentData.selfActualization || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, selfActualization: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">My meaningful, positive, and authentic relationships (5-10 people)...</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-24 resize-none"
                  placeholder="Who are the 5-10 people who matter most? What makes these relationships meaningful and authentic?"
                  value={assignmentData.relationships || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, relationships: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">How I make a positive impact in people's lives...</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-24 resize-none"
                  placeholder="How do you help others achieve their potential? What positive impact do you have on those around you?"
                  value={assignmentData.positiveImpact || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, positiveImpact: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Living with appreciation and gratitude...</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-green-500 h-24 resize-none"
                  placeholder="How do you live with appreciation and gratitude for life itself? What are you grateful for? How do you remind yourself that life is a gift?"
                  value={assignmentData.gratitude || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, gratitude: e.target.value})}
                />
              </div>
            </div>
          </div>
        );

      case 'creative':
        if (assignment.id === 'a2-1') {
          // Step 2 Assignment 1: Creating Your Vision - Future Life Planning
          return (
            <div className="space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">Creating Your Vision</h4>
                <p className="text-white/80 text-sm">
                  "A goal without a plan is just a wish." - Antoine De Saint-Exupéry. Take time to envision your future and create a mental picture that will guide your actions.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">1. How do you envision your future?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="Describe your overall vision for your future life..."
                    value={assignmentData.futureVision || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, futureVision: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">2. What will your life look like in 3 years?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Personal and professional vision for 3 years from now..."
                    value={assignmentData.threeYears || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, threeYears: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">3. What will your life look like in 5 years?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Your 5-year vision for personal and professional life..."
                    value={assignmentData.fiveYears || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, fiveYears: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">4. What will your life look like in 10 years?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Your 10-year vision and long-term aspirations..."
                    value={assignmentData.tenYears || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, tenYears: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">5. What will your life look like in 20 years?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Your long-term legacy and life vision..."
                    value={assignmentData.twentyYears || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, twentyYears: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">6. What do you want to accomplish in your life?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List your major life accomplishments and achievements you want to reach..."
                    value={assignmentData.accomplishments || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, accomplishments: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">7. Who can you become in the future?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Describe the person you want to become and your future identity..."
                    value={assignmentData.futureIdentity || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, futureIdentity: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">8. Why do you want to achieve your vision?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="What motivates you and drives your desire to achieve this vision?"
                    value={assignmentData.motivation || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, motivation: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">9. What goals do you have to set to achieve your vision?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List specific goals that will serve as stepping stones to your vision..."
                    value={assignmentData.goals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">10. What would you want as your legacy?</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="How do you want to be remembered? What impact do you want to leave?"
                    value={assignmentData.legacy || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, legacy: e.target.value})}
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
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-400 mb-2">Vision Board Creation</h4>
                <p className="text-white/80 text-sm">
                  Draw out your vision or use a vision board app to visualize your notes. Create a visual representation of your future that inspires and motivates you.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Vision Board Elements</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-24 resize-none"
                    placeholder="Describe the images, words, and symbols you would include on your vision board..."
                    value={assignmentData.visionElements || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, visionElements: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Personal Life Vision</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-20 resize-none"
                    placeholder="Visual elements representing your personal life goals and relationships..."
                    value={assignmentData.personalVision || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, personalVision: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Professional Life Vision</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-20 resize-none"
                    placeholder="Visual elements representing your career and professional aspirations..."
                    value={assignmentData.professionalVision || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, professionalVision: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Values That Guide Your Vision</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500"
                    placeholder="List the core values that will guide your vision..."
                    value={assignmentData.guidingValues || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, guidingValues: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Daily Actions to Achieve Your Vision</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-500 h-20 resize-none"
                    placeholder="What specific daily actions will move you toward your vision?"
                    value={assignmentData.dailyActions || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, dailyActions: e.target.value})}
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
                  Set goals that will propel you forward. Remember: Goals must be realistic, meaningful, well-defined, exciting, and follow natural progression.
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
                  <label className="block text-white font-medium mb-2">Short-term Goals (3-6 months)</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List 3-5 specific, realistic goals for the next 3-6 months that excite and motivate you..."
                    value={assignmentData.shortTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, shortTermGoals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Long-term Goals (1-3 years)</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List your major long-term objectives that align with your vision..."
                    value={assignmentData.longTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, longTermGoals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Goal Progression Plan</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="How do your short-term goals lead naturally to your long-term goals? Describe the logical progression..."
                    value={assignmentData.goalProgression || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, goalProgression: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Action Steps for Each Goal</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-32 resize-none"
                    placeholder="For each goal above, list specific action steps you need to take..."
                    value={assignmentData.actionSteps || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, actionSteps: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Timeline and Milestones</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="Create a timeline with key milestones for achieving your goals..."
                    value={assignmentData.timeline || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, timeline: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How These Goals Excite and Motivate You</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Explain why these goals excite you and how they will motivate you to take action..."
                    value={assignmentData.motivation || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, motivation: e.target.value})}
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
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">Weekly Schedule Planning</h4>
                <p className="text-white/80 text-sm">
                  Making specific weekly plans is part of knowing where you are going. Create a schedule that reflects your action plan and relates directly to your vision.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Weekly Goals</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="What specific goals do you want to achieve this week?"
                    value={assignmentData.weeklyGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, weeklyGoals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Ideal Weekly Schedule</label>
                  <div className="overflow-x-auto">
                    <div className="min-w-full">
                      <div className="grid grid-cols-7 gap-2 mb-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                          <div key={day} className="text-center text-white/60 font-medium text-sm">{day}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                          <textarea
                            key={day}
                            className="bg-white/5 border border-white/10 rounded p-2 text-white text-xs placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-32 resize-none min-w-0"
                            placeholder="Morning: Work/Study
Afternoon: Projects
Evening: Personal time..."
                            value={assignmentData[`schedule_${day.toLowerCase()}`] || ''}
                            onChange={(e) => setAssignmentData({...assignmentData, [`schedule_${day.toLowerCase()}`]: e.target.value})}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">How This Schedule Supports Your Vision</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="Explain how this weekly schedule directly supports achieving your vision and goals..."
                    value={assignmentData.visionAlignment || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, visionAlignment: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Balance Assessment</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none"
                    placeholder="How does this schedule maintain balance in your life? What adjustments might you need to make?"
                    value={assignmentData.balanceAssessment || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, balanceAssessment: e.target.value})}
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
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-400 mb-2">Vision Goal Setting</h4>
                <p className="text-white/80 text-sm">
                  Once you have developed a vision for your life, set goals that will serve as stepping stones toward fulfillment of your vision.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Short-term Goals (1-2 years)</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List 3-5 specific goals you want to achieve in the next 1-2 years..."
                    value={assignmentData.shortTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, shortTermGoals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Medium-term Goals (3-5 years)</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List 3-5 goals for your 3-5 year vision..."
                    value={assignmentData.mediumTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, mediumTermGoals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Long-term Goals (10+ years)</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="List your major long-term life objectives..."
                    value={assignmentData.longTermGoals || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, longTermGoals: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Action Steps for Each Goal</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-32 resize-none"
                    placeholder="For each goal above, list specific action steps you need to take..."
                    value={assignmentData.actionSteps || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, actionSteps: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Timeline and Milestones</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                    placeholder="Create a timeline with key milestones for achieving your goals..."
                    value={assignmentData.timeline || ''}
                    onChange={(e) => setAssignmentData({...assignmentData, timeline: e.target.value})}
                  />
                </div>
              </div>
            </div>
          );
        }
        
        return (
          <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Strategic Planning</h4>
              <p className="text-white/80 text-sm">
                Create a detailed roadmap for achieving your vision and goals.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-medium mb-2">Short-term Goals (Next 3-6 months)</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                  placeholder="List 3-5 specific goals..."
                  value={assignmentData.shortTermGoals || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, shortTermGoals: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-white font-medium mb-2">Long-term Goals (Next 1-3 years)</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                  placeholder="List 3-5 major objectives..."
                  value={assignmentData.longTermGoals || ''}
                  onChange={(e) => setAssignmentData({...assignmentData, longTermGoals: e.target.value})}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-white font-medium mb-2">Ideal Weekly Schedule</label>
              <div className="overflow-x-auto">
                <div className="min-w-full">
                  <div className="grid grid-cols-7 gap-2 mb-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <div key={day} className="text-center text-white/60 font-medium text-sm">{day}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <textarea
                        key={day}
                        className="bg-white/5 border border-white/10 rounded p-2 text-white text-xs placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-20 resize-none min-w-0"
                        placeholder="Work, study, personal time..."
                        value={assignmentData[`schedule_${day.toLowerCase()}`] || ''}
                        onChange={(e) => setAssignmentData({...assignmentData, [`schedule_${day.toLowerCase()}`]: e.target.value})}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-white font-medium mb-2">Potential Obstacles & Solutions</label>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-24 resize-none"
                placeholder="What challenges might you face in achieving your goals and how will you overcome them?"
                value={assignmentData.obstacles || ''}
                onChange={(e) => setAssignmentData({...assignmentData, obstacles: e.target.value})}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Complete Your Assignment</h4>
              <p className="text-white/60 text-sm mb-4">{assignment.description}</p>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 h-32 resize-none"
                placeholder="Enter your response here..."
                value={assignmentData.response || ''}
                onChange={(e) => setAssignmentData({...assignmentData, response: e.target.value})}
              />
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
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-[#000033] border border-white/20 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-b border-white/10 p-4 sm:p-6 flex-shrink-0">
              <div className="flex items-start justify-between">
                <div className="flex items-start flex-1 mr-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0 ${
                    isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-purple-500/20 text-purple-400'
                  }`}>
                    {isCompleted ? <CheckCircle size={20} /> : getAssignmentIcon(assignment.type)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-semibold text-white break-words">{assignment.title}</h2>
                    <p className="text-white/60 text-sm mt-1 break-words">{assignment.description}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/60 hover:text-white transition-colors p-2 flex-shrink-0"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              {renderAssignmentContent()}
            </div>

            {/* Footer - Fixed at bottom */}
            <div className="bg-white/5 border-t border-white/10 p-4 sm:p-6 flex-shrink-0">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                    isCompleted 
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-purple-500/20 text-purple-300'
                  }`}>
                    {assignment.type}
                  </span>
                  {isCompleted && (
                    <span className="text-green-400 text-sm flex items-center">
                      <CheckCircle size={16} className="mr-1" />
                      Completed
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 text-white/60 hover:text-white transition-colors text-center order-last sm:order-first"
                  >
                    Cancel
                  </button>
                  {isCompleted && (
                    <button className="bg-green-500/20 hover:bg-green-500/30 text-green-400 px-4 py-2 rounded-lg transition-colors flex items-center justify-center">
                      <Download size={16} className="mr-2" />
                      Export
                    </button>
                  )}
                  <button
                    onClick={handleSave}
                    disabled={isSaving || !hasContent()}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSaving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={16} className="mr-2" />
                        {isCompleted ? 'Update' : 'Complete Assignment'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AssignmentModal;