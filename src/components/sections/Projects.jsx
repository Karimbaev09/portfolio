import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../../data/projects';
import { Sparkles, ExternalLink, Eye, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import { playSound } from '../../utils/sound';

export function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'React + Vite', 'Utility Apps', '3D Showcase'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* SECTION HEADER */}
      <div className="text-center mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> PORTFOLIO SHOWCASE
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">
          FEATURED <span className="text-gradient">PROJECTS</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-400">
          A collection of projects showcasing my expertise in modern React, Vite, Tailwind CSS, and web APIs.
        </p>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              playSound('click');
              setFilter(cat);
            }}
            onMouseEnter={() => playSound('hover')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold font-mono transition-all duration-300 ${
              filter === cat
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-glow-purple scale-105'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5 hover:border-purple-500/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PROJECTS GRID */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 group flex flex-col justify-between glass-card-hover"
            >
              <div>
                {/* PROJECT IMAGE PREVIEW CONTAINER */}
                <div className="relative h-64 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 text-[11px] font-mono font-semibold rounded-full bg-slate-950/80 text-cyan-300 backdrop-blur-md border border-cyan-500/30 shadow-lg">
                    {project.badge}
                  </span>

                  {/* Inspect Details Hover Button */}
                  <button
                    onClick={() => {
                      playSound('modal');
                      onSelectProject(project);
                    }}
                    onMouseEnter={() => playSound('hover')}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/70 backdrop-blur-xs"
                  >
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 text-slate-950 font-bold text-xs shadow-glow-cyan transform translate-y-3 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-4 h-4" /> Inspect Project Specs
                    </span>
                  </button>
                </div>

                {/* CARD BODY CONTENT */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3
                      onClick={() => {
                        playSound('modal');
                        onSelectProject(project);
                      }}
                      className="text-xl font-heading font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                    {project.shortDesc}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* CARD FOOTER ACTIONS */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-4">
                <button
                  onClick={() => {
                    playSound('modal');
                    onSelectProject(project);
                  }}
                  onMouseEnter={() => playSound('hover')}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold group/btn"
                >
                  <span>View Full Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>

                <div className="flex items-center gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => playSound('hover')}
                    className="p-2.5 rounded-xl bg-slate-800/90 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-all flex items-center gap-1.5 text-xs font-mono"
                    title="View GitHub Code"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Code</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => playSound('hover')}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-xs transition-all shadow-glow-purple flex items-center gap-1.5"
                    title="Visit Live App"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}
