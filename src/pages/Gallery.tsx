import React from 'react';
import { motion } from 'framer-motion';
import ImageGallery from '../components/common/ImageGallery';
import { GALLERY_IMAGES } from '../data/mockData';

const Gallery: React.FC = () => {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-white">Gallery</h1>
          <p className="text-neutral-300 mt-2">
            Explore moments from Identity Leadership events and workshops
          </p>
        </motion.div>
        
        <ImageGallery images={GALLERY_IMAGES} />
      </div>
    </div>
  );
};

export default Gallery;