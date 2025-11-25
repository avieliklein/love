
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhotoProps } from '../types';
import { X, Maximize2 } from 'lucide-react';

export const Polaroid: React.FC<PhotoProps> = ({ 
  src, 
  alt, 
  className = '', 
  caption, 
  rotate = 0,
  filter = '',
  isDraggable = false,
  x = 0,
  y = 0,
  delay = 0
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  // Random slight variations for realism
  const randomRotate = rotate || (Math.random() * 6 - 3);

  const handleError = () => {
    if (!hasError) {
      // Fallback to a nice Unsplash image if local file fails
      setImgSrc("https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=600&auto=format&fit=crop");
      setHasError(true);
    }
  };

  return (
    <>
      <motion.div
        drag={isDraggable}
        // Increased constraints for better playability on mobile/desktop
        dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
        dragElastic={0.2}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setTimeout(() => setIsDragging(false), 100)} // Small delay to prevent click trigger
        className={`relative p-3 pb-8 bg-white shadow-xl inline-block transform-gpu ${isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'} ${className}`}
        style={{ 
            rotate: randomRotate,
            x: isDraggable ? 0 : undefined, 
            zIndex: isDragging ? 100 : (isDraggable ? 10 : 1) // Pop to front when dragging
        }}
        initial={isDraggable ? { opacity: 0, y: 50, scale: 0.9 } : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay, duration: 0.6, type: "spring" }}
        whileHover={{ 
          scale: 1.05, 
          zIndex: 50,
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.2)" 
        }}
        whileTap={isDraggable ? { scale: 1.1, cursor: "grabbing" } : {}}
        onClick={() => !isDragging && setIsExpanded(true)}
      >
        {/* Tape effect on top */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/20 backdrop-blur-[1px] shadow-sm transform -rotate-1 z-10 pointer-events-none border-l border-r border-white/30"></div>

        <div className="relative w-full aspect-[4/5] bg-stone-100 mb-2 overflow-hidden shadow-inner">
          <img 
            src={imgSrc} 
            alt={alt} 
            className="w-full h-full object-cover object-center"
            style={{ filter: filter }}
            draggable={false}
            onError={handleError}
          />
          
          {/* Subtle reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"></div>
          
          {/* Hover hint */}
          <div className="absolute top-2 right-2 opacity-0 hover:opacity-100 transition-opacity">
            <Maximize2 className="w-4 h-4 text-white drop-shadow-md" />
          </div>
        </div>

        {caption && (
          <div className="text-center">
            <p className="font-amatic text-2xl text-stone-800 leading-none handwriting-shadow font-bold">
              {caption}
            </p>
          </div>
        )}
      </motion.div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(false);
            }}
          >
            <motion.button 
              className="absolute top-6 right-6 text-white/70 hover:text-white p-3 z-50 rounded-full bg-white/10"
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsExpanded(false)}
            >
              <X className="w-8 h-8" />
            </motion.button>

            <motion.div
               className="relative max-w-full max-h-[85vh] p-2 bg-white rounded-sm shadow-2xl"
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               transition={{ type: "spring", damping: 25 }}
               onClick={(e) => e.stopPropagation()} 
            >
                <img 
                  src={imgSrc} 
                  alt={alt}
                  className="max-w-full max-h-[80vh] object-contain"
                  style={{ filter: filter }} 
                />
                {caption && (
                    <p className="font-amatic text-3xl text-center mt-2 text-stone-800">{caption}</p>
                )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
