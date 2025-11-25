
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { PhotoCameo } from './components/PhotoCameo';
import { Polaroid } from './components/Polaroid';
import { Candle } from './components/Candle';
import { MusicPlayer } from './components/MusicPlayer';
import { FloatingParticles } from './components/FloatingParticles';
import { GoldenEnvelope } from './components/GoldenEnvelope';
import { Heart, Sparkles, Star } from 'lucide-react';

// DIRECT STRING PATHS
// These assume the images are in the root directory (public folder or same level as index.html depending on build)
const MAN_PHOTO = "./IMG_9145.jpeg";
const WOMAN_PHOTO = "./IMG_1348.jpeg";

const App: React.FC = () => {
  const [stage, setStage] = useState<'intro' | 'opening' | 'reading' | 'proposal'>('intro');
  const [isCelebration, setIsCelebration] = useState(false);
  const scrollRef = useRef(null);
  
  // Parallax effects
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { scrollYProgress } = useScroll({ target: scrollRef });

  const handleOpenEnvelope = () => {
    setStage('opening');
    setTimeout(() => {
      setStage('reading');
    }, 1500);
  };

  const handleYesClick = () => {
    setIsCelebration(true);
    // Trigger vibration on mobile if supported
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  };

  const TypewriterBlock: React.FC<{ children: React.ReactNode, delay?: number }> = ({ children, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className="mb-8 md:mb-12 relative z-10"
    >
      {children}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-stone-900 text-stone-800 font-david overflow-x-hidden selection:bg-amber-300 selection:text-stone-900" ref={scrollRef}>
      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-[#3a2d26] to-stone-900"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        {/* Golden Hour Light Leak */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-amber-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse"></div>
        <FloatingParticles />
      </div>

      <MusicPlayer />

      {/* STAGE 1 & 2: INTRO AND ENVELOPE */}
      <AnimatePresence>
        {stage !== 'reading' && stage !== 'proposal' && (
          <motion.div 
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4"
            exit={{ opacity: 0, y: -100, transition: { duration: 1 } }}
          >
             <GoldenEnvelope isOpened={stage === 'opening'} onOpen={handleOpenEnvelope} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* STAGE 3: THE LETTER */}
      {stage === 'reading' && (
        <motion.main 
          className="relative z-10 w-full max-w-4xl mx-auto pt-20 pb-40 px-4 md:px-8 perspective-1000"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* 3D Background Elements for Depth */}
          <div className="absolute top-40 -left-20 w-72 h-72 bg-amber-600/10 rounded-full blur-[80px] animate-pulse pointer-events-none mix-blend-screen" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-rose-900/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

          {/* Paper Container with Floating Effect */}
          <motion.div 
            className="relative bg-[#fdfbf7] shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-sm p-6 md:p-20 min-h-screen texture-paper border-y-8 border-double border-amber-900/10"
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          >
            {/* Lace Decor */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-[url('https://www.transparenttextures.com/patterns/black-lace.png')] opacity-5 mix-blend-multiply pointer-events-none"></div>

            {/* Header */}
            <header className="text-center mb-16 md:mb-24 relative">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1 }}
                className="inline-block border-b-2 border-amber-400/50 pb-4"
              >
                <p className="font-david text-stone-500 tracking-[0.2em] text-sm md:text-base mb-2">28.11.2025 • ז' בכסלו תשפ"ו</p>
                <h1 className="font-dancing text-6xl md:text-8xl text-stone-800 drop-shadow-sm">אבישג שלי</h1>
              </motion.div>
            </header>

            {/* Content with Photos Mixed In */}
            <div className="text-xl md:text-2xl leading-relaxed md:leading-loose text-right dir-rtl font-assistant font-light text-stone-700 space-y-8">
              
              <TypewriterBlock>
                <p>יש רגעים בחיים שהקדוש ברוך הוא לוחש לאדם בשקט, כמעט בלי מילים.</p>
                <p>ויש רגעים שהלחש הופך לקריאה ברורה וחזקה שאין להתעלם ממנה.</p>
                <p className="font-bold text-stone-900 mt-2">הרגע הזה, כאן על המרפסת מול ים המלח, כשאור גולש עלינו, הוא בדיוק אחד מהם.</p>
              </TypewriterBlock>

              {/* Man Photo - Circular Cameo */}
              <div className="my-12 flex justify-center">
                 <PhotoCameo src={MAN_PHOTO} alt="הרגע שלנו" type="man" className="scale-110" />
              </div>

              <TypewriterBlock delay={0.2}>
                <p>כבר לפני שבע שנים, כשהלבבות שלנו היו פחות בשלים ויותר מבולבלים, משהו בי - ואני חושב שגם בך - כבר ידע שאנחנו סיפור שלא נגמר.</p>
                <p>הפגישות החודשיות, השיחות, הידידות שחזרה אחרי כל הפסקה ארוכה...</p>
                <p>הן לא היו סתם “ידידות”. הן חוט דק, עדין ומדויק שהקב״ה קשר בינינו לאט. <span className="text-amber-700 font-bold">עד שהגיעה השעה הנכונה.</span></p>
              </TypewriterBlock>

              <div className="relative py-8">
                 <div className="absolute left-0 top-1/2 w-1/3 h-[1px] bg-stone-300"></div>
                 <div className="absolute right-0 top-1/2 w-1/3 h-[1px] bg-stone-300"></div>
                 <Heart className="w-6 h-6 text-amber-400 mx-auto fill-amber-100" />
              </div>

              <TypewriterBlock delay={0.3}>
                <p>ואז, יום אחד, בתוך רכב פשוט, רגע לפני שטסתי לארצות הברית, אמרתי לך סוף‑סוף את האמת שלי.</p>
                <p>היום אני יודע שזו הייתה הנקודה שבה הלב שלך התחיל להבין מה באמת יש לו בידיים.</p>
                <p className="font-dancing text-3xl mt-4 text-stone-800">ושם… שם נולד החיבור שלנו מחדש.</p>
              </TypewriterBlock>

              {/* Woman Photo - Floating Polaroid Right */}
              <div className="flex justify-end pr-4 md:pr-12 my-8">
                 <Polaroid 
                    src={WOMAN_PHOTO} 
                    alt="החיוך שלך" 
                    caption="האור שלי" 
                    rotate={3} 
                    className="w-48 md:w-64"
                 />
              </div>

              <TypewriterBlock>
                <p>מאז שחזרתי - והחלטנו שאנחנו מנסים שוב - הכול פשוט עובד.</p>
                <p>אני מרגיש את זה בכל נשימה. הדינמיקה, השקט, האהבה, האמון, הדרך…</p>
                <p>זה מרגיש כמו תשובה שהעולם המתין שנבקש.</p>
              </TypewriterBlock>

              <TypewriterBlock>
                <p className="text-2xl font-bold mb-2">ואת…</p>
                <p>האישה הכי חזקה, הכי עמוקה, הכי יפה שראיתי.</p>
                <p>את אומרת את מה שאת חושבת, נוגעת באמת ומתמסרת אליי בכל הלב.</p>
                <p>את סומכת עליי בצורה שעושה אותי גבר טוב יותר, מאמין יותר ויציב יותר.</p>
              </TypewriterBlock>

              {/* B&W Photo - Artistic Left */}
              <div className="flex justify-start pl-4 md:pl-12 my-8">
                 <Polaroid 
                    src={WOMAN_PHOTO} 
                    alt="יופי עוצר נשימה" 
                    caption="מושלמת. פשוט ככה." 
                    rotate={-2} 
                    filter="grayscale(100%) contrast(110%)"
                    className="w-48 md:w-64"
                 />
              </div>

              <TypewriterBlock>
                 <p>ואני אומר את זה גם כשיש לך פוני… ואולי במיוחד כשיש לך פוני. 😉</p>
                 <p>מי היה מאמין שפוני קטן יכול לגרום לי לחיות על הקצה בכל פעם מחדש?</p>
                 <p>אבל תכל׳ס - גם עם וגם בלי, את מושלמת. והתפקיד שלי הוא רק לצחוק על זה פה ושם.</p>
              </TypewriterBlock>

              <TypewriterBlock>
                <p>אבישג, למצוא אישה שנותנת לך ביטחון זה נדיר.</p>
                <p>אבל למצוא אישה שנותנת לך ביטחון וגם מגדילה אותך, מכוונת אותך, ומאמינה בך גם כשאתה עוד לומד להאמין בעצמך — <span className="font-bold border-b border-amber-300">זה כבר נס.</span></p>
              </TypewriterBlock>

              <div className="bg-amber-50/50 p-6 md:p-8 rounded-sm border border-amber-100 my-12 shadow-inner">
                <p className="font-dancing text-3xl md:text-4xl text-center leading-relaxed text-amber-900/80">
                  "אני רואה איתך בית מלא אור.<br/>
                  ילדים שמחים, אוהבים, מחייכים.<br/>
                  ערכים, חיבורים, קודש לצד שמחה וצחוק,<br/>
                  וקרבה שלא מתערערת לעולם."
                </p>
              </div>
            </div>

            {/* INTERACTIVE MEMORY TABLE SECTION */}
            <div className="mt-20 mb-20 relative">
               <h3 className="text-center font-amatic text-4xl text-stone-400 mb-8 tracking-wider">
                 <Sparkles className="inline-block w-6 h-6 mx-2" />
                 זיכרונות על השולחן (געי והזיזי)
               </h3>
               
               <div className="relative h-[500px] w-full bg-stone-200/50 rounded-lg border-4 border-stone-300 shadow-inner overflow-hidden flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
                  {/* Scattered Draggable Polaroids */}
                  <Polaroid 
                    src={MAN_PHOTO} 
                    alt="אני ואת" 
                    caption="רגע של שקט" 
                    isDraggable 
                    x={-50} 
                    rotate={-10} 
                    className="absolute w-48 md:w-56"
                    delay={0}
                  />
                  <Polaroid 
                    src={WOMAN_PHOTO} 
                    alt="היופי שלך" 
                    caption="אין עוד אחת כמוך" 
                    isDraggable 
                    x={50} 
                    y={20}
                    rotate={15} 
                    className="absolute w-48 md:w-56"
                    delay={0.2}
                  />
                   <Polaroid 
                    src={WOMAN_PHOTO} 
                    alt="אומנות" 
                    caption="נשמה שלי" 
                    filter="sepia(60%)"
                    isDraggable 
                    x={-20} 
                    y={-80}
                    rotate={5} 
                    className="absolute w-40 md:w-48"
                    delay={0.4}
                  />
                  
                  <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                    <p className="text-stone-400 font-david text-sm bg-white/80 inline-block px-3 py-1 rounded-full shadow-sm">ניתן לגרור את התמונות</p>
                  </div>
               </div>
            </div>

            {/* THE PROPOSAL */}
            <div className="text-center mt-32 mb-16 relative">
              <Candle x={10} y={0} size="md" />
              <Candle x={90} y={0} size="md" />
              
              <TypewriterBlock>
                <p className="text-3xl mb-4">אז אבישג שלי,</p>
                <p className="text-2xl">היום אני שואל אותך בקול הכי כנה שיש לי:</p>
              </TypewriterBlock>

              <motion.div 
                className="mt-16 relative inline-block"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", duration: 1.5, bounce: 0.5 }}
              >
                 {/* Glowing Aura */}
                 <div className="absolute inset-0 bg-amber-200 blur-[60px] opacity-40 animate-pulse"></div>
                 
                 <h2 className="relative font-dancing text-7xl md:text-9xl text-stone-900 drop-shadow-lg z-10 py-4 px-8">
                   האם תתחתני איתי?
                 </h2>
                 
                 <motion.div 
                   className="mt-8 flex justify-center space-x-4 rtl:space-x-reverse"
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   transition={{ delay: 2 }}
                 >
                   <button 
                      className="px-14 py-4 bg-stone-900 text-amber-50 font-david text-2xl rounded-sm hover:bg-stone-800 transition-all shadow-xl border border-amber-500/30 hover:scale-105 active:scale-95"
                      onClick={handleYesClick}
                   >
                     כן!
                   </button>
                 </motion.div>
              </motion.div>
            </div>

          </motion.div>
        </motion.main>
      )}

      {/* CELEBRATION OVERLAY */}
      <AnimatePresence>
        {isCelebration && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
             {/* Background Effects */}
             <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-black"></div>
             <FloatingParticles />
             
             {/* Main Content */}
             <motion.div 
               className="text-center relative z-10 px-4"
               initial={{ scale: 0.5, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               transition={{ duration: 1, type: "spring" }}
             >
               <motion.div
                 animate={{ scale: [1, 1.2, 1] }}
                 transition={{ repeat: Infinity, duration: 2 }}
               >
                 <Heart className="w-24 h-24 text-red-500 fill-red-500 mx-auto mb-8 drop-shadow-[0_0_30px_rgba(220,38,38,0.6)]" />
               </motion.div>
               
               <h1 className="font-dancing text-6xl md:text-9xl text-amber-100 mb-6 drop-shadow-lg">
                 היא אמרה כן!
               </h1>
               <p className="font-david text-2xl md:text-4xl text-amber-200/80 tracking-widest">
                 28.11.2025 • הרגע שלנו לנצח
               </p>
             </motion.div>

             {/* Falling Stars / Confetti (Simplified) */}
             {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-amber-300"
                  initial={{ y: -100, x: Math.random() * window.innerWidth, opacity: 1, rotate: 0 }}
                  animate={{ y: window.innerHeight + 100, rotate: 360 }}
                  transition={{ duration: Math.random() * 2 + 2, repeat: Infinity, delay: Math.random() * 2 }}
                >
                  <Star className="w-4 h-4 fill-amber-300" />
                </motion.div>
             ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
