import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Tools = () => {
  const tools = [
    {
      id: 1,
      title: 'My Story',
      description: 'Learn about Stedman Graham\'s journey and experiences',
      image: '/Placeholder.png',
      category: 'story'
    },
    {
      id: 2,
      title: '9 Steps for Success',
      description: 'Comprehensive guide to the 9-Step Success Process',
      image: '/Placeholder.png',
      category: 'guide'
    },
    {
      id: 3,
      title: 'Workshops',
      description: 'Access recorded workshops and training sessions',
      image: '/Placeholder.png',
      category: 'workshops'
    },
    {
      id: 4,
      title: 'Video Insights',
      description: 'Watch exclusive video content and insights',
      image: '/Placeholder.png',
      category: 'video'
    },
    {
      id: 5,
      title: 'Interactive Exercises',
      description: 'Engage with interactive learning materials',
      image: '/Placeholder.png',
      category: 'exercises'
    },
    {
      id: 6,
      title: 'Shop',
      description: 'Browse and purchase Identity Leadership materials',
      image: '/Placeholder.png',
      category: 'shop'
    }
  ];

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Welcome to Your Identity Toolkit
          </h1>
          <p className="text-white/60">
            Growth happens when knowledge turns into action. This page is your go-to resource for
            worksheets, documents, and presentations that bring Stedman Graham's 9-Steps Process to life.
            Use these tools to reflect, plan, and build the future you want.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={tool.image}
                  alt={tool.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{tool.title}</h3>
                <p className="text-white/60 mb-4">{tool.description}</p>
                <button className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors">
                  Explore
                  <ExternalLink size={16} className="ml-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tools;