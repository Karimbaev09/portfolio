import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../../data/experience';
import { Sparkles, Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { playSound } from '../../utils/sound';

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 md:px-8 max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> CAREER JOURNEY
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">
          WORK <span className="text-gradient">EXPERIENCE</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-400">
          Building mission-critical web applications for tech startups and enterprise software engineering labs.
        </p>
      </div>

      {/* TIMELINE CONTAINER */}
      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 space-y-12">
        {experienceData.map((exp, idx) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            onMouseEnter={() => playSound('hover')}
            className="relative pl-8 group"
          >
            {/* Timeline Node Ring */}
            <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-purple-500 group-hover:border-cyan-400 group-hover:scale-125 transition-all duration-300 shadow-glow-purple" />

            {/* Timeframe Tag on Desktop (Left Side) */}
            <div className="hidden md:block absolute -left-36 top-1 text-xs font-mono text-cyan-400 font-bold">
              {exp.period}
            </div>

            {/* Experience Card */}
            <div className="glass-card p-6 md:p-8 rounded-3xl space-y-4 border border-white/5 glass-card-hover">
              
              {/* Header Info */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-heading font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-semibold text-purple-400 mt-0.5">
                    <Briefcase className="w-4 h-4" /> {exp.company}
                  </div>
                </div>

                <div className="flex flex-col items-end text-xs font-mono text-slate-400 space-y-1">
                  <div className="md:hidden text-cyan-400 font-bold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {exp.period}
                  </div>
                  <div className="flex items-center gap-1 text-slate-500">
                    <MapPin className="w-3.5 h-3.5" /> {exp.location}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed">
                {exp.description}
              </p>

              {/* Key Achievements Bullet points */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Key Impact & Deliverables</div>
                {exp.achievements.map((achieve, aIdx) => (
                  <div key={aIdx} className="flex items-start gap-2.5 text-xs text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{achieve}</span>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-slate-900 text-slate-400 border border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
