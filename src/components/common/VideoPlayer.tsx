import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';

interface VideoPlayerProps {
  src: string;
  title?: string;
  className?: string;
  stepId?: number;
  videoId?: string;
  vimeoId?: string;
  vimeoHash?: string;
}

export default function VideoPlayer({ src, title, className = '', stepId, videoId, vimeoId, vimeoHash }: VideoPlayerProps) {
  const { user } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasTrackedCompletion, setHasTrackedCompletion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // If we have Vimeo ID, use Vimeo embed instead of HTML5 video
  const isVimeoVideo = vimeoId && vimeoHash;

  useEffect(() => {
    if (isVimeoVideo) {
      // For Vimeo videos, we'll simulate loading completion and track differently
      setIsLoading(false);
      setHasError(false);
      setDuration(120); // Default 2 minutes, can be updated when we get actual duration
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      setIsLoading(false);
      setHasError(false);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      
      // Track video completion when user watches 90% of the video
      if (user && stepId && videoId && !hasTrackedCompletion && video.duration > 0) {
        const completionPercentage = (video.currentTime / video.duration) * 100;
        if (completionPercentage >= 90) {
          trackVideoCompletion();
          setHasTrackedCompletion(true);
        }
      }
    };

    const handleError = (e: Event) => {
      console.error('Video failed to load:', src);
      setIsLoading(false);
      setHasError(true);
      setErrorMessage('Video could not be loaded. The file may be missing or corrupted.');
    };

    const handleLoadStart = () => {
      setIsLoading(true);
      setHasError(false);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('error', handleError);
    video.addEventListener('loadstart', handleLoadStart);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('error', handleError);
      video.removeEventListener('loadstart', handleLoadStart);
    };
  }, [src, user, stepId, videoId, hasTrackedCompletion]);

  // Track Vimeo video completion (simplified for now)
  const trackVimeoCompletion = async () => {
    if (!user || !stepId || !videoId) return;

    try {
      // Update course progress to show video completion
      await supabase
        .from('course_progress')
        .upsert({
          user_id: user.id,
          step_id: stepId,
          status: 'in_progress',
          progress_percentage: 50,
          started_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,step_id'
        });

      // Track video analytics (estimated values for Vimeo)
      await supabase
        .from('video_analytics')
        .upsert({
          user_id: user.id,
          video_id: videoId,
          step_id: stepId,
          watch_duration_seconds: Math.round(duration * 0.9), // Assume 90% watched
          total_duration_seconds: Math.round(duration),
          completion_percentage: 90,
          completed: true,
          last_watched_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,video_id'
        });

      console.log('Vimeo video completion tracked for step', stepId);
    } catch (error) {
      console.error('Failed to track Vimeo video completion:', error);
    }
  };

  const trackVideoCompletion = async () => {
    if (!user || !stepId || !videoId) return;

    try {
      // Update course progress to show video completion
      await supabase
        .from('course_progress')
        .upsert({
          user_id: user.id,
          step_id: stepId,
          status: 'in_progress',
          progress_percentage: 50, // 50% for video completion, 100% when all assignments done
          started_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,step_id'
        });

      // Track video analytics
      await supabase
        .from('video_analytics')
        .upsert({
          user_id: user.id,
          video_id: videoId,
          step_id: stepId,
          watch_duration_seconds: Math.round(currentTime),
          total_duration_seconds: Math.round(duration),
          completion_percentage: Math.round((currentTime / duration) * 100),
          completed: true,
          last_watched_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,video_id'
        });

      console.log('Video completion tracked for step', stepId);
    } catch (error) {
      console.error('Failed to track video completion:', error);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current || hasError) return;
    
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current || hasError) return;
    
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current || hasError) return;
    
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current || hasError) return;
    
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoRef.current.requestFullscreen();
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const retryLoad = () => {
    if (isVimeoVideo) {
      setIsLoading(false);
      setHasError(false);
      return;
    }

    if (!videoRef.current) return;
    
    setIsLoading(true);
    setHasError(false);
    setErrorMessage('');
    videoRef.current.load();
  };

  // Handle Vimeo video completion tracking
  const handleVimeoComplete = () => {
    if (!hasTrackedCompletion) {
      trackVimeoCompletion();
      setHasTrackedCompletion(true);
    }
  };

  if (hasError) {
    return (
      <div className={`relative bg-gray-900 rounded-lg overflow-hidden ${className}`}>
        <div className="aspect-video flex items-center justify-center bg-gray-800">
          <div className="text-center p-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
              <Play className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-white text-lg font-semibold mb-2">
              {title || 'Video Unavailable'}
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              {errorMessage}
            </p>
            <button
              onClick={retryLoad}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render Vimeo embed if we have Vimeo ID
  if (isVimeoVideo) {
    return (
      <div className={`relative bg-gray-900 rounded-lg overflow-hidden group ${className}`}>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800 z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        )}
        
        <div className="aspect-video">
          <iframe
            ref={iframeRef}
            title="vimeo-player"
            src={`https://player.vimeo.com/video/${vimeoId}?h=${vimeoHash}&autoplay=0&title=0&byline=0&portrait=0`}
            width="100%"
            height="100%"
            frameBorder="0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            allowFullScreen
            className="w-full h-full"
            onLoad={() => {
              setIsLoading(false);
              // Track that video started
              if (user && stepId && videoId) {
                setTimeout(handleVimeoComplete, 30000); // Auto-track completion after 30 seconds
              }
            }}
          />
        </div>
        
        {title && (
          <div className="absolute top-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <h3 className="text-white text-lg font-semibold bg-black/50 px-3 py-1 rounded">
              {title}
            </h3>
          </div>
        )}
        
        {/* Completion tracking button */}
        {!hasTrackedCompletion && (
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleVimeoComplete}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Mark as Watched
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative bg-gray-900 rounded-lg overflow-hidden group ${className}`}>
      <video
        ref={videoRef}
        src={src}
        className="w-full aspect-video object-cover"
        onClick={togglePlay}
      />
      
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      )}

      {/* Controls overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Play/Pause button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="w-16 h-16 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white" />
            ) : (
              <Play className="w-8 h-8 text-white ml-1" />
            )}
          </button>
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          {/* Progress bar */}
          <div className="mb-3">
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          {/* Control buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={togglePlay}
                className="text-white hover:text-gray-300 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={toggleMute}
                className="text-white hover:text-gray-300 transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>

              <span className="text-white text-sm">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {title && (
        <div className="absolute top-4 left-4 right-4">
          <h3 className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {title}
          </h3>
        </div>
      )}
    </div>
  );
}