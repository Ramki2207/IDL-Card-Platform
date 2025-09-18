import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink } from 'lucide-react';
import { Resource } from '../../types';

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  // Format date
  const formattedDate = new Date(resource.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  // Resource type badge based on type
  const getTypeBadge = () => {
    switch (resource.type) {
      case 'video':
        return (
          <span className="bg-error-500 text-white text-xs px-2 py-1 rounded-full">
            Video
          </span>
        );
      case 'article':
        return (
          <span className="bg-secondary-500 text-white text-xs px-2 py-1 rounded-full">
            Article
          </span>
        );
      case 'ebook':
        return (
          <span className="bg-success-500 text-white text-xs px-2 py-1 rounded-full">
            E-Book
          </span>
        );
      case 'workshop':
        return (
          <span className="bg-accent-500 text-white text-xs px-2 py-1 rounded-full">
            Workshop
          </span>
        );
      default:
        return null;
    }
  };
  
  return (
    <div className="card group overflow-hidden transition-all duration-300 hover:translate-y-[-4px]">
      <div className="relative">
        <div className="h-48 overflow-hidden rounded-t-lg">
          <img 
            src={resource.imageUrl} 
            alt={resource.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="absolute top-3 right-3">
          {getTypeBadge()}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
          {resource.title}
        </h3>
        
        <p className="text-neutral-300 text-sm mb-4 line-clamp-3">
          {resource.description}
        </p>
        
        <div className="flex items-center text-neutral-400 text-xs mb-4">
          <Calendar size={14} className="mr-1" />
          <span>{formattedDate}</span>
        </div>
        
        <Link 
          to={resource.url} 
          className="inline-flex items-center text-secondary-400 text-sm font-medium hover:text-secondary-300 transition-colors"
        >
          Access Resource
          <ExternalLink size={14} className="ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default ResourceCard;