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
            
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Your exclusive gateway to discovering your authentic identity and purpose. Access Stedman Graham's proven 9-step process for personal transformation and success.
            </p>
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