import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart2, Home, Users, BookOpen, User } from 'lucide-react';

interface BottomNavProps {
  excludePaths: string[];
}

const BottomNav: React.FC<BottomNavProps> = ({ excludePaths }) => {
  const location = useLocation();
  
  // Don't render navigation on excluded paths
  if (excludePaths.includes(location.pathname)) {
    return null;
  }
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  const navItems = [
    {
      path: '/dashboard',
      icon: BarChart2,
      label: 'Dashboard'
    },
    {
      path: '/tools',
      icon: BookOpen,
      label: 'Tools'
    },
    {
      path: '/course',
      icon: Home,
      label: 'Journey'
    },
    {
      path: '/community',
      icon: Users,
      label: 'Community'
    },
    {
      path: '/profile',
      icon: User,
      label: 'Account'
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#000033]/90 backdrop-blur-lg border-t border-white/10 z-50 safe-area-bottom">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex justify-between items-center">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-3 px-2 sm:px-4 flex-1 ${
                isActive(item.path)
                  ? 'text-blue-400'
                  : 'text-white/60 hover:text-white/90'
              }`}
            >
              <item.icon size={20} className="mb-1" />
              <span className="text-[10px] sm:text-xs text-center">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;