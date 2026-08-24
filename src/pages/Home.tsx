import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Calendar, Users } from 'lucide-react';
import Button from '../components/ui/Button';
import ResourceCard from '../components/common/ResourceCard';
import { FEATURED_RESOURCES, UPCOMING_EVENTS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-800 to-primary-900 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3760810/pexels-photo-3760810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-center bg-cover opacity-10 z-0"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Welcome to Your Exclusive Gateway to Identity Empowerment
            </h1>
            <p className="text-lg md:text-xl text-neutral-200 mb-8">
              Unlock access to Stedman Graham's transformational resources—content and tools
              available only here for Identity Leadership™ members.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              {isAuthenticated ? (
                <Link to="/dashboard">
                  <Button>Go to Dashboard</Button>
                </Link>
              ) : (
                <>
                  <Link to="/login">
                    <Button>Login with Identity Card</Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="outline">Register</Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Partnership Banner */}
      <section className="py-8 bg-primary-900/80 border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
          >
            <span className="text-neutral-400 text-sm uppercase tracking-widest">In partnership with</span>
            <img 
              src="/New_Facilities.png" 
              alt="The Bridge - Leadership Strategy & Development" 
              className="h-14 md:h-16 object-contain"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-primary-800">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <motion.div variants={itemVariants} className="card text-center">
              <div className="rounded-full bg-secondary-900 p-4 mx-auto w-16 h-16 flex items-center justify-center mb-4">
                <Shield size={24} className="text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Secure NFC Access</h3>
              <p className="text-neutral-300 text-sm">
                Use your Identity Card with NFC technology for seamless, secure authentication.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="card text-center">
              <div className="rounded-full bg-secondary-900 p-4 mx-auto w-16 h-16 flex items-center justify-center mb-4">
                <BookOpen size={24} className="text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Exclusive Content</h3>
              <p className="text-neutral-300 text-sm">
                Access premium resources, workshops, and insights not available anywhere else.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="card text-center">
              <div className="rounded-full bg-secondary-900 p-4 mx-auto w-16 h-16 flex items-center justify-center mb-4">
                <Calendar size={24} className="text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Priority Events</h3>
              <p className="text-neutral-300 text-sm">
                Get early access and special invitations to workshops and speaking engagements.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="card text-center">
              <div className="rounded-full bg-secondary-900 p-4 mx-auto w-16 h-16 flex items-center justify-center mb-4">
                <Users size={24} className="text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Community Access</h3>
              <p className="text-neutral-300 text-sm">
                Connect with other Identity Leadership members and build valuable relationships.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
      
      {/* Featured Resources Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Featured Resources</h2>
            <p className="text-neutral-300 max-w-2xl mx-auto">
              Discover the latest content from Stedman Graham to help you on your identity leadership journey.
            </p>
          </div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURED_RESOURCES.map((resource) => (
              <motion.div key={resource.id} variants={itemVariants}>
                <ResourceCard resource={resource} />
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-10">
            <Link to="/resources">
              <Button variant="outline">View All Resources</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Upcoming Events Section */}
      <section className="py-16 bg-primary-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Upcoming Events</h2>
            <p className="text-neutral-300 max-w-2xl mx-auto">
              Join Stedman Graham at these upcoming events and transform your approach to leadership.
            </p>
          </div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {UPCOMING_EVENTS.map((event, index) => (
              <motion.div key={event.id} variants={itemVariants} className="card overflow-hidden">
                <div className="h-48 overflow-hidden -mx-6 -mt-6 mb-6">
                  <img 
                    src={event.imageUrl} 
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                <div className="mb-2">
                  <span className="text-secondary-400 font-medium">{event.date}</span>
                  <span className="mx-2">•</span>
                  <span className="text-neutral-300">{event.location}</span>
                </div>
                <p className="text-neutral-300 text-sm mb-4">{event.description}</p>
                {isAuthenticated ? (
                  <Button fullWidth>Register Now</Button>
                ) : (
                  <div className="text-center text-neutral-400 text-sm">
                    <Link to="/login" className="text-secondary-400 hover:underline">
                      Sign in
                    </Link>{' '}
                    to register for this event
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-primary-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Join the Identity Leadership Movement
            </h2>
            <p className="text-xl text-neutral-200 mb-8 max-w-2xl mx-auto">
              Create your free account today and begin your journey toward discovering 
              your authentic identity and purpose.
            </p>
            
            {!isAuthenticated && (
              <Link to="/register">
                <Button className="text-lg px-8 py-4">Get Started Now</Button>
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;