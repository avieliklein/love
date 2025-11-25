import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Creating generic piano audio context or using a placeholder mp3
    // Since we can't reliably link to copyrighted music, we use a placeholder 
    // Usually you would import a local file here.
    audioRef.current = new Audio('https://cdn.pixabay.com/audio/2022/03/09/audio_c8c8a73467.mp3'); // Generic soft piano
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed interaction required", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.button
      onClick={togglePlay}
      className="fixed bottom-6 left-6 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-amber-200 text-stone-600 hover:text-amber-600 hover:scale-110 transition-all"
      whileTap={{ scale: 0.9 }}
      aria-label={isPlaying ? "השתק מוזיקה" : "נגן מוזיקה"}
    >
      {isPlaying ? <Music className="w-6 h-6 animate-pulse" /> : <VolumeX className="w-6 h-6" />}
    </motion.button>
  );
};