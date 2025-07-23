import { useState, useEffect } from "react";

const STORAGE_KEY = "videoIntroSeen";

export const useVideoLanding = () => {
  const [hasSeenVideo, setHasSeenVideo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has seen the video before
    const seenBefore = localStorage.getItem(STORAGE_KEY);
    setHasSeenVideo(seenBefore === "true");
    setIsLoading(false);
  }, []);

  const markVideoAsSeen = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setHasSeenVideo(true);
  };

  const resetVideoSeen = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHasSeenVideo(false);
  };

  return {
    hasSeenVideo,
    isLoading,
    markVideoAsSeen,
    resetVideoSeen
  };
};
