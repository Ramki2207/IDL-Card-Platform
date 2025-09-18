import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);
  
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary-900 shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center" aria-label="Stedman Graham Identity Leadership">
            <div className="text-white font-bold text-lg">
              <span className="block text-xs uppercase tracking-wider">Stedman Graham</span>
              <span className="text-secondary-500">IDENTITY LEADERSHIP™</span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/resources" className="text-white hover:text-secondary-400 transition-colors">
              Resources
            </Link>
            <Link to="/gallery" className="text-white hover:text-secondary-400 transition-colors">
              Gallery
            </Link>
            <Link to="/events" className="text-white hover:text-secondary-400 transition-colors">
              Events
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="text-white hover:text-secondary-400 transition-colors">
                  <User size={20} className="inline mr-1" />
                  <span>Profile</span>
                </Link>
                <Button variant="outline" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary">Register</Button>
                </Link>
              </div>
            )}
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-white focus:outline-none"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 bg-primary-900 bg-opacity-95 z-40 transition-transform duration-300 ease-in-out transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } pt-20`}
      >
        <nav className="flex flex-col items-center space-y-6 p-6">
          <Link 
            to="/" 
            className="text-white text-xl font-medium hover:text-secondary-400 transition-colors"
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link 
            to="/resources" 
            className="text-white text-xl font-medium hover:text-secondary-400 transition-colors"
            onClick={closeMenu}
          >
            Resources
          </Link>
          <Link 
            to="/gallery" 
            className="text-white text-xl font-medium hover:text-secondary-400 transition-colors"
            onClick={closeMenu}
          >
            Gallery
          </Link>
          <Link 
            to="/events" 
            className="text-white text-xl font-medium hover:text-secondary-400 transition-colors"
            onClick={closeMenu}
          >
            Events
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link 
                to="/profile" 
                className="text-white text-xl font-medium hover:text-secondary-400 transition-colors"
                onClick={closeMenu}
              >
                Profile
              </Link>
              <Button 
                variant="outline" 
                onClick={() => {
                  logout();
                  closeMenu();
                }}
                className="mt-4"
              >
                Logout
              </Button>
            </>
          ) : (
            <div className="flex flex-col w-full space-y-4 mt-4">
              <Link to="/login" className="w-full" onClick={closeMenu}>
                <Button variant="outline" fullWidth>Login</Button>
              </Link>
              <Link to="/register" className="w-full" onClick={closeMenu}>
                <Button variant="primary" fullWidth>Register</Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;