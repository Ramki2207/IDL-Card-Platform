import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Map, Phone, CreditCard, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const { register } = auth;
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    country: '',
    phoneNumber: '',
    identityCard: '',
    gender: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Client-side email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }
    
    try {
      const success = await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        country: formData.country,
        phoneNumber: formData.phoneNumber,
        cardNumber: formData.identityCard
      });
      if (success) {
        navigate('/photo-upload');
      } else {
        // The error should already be set by the auth context
        if (!error) {
          setError('Registration failed. Please try again.');
        }
      }
    } catch (error) {
      console.error('Registration failed:', error);
      setError(`Registration failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000033] relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
      
      <div className="relative z-10">
        {/* Back Button */}
        <div className="p-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-sm mx-auto px-4 pt-8 pb-12"
        >
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4">Create Account</h1>
            <p className="text-white/60">
              Join the Identity Leadership community
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 mb-6 text-sm">
              {error}
            </div>
          )}
          
          {/* Show auth context error if different from local error */}
          {auth.error && auth.error !== error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 mb-6 text-sm">
              Auth Error: {auth.error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="relative">
              <Map className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                name="country"
                placeholder="Country"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Phone Number (Optional)"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                name="identityCard"
                placeholder="Identity Card Number"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                value={formData.identityCard}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-3">Gender</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, gender: 'male'})}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.gender === 'male'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, gender: 'female'})}
                  className={`py-3 px-4 rounded-xl font-medium transition-all ${
                    formData.gender === 'female'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>
            <div className="text-sm text-white/40 text-center">
              <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-blue-300 text-xs">
                  📊 <strong>Data Usage Notice:</strong> We collect usage data to improve your learning experience. 
                  This includes course progress, assignment completion, and engagement metrics. 
                  Your data helps us make the Identity Leadership program more effective for all users.
                </p>
              </div>
              By continuing, you agree to our{' '}
              <Link to="/terms" className="text-blue-400 hover:text-blue-300">
                Terms & Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-blue-400 hover:text-blue-300">
                Privacy Policy
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : 'Next'}
            </button>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col items-center gap-2">
              <span className="text-white/30 text-xs uppercase tracking-wider">In partnership with</span>
              <img 
                src="/New_Facilities.png" 
                alt="The Bridge - Leadership Strategy & Development" 
                className="h-10 object-contain opacity-70"
              />
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;