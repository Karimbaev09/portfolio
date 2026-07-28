import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Star, CheckCircle, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { playSound } from '../../utils/sound';

export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            playSound('click');
            onClose();
          }}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-lg"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-purple-500/30 rounded-3xl shadow-2xl overflow-y-auto z-10 custom-scrollbar"
        >
          {/* Close Action Button */}
          <button
            onClick={() => {
              playSound('click');
              onClose();
            }}
            className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-white border border-white/10 hover:border-cyan-400 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Banner Image */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden">
            <img
              src={project.images[0]}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-purple-600/80 text-white backdrop-blur-md mb-2 border border-purple-400/30">
                {project.category}
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-black text-white">{project.title}</h2>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 md:p-8 space-y-6">
            
            {/* Short & Detailed Description */}
            <div className="space-y-3">
              <p className="text-lg font-medium text-slate-200">{project.shortDesc}</p>
              <p className="text-sm leading-relaxed text-slate-400">{project.fullDesc}</p>
            </div>

            {/* Key Performance Stats */}
            {project.stats && (
              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-950/60 border border-white/5">
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">GitHub Stars</div>
                  <div className="text-lg font-bold text-cyan-400 font-heading flex items-center justify-center gap-1">
                    <Star className="w-4 h-4 fill-cyan-400 text-cyan-400" /> {project.stats.stars}
                  </div>
                </div>
                <div className="text-center border-x border-slate-800">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">User Rating</div>
                  <div className="text-lg font-bold text-purple-400 font-heading">{project.stats.rating}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">Active Users</div>
                  <div className="text-lg font-bold text-blue-400 font-heading">{project.stats.users}</div>
                </div>
              </div>
            )}

            {/* Architecture Highlights & Features */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> Key Features & Architecture
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/40 border border-white/5 text-xs text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Badges */}
            <div className="space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Technologies Used</div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-800 text-slate-300 border border-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Link Buttons */}
            <div className="pt-4 flex flex-wrap gap-4 border-t border-slate-800">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => playSound('hover')}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-sm transition-all shadow-glow-purple"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo Preview
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => playSound('hover')}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700"
              >
                <GithubIcon className="w-4 h-4" /> View GitHub Repository
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
