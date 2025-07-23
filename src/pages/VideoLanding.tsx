import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useVideoLanding } from "@/hooks/use-video-landing";

const VideoLanding = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();
  const { hasSeenVideo, markVideoAsSeen } = useVideoLanding();
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // If user has seen video before, skip directly to main page
  useEffect(() => {
    if (hasSeenVideo) {
      navigate("/main");
    }
  }, [hasSeenVideo, navigate]);

  const handleVideoEnd = useCallback(() => {
    markVideoAsSeen();
    setIsTransitioning(true);
    // Add a small delay for smooth transition
    setTimeout(() => {
      navigate("/main");
    }, 500);
  }, [markVideoAsSeen, navigate]);

  const handleSkip = useCallback(() => {
    markVideoAsSeen();
    setIsTransitioning(true);
    setTimeout(() => {
      navigate("/main");
    }, 300);
  }, [markVideoAsSeen, navigate]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasSeenVideo) return;

    const handleVideoError = () => {
      console.error("Video failed to load");
      setHasError(true);
      setIsLoading(false);
      // Redirect to main page after 3 seconds if video fails
      setTimeout(() => {
        handleSkip();
      }, 3000);
    };

    const handleVideoLoaded = () => {
      setIsLoading(false);
      // Try to autoplay the video
      video.play().catch((error) => {
        console.error("Video autoplay failed:", error);
        // Show play button if autoplay fails
      });
    };

    const handleLoadStart = () => {
      setIsLoading(true);
    };

    video.addEventListener("ended", handleVideoEnd);
    video.addEventListener("error", handleVideoError);
    video.addEventListener("loadeddata", handleVideoLoaded);
    video.addEventListener("loadstart", handleLoadStart);

    return () => {
      video.removeEventListener("ended", handleVideoEnd);
      video.removeEventListener("error", handleVideoError);
      video.removeEventListener("loadeddata", handleVideoLoaded);
      video.removeEventListener("loadstart", handleLoadStart);
    };
  }, [hasSeenVideo, handleVideoEnd, handleSkip]);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    }
  };

  // Don't render anything if user has seen video (will redirect)
  if (hasSeenVideo) {
    return null;
  }

  if (hasError) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Video Unavailable</h2>
          <p className="mb-6">Sorry, the intro video could not be loaded.</p>
          <button
            onClick={handleSkip}
            className="bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Continue to Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden transition-opacity duration-500 ${
        isTransitioning ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full h-full flex items-center justify-center">
        <video
          ref={videoRef}
          className="max-w-full max-h-full object-contain cursor-pointer"
          controls={false}
          muted
          playsInline
          preload="auto"
          onClick={handleVideoClick}
        >
          <source src="/Untitled video - Made with Clipchamp.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      
      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-colors duration-200 text-sm font-medium z-10"
      >
        Skip Intro
      </button>
      
      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-lg">Loading video...</p>
          </div>
        </div>
      )}
      
      {/* Instructions */}
      {!isLoading && !hasError && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/70 text-sm text-center">
          <p>Click video to play/pause • Video will auto-continue when finished</p>
        </div>
      )}
    </div>
  );
};

export default VideoLanding;
