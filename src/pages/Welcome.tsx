import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Users, ArrowRight, Heart, Target, Compass } from 'lucide-react';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-[#000033] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="pt-20 pb-16 px-4"
        >
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo */}
            <div className="w-80 h-48 mx-auto mb-12 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl" />
              <img 
                src="/card2.png" 
                alt="Stedman Graham Identity Leadership"
                className="relative w-full h-full object-contain"
              />
            </div>
            
            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl font-bold text-white mb-8 leading-relaxed"
            >
              Welcome to this exciting journey, where you will learn to develop the 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> confidence, enthusiasm, and passion </span>
              to craft your best life!
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              The Identity Leadership Program, by Stedman Graham, is based on a systematic 
              <strong className="text-blue-300"> 9 Step Success Process </strong>
              that helps you create your future and define what is important to you.
            </motion.p>
          </div>
        </motion.div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-5xl mx-auto px-4 mb-16"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg border border-blue-500/20 rounded-3xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-blue-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Our Philosophy</h2>
            <p className="text-xl md:text-2xl text-blue-200 font-medium leading-relaxed">
              "The more you have, the more you can give."
            </p>
          </div>
        </motion.div>

        {/* Key Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-6xl mx-auto px-4 mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Find Your Direction</h3>
              <p className="text-white/70 leading-relaxed">
                Some know exactly where they're headed, others feel completely stuck. We help you find clarity.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Compass className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Navigate Your Journey</h3>
              <p className="text-white/70 leading-relaxed">
                We go deeper to unlock your true source of joy and help you know who you really are.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Join Our Community</h3>
              <p className="text-white/70 leading-relaxed">
                Connect with ambitious, driven individuals who share, learn, and grow together.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="max-w-4xl mx-auto px-4 mb-16 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Are you ready to join a community of practice?
          </h2>
          <p className="text-lg text-white/80 mb-8 leading-relaxed">
            Where you can share, connect, learn, and grow with Mr. Graham as your accountability partner, 
            sounding board, and guide for revealing valuable truths.
          </p>
        </motion.div>

        {/* Bottom Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="max-w-6xl mx-auto px-4 mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Secure Access</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Access exclusive content with your Identity Card and begin your transformation.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Proven Methods</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Learn from Stedman Graham's work with hundreds of thousands of leaders worldwide.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Community</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Connect with thousands of ambitious individuals on their leadership journey.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Auth Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#000033] via-[#000033]/95 to-transparent pt-8 pb-8"
        >
          <div className="max-w-sm mx-auto px-4 space-y-4">
            <Link 
              to="/login"
              className="flex items-center justify-between w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-6 rounded-xl font-semibold hover:opacity-90 transition-all group shadow-lg"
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
        </motion.div>
      </div>
    </div>
  );
};

export default Welcome;