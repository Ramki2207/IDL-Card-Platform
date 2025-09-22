import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Tools = () => {
  const tools = [
    {
      id: 1,
      title: 'My Story',
      description: 'Discover Stedman Graham\'s journey to developing the 9-Step Process',
      image: '/Placeholder.png',
      category: 'story'
    },
    {
      id: 2,
      title: 'The 9-Step Process',
      description: 'Complete guide to Stedman Graham\'s proven success methodology',
      image: '/Placeholder.png',
      category: 'guide'
    },
    {
      id: 3,
      title: 'Workshops',
      description: 'Recorded workshops on identity development and success principles',
      image: '/Placeholder.png',
      category: 'workshops'
    },
    {
      id: 4,
      title: 'Success Insights',
      description: 'Exclusive video content on personal development and success',
      image: '/Placeholder.png',
      category: 'video'
    },
    {
      id: 5,
      title: 'Interactive Exercises',
      description: 'Hands-on exercises to apply the 9-Step Process to your life',
      image: '/Placeholder.png',
      category: 'exercises'
    },
    {
      id: 6,
      title: 'Shop',
      description: 'Books, resources, and materials for continued growth',
      image: '/Placeholder.png',
      category: 'shop'
    }
  ];

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Your Success Toolkit
          </h1>
          <p className="text-white/60">
            Transform knowledge into action with these powerful tools. Access worksheets, guides, and resources 
            that bring Stedman Graham's 9-Step Success Process to life and help you create the future you want.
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