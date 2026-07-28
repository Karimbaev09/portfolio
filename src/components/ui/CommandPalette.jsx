import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Code, LayoutGrid, Terminal, User, Mail, FileText, ArrowRight } from 'lucide-react';
import { projectsData } from '../../data/projects';
import { skillsData } from '../../data/skills';
import { playSound } from '../../utils/sound';

export function CommandPalette({ isOpen, onClose, onSelectProject }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (href) => {
    playSound('click');
    onClose();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProjects = projectsData.filter(p => 
    p.title.toLowerCase().includes(query.toLowerCase()) || 
    p.tech.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 md:pt-28 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-950/50 overflow-hidden z-10"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3.5 border-b border-slate-800">
            <Search className="w-5 h-5 text-cyan-400 mr-3" />
            <input
              type="text"
              autoFocus
              placeholder="Search sections, projects, or technical skills..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm font-sans"
            />
            <kbd className="px-2 py-1 text-[10px] font-mono bg-slate-800 text-slate-400 rounded border border-slate-700">ESC</kbd>
          </div>

          {/* Quick Section Shortcuts */}
          <div className="max-h-[380px] overflow-y-auto p-3 space-y-4">
            
            {/* Quick Navigation */}
            {!query && (
              <div>
                <div className="text-[11px] font-mono text-slate-400 px-3 py-1 font-semibold uppercase tracking-wider">Quick Navigation</div>
                <div className="space-y-1 mt-1">
                  {[
                    { label: 'Hero Landing', icon: Terminal, href: '#hero' },
                    { label: 'About & 3D Avatar', icon: User, href: '#about' },
                    { label: 'Technical Skills Matrix', icon: Code, href: '#skills' },
                    { label: 'Interactive Projects Showcase', icon: LayoutGrid, href: '#projects' },
                    { label: 'Contact Form', icon: Mail, href: '#contact' }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => navigateTo(item.href)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-purple-600/20 group transition-all"
                    >
                      <span className="flex items-center gap-2.5">
                        <item.icon className="w-4 h-4 text-cyan-400" /> {item.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Projects */}
            {filteredProjects.length > 0 && (
              <div>
                <div className="text-[11px] font-mono text-slate-400 px-3 py-1 font-semibold uppercase tracking-wider">Matching Projects</div>
                <div className="space-y-1 mt-1">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => {
                        onClose();
                        onSelectProject(project);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-blue-600/20 group transition-all text-left"
                    >
                      <div>
                        <div className="font-semibold text-white group-hover:text-cyan-300">{project.title}</div>
                        <div className="text-[11px] text-slate-400">{project.shortDesc}</div>
                      </div>
                      <span className="px-2 py-0.5 text-[10px] bg-slate-800 text-purple-300 rounded border border-purple-500/20">
                        View Modal
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Footer Info */}
          <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>Use ↑ ↓ to navigate</span>
            <span>Press ESC to dismiss</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
