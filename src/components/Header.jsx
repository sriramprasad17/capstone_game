import React, { useState, useEffect } from 'react';
import { Gamepad2, Layers, Cpu, BookOpen, ChevronRight } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#030712]/90 backdrop-blur-md border-b border-emerald-900/40 py-3 shadow-xl' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 p-0.5 shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#030712] rounded-[10px] flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-emerald-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase font-semibold block">CAPSTONE RESEARCH</span>
            <span className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-300 transition-colors">GameDev Progression</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="#pillars" className="hover:text-emerald-400 transition-colors">5 Core Pillars</a>
          <a href="#simulator" className="hover:text-emerald-400 transition-colors">Abstraction Tradeoff</a>
          <a href="#spectrum" className="hover:text-emerald-400 transition-colors">Progression Wall</a>
          <a href="#consequences" className="hover:text-emerald-400 transition-colors">Consequences</a>
          <a href="#recommendations" className="hover:text-emerald-400 transition-colors">Solutions</a>
        </nav>

        <a 
          href="#simulator" 
          className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all"
        >
          <span>Explore Matrix</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
}
