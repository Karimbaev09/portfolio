import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../../data/testimonials';
import { Sparkles, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { playSound } from '../../utils/sound';

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    playSound('click');
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    playSound('click');
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="relative py-24 px-4 md:px-8 max-w-5xl mx-auto">
      
      {/* HEADER */}
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/30 text-blue-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> CLIENT REVIEWS
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">
          TESTIMONIALS & <span className="text-gradient">RECOMMENDATIONS</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-400">
          What tech executives, lead architects, and founders say about collaborating with me.
        </p>
      </div>

      {/* CAROUSEL CARD CONTAINER */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden space-y-6 text-center md:text-left"
          >
            <Quote className="w-12 h-12 text-purple-500/30 mx-auto md:mx-0" />

            {/* Quote Text */}
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-sans italic">
              "{current.quote}"
            </p>

            {/* Rating Stars */}
            <div className="flex items-center justify-center md:justify-start gap-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Author Profile */}
            <div className="flex flex-col md:flex-row items-center gap-4 pt-4 border-t border-slate-800">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-purple-500 shadow-glow-purple"
              />
              <div>
                <h4 className="text-lg font-heading font-bold text-white">{current.name}</h4>
                <p className="text-xs font-mono text-cyan-400">{current.role} • {current.company}</p>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prevTestimonial}
            onMouseEnter={() => playSound('hover')}
            className="p-3 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {testimonialsData.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  playSound('click');
                  setCurrentIndex(i);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  currentIndex === i ? 'w-8 bg-cyan-400 shadow-glow-cyan' : 'bg-slate-800 hover:bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            onMouseEnter={() => playSound('hover')}
            className="p-3 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>

    </section>
  );
}
