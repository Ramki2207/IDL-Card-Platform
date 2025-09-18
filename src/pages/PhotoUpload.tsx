import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, Upload, User, ArrowLeft, Check } from 'lucide-react';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';

const PhotoUpload = () => {
  const navigate = useNavigate();
  const { user, updateUserProfile } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setSelectedImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) return;
    
    setIsUploading(true);
    
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would upload to a server here
      // For now, we'll just update the user's profile with the base64 image
      await updateUserProfile({ profilePicture: selectedImage });
      
      navigate('/course');
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSkip = () => {
    navigate('/course');
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-[#000033] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
      
      <div className="relative z-10 p-6">
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto text-center"
        >
          <Header />

          <div className="mt-12 mb-8">
            <h1 className="text-2xl font-bold text-white mb-4">
              Add Your Profile Photo
            </h1>
            <p className="text-white/60">
              Upload a photo to personalize your Identity Leadership profile
            </p>
          </div>

          {/* Profile Picture Preview */}
          <div className="relative mb-8">
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden bg-white/5 border-2 border-white/10">
              {selectedImage || user?.profilePicture ? (
                <img 
                  src={selectedImage || user?.profilePicture} 
                  alt="Profile Preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-16 h-16 text-white/40" />
                </div>
              )}
            </div>
            
            {selectedImage && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
              >
                <Check className="w-5 h-5 text-white" />
              </motion.div>
            )}
          </div>

          {/* Upload Area */}
          <div
            className={`relative mb-8 p-8 border-2 border-dashed rounded-2xl transition-all cursor-pointer ${
              dragActive 
                ? 'border-blue-400 bg-blue-500/10' 
                : 'border-white/20 hover:border-white/40 hover:bg-white/5'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={triggerFileInput}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
            />
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                {dragActive ? (
                  <Upload className="w-8 h-8 text-blue-400" />
                ) : (
                  <Camera className="w-8 h-8 text-blue-400" />
                )}
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">
                {dragActive ? 'Drop your photo here' : 'Choose a photo'}
              </h3>
              
              <p className="text-white/60 text-sm mb-4">
                Drag and drop or click to browse
              </p>
              
              <p className="text-white/40 text-xs">
                Supports JPG, PNG, GIF up to 10MB
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {selectedImage ? (
              <button 
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center"
              >
                {isUploading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 mr-2" />
                    Upload Photo
                  </>
                )}
              </button>
            ) : (
              <button 
                onClick={triggerFileInput}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
              >
                <Camera className="w-5 h-5 mr-2" />
                Select Photo
              </button>
            )}
            
            <button 
              onClick={handleSkip}
              className="w-full bg-white/10 backdrop-blur text-white py-4 rounded-xl font-semibold hover:bg-white/20 transition-all"
            >
              Skip for Now
            </button>
          </div>

          <p className="text-white/40 text-xs mt-6">
            You can always add or change your photo later in your profile settings
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default PhotoUpload;