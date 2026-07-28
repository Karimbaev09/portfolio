import React, { useState, useEffect } from 'react';
import { ArrowUp, Code2, Globe } from 'lucide-react';
import { GithubIcon, TelegramIcon } from '../ui/SocialIcons';
import { playSound } from '../../utils/sound';

export function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-800/80 bg-slate-950/90 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* BRAND & TIME */}
        <div className="flex flex-col items-center md:items-start space-y-2 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px]">
              <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center text-cyan-400">
                <Code2 className="w-4 h-4" />
              </div>
            </div>
            <span className="font-heading font-black text-white text-base tracking-wider">
              SAIDOLIM <span className="text-gradient">KARIMBAYEV</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 font-mono flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" /> Local Time: <span className="text-slate-300 font-semibold">{time || '14:45:00'} in Tashkent</span>
          </p>
        </div>

        {/* SOCIAL LINKS */}
        <div className="flex items-center gap-3">
          {[
            { icon: GithubIcon, href: 'https://github.com/Karimbaev09', label: 'GitHub' },
            { icon: TelegramIcon, href: 'https://t.me/Karimbaev09', label: 'Telegram' },
          ].map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => playSound('hover')}
                className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-cyan-400 border border-white/5 hover:border-cyan-500/30 transition-all hover:scale-110"
                title={social.label}
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </div>

        {/* COPYRIGHT & BACK TO TOP */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} Saidolim Karimbayev. Built with React & Three.js
          </span>

          <button
            onClick={scrollToTop}
            onMouseEnter={() => playSound('hover')}
            className="p-3 rounded-2xl bg-purple-600/80 hover:bg-purple-500 text-white border border-purple-400/30 transition-all shadow-glow-purple hover:scale-110"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
