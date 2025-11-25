import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhotoProps } from '../types';
import { X } from 'lucide-react';

export const PhotoCameo: React.FC<PhotoProps> = ({ src, alt, className = '', type }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const isMan = type === 'man';

  const handleError = () => {
    if (!hasError) {
       // Fallback for man or woman
       const fallback = isMan 
        ? "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop"
        : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop";
       setImgSrc(fallback);
       setHasError(true);
    }
  };

  return (
    <>
      <motion.div 
        className={`relative inline-block cursor-pointer select-none ${className}`}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ scale: 1.05, rotate: isMan ? 1 : -1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsExpanded(true)}
      >
        {/* Decorative Frame */}
        <div className={`absolute inset-0 rounded-full border-4 ${isMan ? 'border-amber-400/80 shadow-[0_0_20px_rgba(212,175,55,0.4)]' : 'border-rose-200/60 shadow-[0_0_25px_rgba(255,200,200,0.4)]'} z-20 pointer-events-none`} />
        
        {/* Lace effect for Woman */}
        {!isMan && (
          <motion.div 
            className="absolute -inset-4 border-[6px] border-dotted border-white/40 rounded-full z-10 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Main Image Container */}
        <div className="relative w-36 h-36 md:w-56 md:h-56 overflow-hidden rounded-full sepia-[0.15]">
          <img 
            src={imgSrc} 
            alt={alt} 
            className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
            onError={handleError}
          />
          {/* Shine/Reflection Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/20 pointer-events-none" />
          
          {/* Tap hint icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 active:opacity-100 transition-opacity bg-black/20 text-white/90">
            <span className="text-xs font-david tracking-widest font-bold drop-shadow-md">לחצי להגדלה</span>
          </div>
        </div>

        {/* Caption/Name Tag */}
        <motion.div 
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white/95 px-5 py-1.5 rounded-sm shadow-md border border-amber-200 z-30 whitespace-nowrap"
          initial={{ y: 10, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span className="font-david text-stone-800 text-sm md:text-base font-bold tracking-widest uppercase">
            {isMan ? 'MY LOVE' : 'FOREVER'}
          </span>
        </motion.div>
      </motion.div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 touch-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
          >
            {/* Close Button - larger tap target for mobile */}
            <motion.button 
              className="absolute top-4 right-4 md:top-6 md:right-6 text-white/70 hover:text-white p-4 z-50 rounded-full bg-black/20"
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(false);
              }}
            >
              <X className="w-8 h-8 md:w-10 md:h-10" />
            </motion.button>

            <motion.div
               className="relative max-w-full max-h-[80vh] flex items-center justify-center"
               initial={{ scale: 0.8, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.8, opacity: 0 }}
               transition={{ type: "spring", damping: 25, stiffness: 300 }}
               onClick={(e) => e.stopPropagation()} 
            >
                <img 
                  src={imgSrc} 
                  alt={alt}
                  className="max-w-full max-h-[80vh] w-auto h-auto rounded-sm shadow-2xl border-2 border-stone-800 object-contain"
                />
            </motion.div>
            
            <motion.p 
              className="mt-6 text-amber-100/80 font-david tracking-widest text-lg md:text-xl font-bold text-center px-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {alt}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};