import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, CreditCard, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    cardNumber: ''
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

    try {
      const success = await login(formData.email, formData.password, formData.cardNumber);
      if (success) {
        navigate('/course');
      } else {
        setError('Invalid email or password. Please check your credentials and try again.');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setError('Login failed. Please check your credentials and try again.');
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
          className="max-w-sm mx-auto px-4 pt-8"
        >
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4">Welcome Back</h1>
            <p className="text-white/60">
              Login with your Identity Card credentials
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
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
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                name="cardNumber"
                placeholder="Identity Card Number"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-12 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500 transition-colors"
                value={formData.cardNumber}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <div className="mb-4">
              <Link 
                to="/admin/login" 
                className="text-white/40 hover:text-white/60 transition-colors text-xs"
              >
                Admin Access
              </Link>
            </div>
            
            <Link 
              to="/forgot" 
              className="text-white/60 hover:text-white transition-colors"
            >
              Card lost or stolen?
            </Link>

            <div className="mt-6 text-sm text-white/40">
              By continuing, you agree to our{' '}
              <Link to="/terms" className="text-blue-400 hover:text-blue-300">
                Terms & Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-blue-400 hover:text-blue-300">
                Privacy Policy
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col items-center gap-2">
              <span className="text-white/30 text-xs uppercase tracking-wider">In partnership with</span>
              <img 
                src="/New_Facilities.png" 
                alt="The Bridge - Leadership Strategy & Development" 
                className="h-10 object-contain opacity-70"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;