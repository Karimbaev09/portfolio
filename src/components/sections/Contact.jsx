import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Send, Mail, MapPin, MessageSquare, CheckCircle2, Copy } from 'lucide-react';
import { GithubIcon, TelegramIcon } from '../ui/SocialIcons';
import { playSound } from '../../utils/sound';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "karimbaevsaidolim@gmail.com";

  const handleCopyEmail = () => {
    playSound('click');
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playSound('success');
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7c3aed', '#3b82f6', '#06b6d4', '#ec4899']
      });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div className="text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> GET IN TOUCH
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-black text-white">
          WANT TO WORK TOGETHER OR <span className="text-gradient">SAY HI?</span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-400">
          I'm open to junior frontend roles, freelance work, and anything that helps me keep building. Reach out — I usually reply fast!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* CONTACT INFO & SOCIAL CARDS */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="glass-card p-6 md:p-8 rounded-3xl space-y-6 border border-white/10">
            <h3 className="text-xl font-heading font-bold text-white">Contact Details</h3>
            
            <div className="space-y-4">
              
              {/* Email Card with Copy Action */}
              <div className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-slate-300">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2.5 rounded-xl bg-purple-900/60 text-purple-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[10px] font-mono text-slate-500 uppercase">Email Address</div>
                    <a href={`mailto:${email}`} className="text-xs sm:text-sm font-semibold hover:text-cyan-400 transition-colors truncate block">
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  title="Copy email to clipboard"
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-slate-700 transition-colors shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-3 rounded-2xl bg-blue-950/40 border border-blue-500/30 text-slate-300">
                <div className="p-2.5 rounded-xl bg-blue-900/60 text-blue-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Location</div>
                  <div className="text-xs sm:text-sm font-semibold">Yunusobod, Tashkent, Uzbekistan</div>
                </div>
              </div>

              {/* Telegram Card */}
              <a
                href="https://t.me/Karimbaev09"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-slate-300 hover:border-cyan-400 transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-cyan-900/60 text-cyan-300 shrink-0 group-hover:scale-110 transition-transform">
                  <TelegramIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Telegram Direct</div>
                  <div className="text-xs sm:text-sm font-semibold group-hover:text-cyan-400 transition-colors">t.me/Karimbaev09</div>
                </div>
              </a>

            </div>

            {copied && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 p-2.5 rounded-xl text-center"
              >
                ✓ Copied {email} to clipboard!
              </motion.div>
            )}

          </div>

          <div className="glass-card p-6 rounded-3xl space-y-2 border border-white/5">
            <h4 className="text-sm font-heading font-bold text-white">Fast Response Guaranteed</h4>
            <p className="text-xs text-slate-400">Usually responding within a few hours on Telegram or email.</p>
          </div>
        </motion.div>

        {/* GLASS CONTACT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 relative">
            
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-heading font-bold text-white">Message Sent Successfully!</h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Thank you for reaching out, Saidolim will get back to you as soon as possible.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-semibold text-xs border border-slate-700 hover:bg-slate-700 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-purple-500 focus:outline-none text-sm text-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-purple-500 focus:outline-none text-sm text-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">Subject</label>
                  <input
                    type="text"
                    placeholder="Project Inquiry / Junior Frontend Role"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-purple-500 focus:outline-none text-sm text-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">Your Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project, team, or idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-purple-500 focus:outline-none text-sm text-white transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  onMouseEnter={() => playSound('hover')}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-heading font-bold text-sm shadow-glow-purple transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.01]"
                >
                  {loading ? (
                    <span className="animate-spin font-mono text-xs">Sending...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Message
                    </>
                  )}
                </button>

              </form>
            )}

          </div>
        </motion.div>

      </div>

    </section>
  );
}
