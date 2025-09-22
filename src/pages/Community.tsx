import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const Community = () => {
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle message sending
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#000033] pb-24">
      <div className="bg-gradient-to-b from-blue-900/50 to-transparent pt-12 pb-6 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Join the Identity Leadership Community
          </h1>
          <p className="text-white/60">
            Connect with other young leaders who are discovering their authentic identity and creating 
            the life they want. Share insights, get support, and grow together on your journey.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Community Group */}
        <div className="bg-white/5 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <img
                src="/Placeholder.png"
                alt="Community"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">
                Young Leaders Community
              </h2>
              <p className="text-white/60">25,000+ young leaders</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="space-y-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4"
          >
            <img
              src="/Placeholder.png"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-white">Adeline Palmerston</span>
                <span className="text-white/40 text-sm">Today</span>
              </div>
              <p className="bg-white/10 rounded-2xl rounded-tl-none p-4 text-white/80">
                Just started Step 3 - the travel plan is really helping me organize my goals!
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4 justify-end"
          >
            <div className="text-right">
              <div className="flex items-center justify-end gap-2 mb-1">
                <span className="font-medium text-white">You</span>
                <span className="text-white/40 text-sm">Today</span>
              </div>
              <p className="bg-blue-500/20 text-blue-100 rounded-2xl rounded-tr-none p-4">
                That's awesome! Step 3 was a game-changer for me too. The timeline exercise really clarified my path.
              </p>
            </div>
            <img
              src="/Placeholder.png"
              alt="You"
              className="w-10 h-10 rounded-full"
            />
          </motion.div>
        </div>

        {/* Message Input */}
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here"
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 pr-12 text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Community;