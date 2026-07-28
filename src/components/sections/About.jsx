import React from 'react';
import { motion } from 'framer-motion';
import { AvatarCanvas } from '../3d/AvatarCanvas';
import { statsData } from '../../data/skills';
import { Sparkles, Code2, Zap, ShieldCheck } from 'lucide-react';
import { playSound } from '../../utils/sound';

export function About() {
  return (
    <section id="about" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* SECTION HEADER */}
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> ABOUT ME
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">
          SAIDOLIM <span className="text-gradient">KARIMBAYEV</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-400">
          Frontend Developer interning at Mars IT School in Yunusobod, Tashkent. Building fast, clean, responsive interfaces.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* PROFILE PHOTO & 3D AVATAR CANVAS COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="glass-card rounded-3xl p-4 border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/10 via-blue-600/10 to-transparent pointer-events-none" />
            
            {/* Real Profile Image + 3D Hologram Avatar */}
            <div className="relative flex flex-col items-center">
              <div className="relative w-40 h-40 mt-4 rounded-full overflow-hidden border-2 border-cyan-400 shadow-glow-cyan">
                <img
                  src="/profile.jpg"
                  alt="Saidolim Karimbayev"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* R3F 3D Avatar Orbit */}
              <AvatarCanvas />
            </div>

            <div className="p-4 text-center">
              <h3 className="text-lg font-heading font-bold text-white">Saidolim Karimbayev</h3>
              <p className="text-xs font-mono text-cyan-400">Frontend Developer • Mars IT School Intern</p>
              <p className="text-[11px] font-mono text-slate-400 mt-1">Yunusobod, Tashkent, Uzbekistan</p>
            </div>
          </div>
        </motion.div>

        {/* BIO & PRINCIPLES COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="glass-card p-6 md:p-8 rounded-3xl space-y-4">
            <h3 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-purple-400" /> Building Interfaces That Feel Alive
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              I taught myself to code by building things, breaking them, and rebuilding them properly the second time. My focus is <strong className="text-cyan-400 font-semibold">React, Vite, and Tailwind + DaisyUI</strong> — I like the fast feedback loop, and how quickly an idea turns into something clickable.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              I studied frontend development at <strong className="text-purple-300">Mars IT School</strong> in Yunusobod, Tashkent, and I am currently interning there, building real web applications alongside my studies. I care about clean markup and interfaces that don't make people think twice.
            </p>
          </div>

          {/* ENGINEERING PRINCIPLES CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onMouseEnter={() => playSound('hover')}
              className="glass-card p-5 rounded-2xl glass-card-hover"
            >
              <Zap className="w-6 h-6 text-cyan-400 mb-2" />
              <h4 className="text-sm font-bold text-white font-heading">Clean & Performant Code</h4>
              <p className="text-xs text-slate-400 mt-1">Fast render loops, responsive layout grids, and lightweight bundle delivery.</p>
            </div>

            <div
              onMouseEnter={() => playSound('hover')}
              className="glass-card p-5 rounded-2xl glass-card-hover"
            >
              <ShieldCheck className="w-6 h-6 text-purple-400 mb-2" />
              <h4 className="text-sm font-bold text-white font-heading">Modern React Ecosystem</h4>
              <p className="text-xs text-slate-400 mt-1">Mastery of hooks, custom state persistence, Tailwind styling, and DaisyUI components.</p>
            </div>
          </div>

        </motion.div>

      </div>

      {/* STATISTICAL COUNTER GRID */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {statsData.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            onMouseEnter={() => playSound('hover')}
            className="glass-card p-6 rounded-2xl text-center glass-card-hover border border-white/5"
          >
            <div className={`text-3xl md:text-4xl font-heading font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
              {stat.value}
            </div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
