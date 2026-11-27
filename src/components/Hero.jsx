import React from 'react';
import { projectDetails } from '../data/researchData';
import { Sparkles, Layers, ArrowDown, Code2, ShieldAlert } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Emerald & Cyan Glow background effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-emerald-600/25 via-teal-600/20 to-cyan-600/25 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold mb-6 shadow-sm shadow-emerald-500/10">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>CAPSTONE PROJECT RESEARCH ANALYSIS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            Beginner Game Development Framework <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Learning Progression Analysis
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed font-light mb-10 max-w-3xl mx-auto border-l-2 border-emerald-500/60 pl-4 text-left sm:text-center sm:pl-0 sm:border-l-0">
            "{projectDetails.abstract}"
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="#pillars"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-black font-extrabold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all"
            >
              <Layers className="w-4 h-4" />
              <span>Explore 5 Core Pillars</span>
            </a>
            <a
              href="#simulator"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-slate-200 font-semibold text-sm hover:border-emerald-500/50 hover:text-emerald-300 transition-all"
            >
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Test Abstraction Simulator</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl glass-card border border-emerald-900/40">
            <div className="p-3 text-center">
              <span className="text-xs uppercase font-mono text-slate-400 block mb-1">Simultaneous Pillars</span>
              <span className="text-2xl sm:text-3xl font-bold text-emerald-400">5 Domains</span>
              <p className="text-[11px] text-slate-400 mt-1">Graphics, Input, Audio, Physics, Design</p>
            </div>
            <div className="p-3 text-center border-l border-slate-800">
              <span className="text-xs uppercase font-mono text-slate-400 block mb-1">Framework Trap</span>
              <span className="text-2xl sm:text-3xl font-bold text-amber-400">The Wall</span>
              <p className="text-[11px] text-slate-400 mt-1">Stagnation after first shipped game</p>
            </div>
            <div className="p-3 text-center border-l border-slate-800">
              <span className="text-xs uppercase font-mono text-slate-400 block mb-1">Core Consequence</span>
              <span className="text-2xl sm:text-3xl font-bold text-rose-400">Task Errors</span>
              <p className="text-[11px] text-slate-400 mt-1">Opaque abstractions cause bugs</p>
            </div>
            <div className="p-3 text-center border-l border-slate-800">
              <span className="text-xs uppercase font-mono text-slate-400 block mb-1">Solution Model</span>
              <span className="text-2xl sm:text-3xl font-bold text-cyan-400">Dual-Track</span>
              <p className="text-[11px] text-slate-400 mt-1">Unboxing the engine early</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
