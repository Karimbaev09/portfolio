import React, { useState } from 'react';
import { Preloader } from './components/ui/Preloader';
import { CursorFollower } from './components/ui/CursorFollower';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { CommandPalette } from './components/ui/CommandPalette';
import { ProjectModal } from './components/ui/ProjectModal';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Initialize Lenis Smooth Scroll
  useLenis();

  return (
    <div className="relative min-h-screen bg-bgDark text-gray-100 font-sans selection:bg-purple-600 selection:text-white overflow-x-hidden">
      
      {/* 1. Cinematic Preloader */}
      <Preloader onComplete={() => setLoadingComplete(true)} />

      {/* 2. Interactive Custom Cursor */}
      <CursorFollower />

      {/* 3. Main Web Application Layout */}
      {loadingComplete && (
        <>
          <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects onSelectProject={(project) => setSelectedProject(project)} />
            <Experience />
            <Testimonials />
            <Contact />
          </main>

          <Footer />

          {/* 4. Command Palette Modal (Cmd+K / Ctrl+K) */}
          <CommandPalette
            isOpen={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          {/* 5. Project Detail Modal */}
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </>
      )}

    </div>
  );
}
