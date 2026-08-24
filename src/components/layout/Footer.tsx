import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Stedman Graham</h3>
            <div className="text-neutral-300 mb-4">
              <p className="text-secondary-400 font-medium">IDENTITY LEADERSHIP™</p>
              <p className="text-sm mt-2">PURPOSE · PASSION · PERFORMANCE</p>
            </div>
            <div className="flex space-x-4 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="text-neutral-400 hover:text-secondary-400 transition-colors" size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="text-neutral-400 hover:text-secondary-400 transition-colors" size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram className="text-neutral-400 hover:text-secondary-400 transition-colors" size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="text-neutral-400 hover:text-secondary-400 transition-colors" size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Youtube className="text-neutral-400 hover:text-secondary-400 transition-colors" size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/resources" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  About Stedman Graham
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/books" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Books
                </Link>
              </li>
              <li>
                <Link to="/workshops" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Workshops
                </Link>
              </li>
              <li>
                <Link to="/articles" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link to="/videos" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Videos
                </Link>
              </li>
              <li>
                <Link to="/podcast" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Podcast
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/card-support" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  NFC Card Support
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-neutral-300 hover:text-secondary-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-700 mt-8 pt-8">
          <div className="flex flex-col items-center gap-4 mb-6">
            <span className="text-neutral-500 text-xs uppercase tracking-widest">In partnership with</span>
            <img 
              src="/New_Facilities.png" 
              alt="The Bridge - Leadership Strategy & Development" 
              className="h-10 object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <p className="text-center text-sm text-neutral-400">&copy; {new Date().getFullYear()} Stedman Graham Identity Leadership. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;