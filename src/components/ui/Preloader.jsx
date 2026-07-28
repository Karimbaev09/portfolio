import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-950 text-white select-none"
        >
          {/* Animated Ambient Glow */}
          <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
          <div className="absolute w-80 h-80 bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />

          {/* Loader Core */}
          <div className="relative z-10 flex flex-col items-center space-y-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 via-blue-600 to-cyan-500 p-[2px] shadow-glow-purple"
            >
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-cyan-400 font-heading font-black text-xl">
                3D
              </div>
            </motion.div>

            <div className="text-center space-y-2">
              <h2 className="text-xl md:text-2xl font-bold font-heading tracking-wide">
                FULL STACK <span className="text-gradient">DEVELOPER</span>
              </h2>
              <p className="text-xs font-code text-slate-400">Initialising 3D Canvas & WebGL Shaders...</p>
            </div>

            {/* Progress Bar Container */}
            <div className="w-64 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>

            <div className="font-code text-cyan-400 text-sm font-semibold tracking-wider">
              {Math.min(progress, 100)}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
