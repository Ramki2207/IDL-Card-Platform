import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Users, ArrowRight } from 'lucide-react';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-[#000033] relative overflow-hidden pb-40 sm:pb-0">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="pt-16 pb-12 px-4"
        >
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-94 h-64 mx-auto mb-12 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50" />
              <img 
                src="/card2.png" 
                alt="Stedman Graham Identity Leadership"
                className="relative w-full h-full object-contain"
              />
            </div>
            
            <div className="text-white/80 mb-8 leading-relaxed space-y-6">
              <p className="text-xl">
                Welcome to this exciting journey, where you will learn to develop the confidence, enthusiasm, and passion to craft your best life!
              </p>
              
              <p className="text-lg">
                The Identity Leadership Program, by Stedman Graham, is based on a systematic 9 Step Success Process that helps you create your future and define what is important to you based on your talents, skills, and abilities. It is the foundation for your development, regardless of your background or circumstances.
              </p>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <p className="text-blue-300 font-medium">
                  💡 Identity Leadership is based on a simple philosophy: the more you have, the more you can give.
                </p>
              </div>
              
              <p className="text-lg font-medium text-blue-200">
                Are you ready to join a community of practice where you can share, connect, learn, and grow?
              </p>
              
              <p>
                With Identity Leadership, we're all about helping YOU find success on your terms. That's why we have been talking to thousands of people worldwide - ambitious, hardworking, and driven individuals (that's you!) - to tell us about your most significant career aspirations and success challenges.
              </p>
              
              <p>
                We believe understanding — and learning from those who are also learning leadership— is at the heart of our learning engagement.
              </p>
              
              <p>
                In this program, Mr. Graham taps into the same future-oriented, resilience-building tactics he used to navigate his own personal and professional journey. He also unlocks solid leadership methods from his work with hundreds of thousands of leaders worldwide —all backed by honest conversations with community members about their most pressing and exciting leadership thoughts.
              </p>
              
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                <p className="text-purple-300 font-medium">
                  💡 What have we learned about leadership on this journey? In a nutshell, some of you know exactly where you're headed, and others are completely stuck.
                </p>
              </div>
              
              <p>
                Maybe you've lost your learning or career mojo, and your work doesn't feel like a satisfying extension of the rest of your life. Or maybe you are flying high on your plan now but want to prepare for the next big adventure. We set out to provide new perspectives, help our community get unstuck, and push toward a new future.
              </p>
              
              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                <p className="text-green-300 font-medium">
                  💡 We're not here to tell you how leadership works or to check off a to-do item.
                </p>
              </div>
              
              <p>
                We're going deeper—way deeper—to unlock your true source of joy and truly know who you are so you can navigate the rest of your education or career with true self-worth and self-awareness.
              </p>
              
              <p className="text-lg font-medium text-blue-200">
                Think of us and Mr. Graham as your accountability partners, sounding board, failure-friendly guides, and conduit for revealing hard but valuable truths.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="max-w-6xl mx-auto px-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Access</h3>
              <p className="text-white/60 leading-relaxed">
                Access exclusive content with your Identity Card and begin your journey to self-discovery.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Premium Content</h3>
              <p className="text-white/60 leading-relaxed">
                Discover Stedman Graham's proven methodology for building your identity and achieving your goals.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
              <div className="w-14 h-9 bg-gradient-to-br from-pink-500/20 to-pink-500/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-white/60 leading-relaxed">
                Connect with other young leaders on their journey to discovering their authentic identity.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Auth Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#000033] via-[#000033]/90 to-transparent pt-20 pb-12 sm:pb-0">
          <div className="max-w-sm mx-auto px-4 space-y-4 mb-4">
            <Link 
              to="/login"
              className="flex items-center justify-between w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-6 rounded-xl font-semibold hover:opacity-90 transition-all group"
            >
              <span>Login with Identity Card</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              to="/register"
              className="flex items-center justify-between w-full bg-white/10 backdrop-blur text-white py-4 px-6 rounded-xl font-semibold hover:bg-white/20 transition-all group"
            >
              <span>Create Account</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;