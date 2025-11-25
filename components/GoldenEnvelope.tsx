import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface EnvelopeProps {
  isOpened: boolean;
  onOpen: () => void;
}

export const GoldenEnvelope: React.FC<EnvelopeProps> = ({ isOpened, onOpen }) => {
  return (
    <div className="perspective-1000 w-full max-w-[340px] h-[240px] relative cursor-pointer group" onClick={onOpen}>
      <motion.div 
        className="w-full h-full relative preserve-3d"
        animate={isOpened ? { y: 200, opacity: 0, pointerEvents: 'none' } : { y: 0, opacity: 1 }}
        transition={{ 
          duration: 1, 
          ease: "easeInOut", 
          delay: 1 // Wait for the flap to open completely before moving away
        }}
      >
        {/* Envelope Body (Back) */}
        <div className="absolute inset-0 bg-[#f5e6d3] rounded-sm shadow-2xl border border-[#e6d0b3]"></div>

        {/* Letter Inside (Preview) */}
        <div className="absolute top-2 left-2 right-2 bottom-2 bg-white shadow-sm rounded-sm"></div>

        {/* Side Flaps */}
        <div className="absolute inset-0 overflow-hidden rounded-sm z-10">
          <div className="absolute top-0 left-0 w-0 h-0 border-l-[170px] border-l-[#fdfbf7] border-b-[120px] border-b-transparent border-t-[120px] border-t-transparent shadow-sm"></div>
          <div className="absolute top-0 right-0 w-0 h-0 border-r-[170px] border-r-[#fdfbf7] border-b-[120px] border-b-transparent border-t-[120px] border-t-transparent shadow-sm"></div>
        </div>
        
        {/* Bottom Flap */}
        <div className="absolute bottom-0 left-0 right-0 h-[130px] z-20">
           <div className="w-0 h-0 border-l-[170px] border-l-transparent border-r-[170px] border-r-transparent border-b-[130px] border-b-[#fcfaf5] drop-shadow-md"></div>
        </div>

        {/* Top Flap (The one that moves) */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-[140px] z-30 origin-top preserve-3d"
          initial={{ rotateX: 0 }}
          animate={isOpened ? { rotateX: 180, zIndex: 0 } : { rotateX: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
           <div className="w-0 h-0 border-l-[170px] border-l-transparent border-r-[170px] border-r-transparent border-t-[140px] border-t-[#f2e2ce] drop-shadow-md backface-hidden">
             {/* Wax Seal */}
             <motion.div 
               className="absolute -top-[80px] -left-[30px] w-[60px] h-[60px] bg-red-900 rounded-full flex items-center justify-center shadow-lg border-2 border-red-800/50"
               animate={isOpened ? { opacity: 0, scale: 1.2 } : { opacity: 1 }}
               transition={{ duration: 0.3 }}
             >
               <div className="w-[50px] h-[50px] border border-red-950/30 rounded-full flex items-center justify-center">
                 <Heart className="w-6 h-6 text-red-950/60 fill-red-900" />
               </div>
             </motion.div>
           </div>
        </motion.div>
        
        {/* Prompt Text */}
        {!isOpened && (
          <motion.div 
            className="absolute -bottom-16 left-0 right-0 text-center z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="font-david text-amber-100/80 tracking-[0.2em] text-sm animate-pulse">לחצי כדי לפתוח</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};