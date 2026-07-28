import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/skills';
import { Sparkles, Code2, Server, Wrench, Layers } from 'lucide-react';
import { playSound } from '../../utils/sound';

const categories = [
  { id: 'all', label: 'All Tech Stack', icon: Layers },
  { id: 'frontend', label: 'Frontend & 3D', icon: Code2 },
  { id: 'backend', label: 'Backend & DB', icon: Server },
  { id: 'tools', label: 'Tools & DevOps', icon: Wrench },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const getSkills = () => {
    if (activeTab === 'all') {
      return [...skillsData.frontend, ...skillsData.backend, ...skillsData.tools];
    }
    return skillsData[activeTab] || [];
  };

  return (
    <section id="skills" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div className="text-center mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/30 text-blue-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> TECH MATRIX
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">
          SKILLS & <span className="text-gradient">CAPABILITIES</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-400">
          Crafting digital products with modern technologies, frameworks, 3D graphics, and cloud architecture.
        </p>
      </div>

      {/* CATEGORY FILTER TABS */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                playSound('click');
                setActiveTab(cat.id);
              }}
              onMouseEnter={() => playSound('hover')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold font-mono transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-glow-purple scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5 hover:border-purple-500/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* SKILLS CARDS GRID */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
      >
        <AnimatePresence>
          {getSkills().map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onMouseEnter={() => playSound('hover')}
              className="glass-card p-5 rounded-2xl glass-card-hover border border-white/5 relative group flex flex-col justify-between"
            >
              <div>
                {/* Skill Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/20">
                    {skill.level}%
                  </span>
                </div>

                {/* Skill Description */}
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {skill.description}
                </p>
              </div>

              {/* Glowing Progress Bar */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
                />
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}
