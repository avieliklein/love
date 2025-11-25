import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CandleProps } from '../types';

export const Candle: React.FC<CandleProps> = ({ delay = 0, size = 'md', x = 0, y = 0 }) => {
  const [isLit, setIsLit] = useState(true);

  const sizeClasses = {
    sm: 'w-4 h-6',
    md: 'w-6 h-10',
    lg: 'w-8 h-12',
  };

  const flameVariants = {
    flicker: {
      scale: [1, 1.1, 0.9, 1.05, 1],
      opacity: [0.8, 1, 0.7, 0.9, 0.8],
      rotate: [-2, 2, -1, 1, -2],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut",
        delay: delay,
      },
    },
    out: {
      opacity: 0,
      scale: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div 
      className="absolute cursor-pointer z-10 group"
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={() => setIsLit(!isLit)}
      aria-label="נר רומנטי"
    >
      <div className={`relative flex flex-col items-center ${sizeClasses[size]}`}>
        {/* Flame */}
        <motion.div
          className="w-1/2 h-1/2 bg-gradient-to-t from-orange-500 via-yellow-400 to-white rounded-full blur-[1px] shadow-[0_0_15px_rgba(255,200,0,0.6)]"
          variants={flameVariants}
          animate={isLit ? "flicker" : "out"}
          style={{ transformOrigin: 'bottom center' }}
        />
        {/* Wick */}
        <div className="w-[2px] h-2 bg-black opacity-50 -mt-1" />
        {/* Body */}
        <div className="w-full h-full bg-stone-200 rounded-t-sm shadow-inner bg-gradient-to-r from-stone-300 via-stone-100 to-stone-300" />
      </div>
    </div>
  );
};