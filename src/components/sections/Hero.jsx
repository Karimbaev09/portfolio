import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { FloatingLaptop } from '../3d/FloatingLaptop';
import { GeometricFloating } from '../3d/GeometricFloating';
import { BackgroundParticles } from '../3d/BackgroundParticles';
import { useMousePosition } from '../../hooks/useMousePosition';
import { playSound } from '../../utils/sound';

const roles = [
  "Frontend Developer",
  "React & Vite Specialist",
  "Tailwind & DaisyUI Designer",
  "UI/UX Web Creator"
];

export function Hero() {
  const { normalizedX, normalizedY } = useMousePosition();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect loop
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentRole) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      
      {/* BACKGROUND 3D CANVAS */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#3b82f6" />
          <pointLight position={[-10, -10, -5]} intensity={1.2} color="#7c3aed" />
          <spotLight position={[0, 5, 5]} intensity={1} color="#06b6d4" />
          
          <FloatingLaptop mouseX={normalizedX} mouseY={normalizedY} />
          <GeometricFloating mouseX={normalizedX} mouseY={normalizedY} />
          <BackgroundParticles count={300} />
        </Canvas>
      </div>

      {/* OVERLAY GRADIENT GLOWS */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none" />

      {/* CONTENT FOREGROUND */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
        
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-6 backdrop-blur-md shadow-glow-cyan"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Available for Junior Roles & Freelance Opportunities</span>
        </motion.div>

        {/* Main Name Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-8xl font-heading font-black tracking-tight text-white mb-4"
        >
          SAIDOLIM <span className="text-gradient">KARIMBAYEV</span>
        </motion.h1>

        {/* Animated Typewriter Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-slate-300 mb-6 h-10 flex items-center gap-2"
        >
          <Terminal className="w-6 h-6 text-cyan-400" />
          <span>{displayText}</span>
          <span className="w-0.5 h-6 bg-cyan-400 animate-pulse" />
        </motion.div>

        {/* Bio Pitch */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl text-sm md:text-base text-slate-400 leading-relaxed mb-10 backdrop-blur-sm"
        >
          Frontend developer working with JavaScript, HTML/CSS, React, Vite, and Tailwind + DaisyUI. Interning at Mars IT School in Yunusobod, Tashkent. Turning ideas and designs into interfaces that feel quick, readable, and alive.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              playSound('click');
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            onMouseEnter={() => playSound('hover')}
            className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-semibold text-sm shadow-glow-purple transition-all duration-300 hover:scale-105"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={() => playSound('click')}
            onMouseEnter={() => playSound('hover')}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 backdrop-blur-md"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Download Resume</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
