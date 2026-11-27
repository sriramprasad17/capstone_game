import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Shield, Code, Cpu, ArrowRight, BookOpen, Layers, Terminal } from 'lucide-react';
import CodedexHeader from './CodedexHeader';

export default function LandingOpeningHero({ onGetStarted, onSelectCourse, onOpenSignUp, onOpenProfile, userProfile }) {
  return (
    <div className="min-h-screen bg-[#070a14] text-slate-100 font-sans selection:bg-yellow-400 selection:text-black flex flex-col justify-between">
      
      {/* Navbar Header */}
      <CodedexHeader 
        onSelectCourse={onSelectCourse} 
        onGoToLanding={onGetStarted} 
        onOpenSignUp={onOpenSignUp}
        onOpenProfile={onOpenProfile}
        userProfile={userProfile}
      />

      {/* FULL-SCREEN PIXEL ART NATURE OPENING HERO (Matching Codédex Image Composition) */}
      <div className="relative min-h-[640px] sm:min-h-[700px] flex flex-col justify-between items-center text-center px-4 py-8 overflow-hidden bg-gradient-to-b from-[#1e40af] via-[#0284c7] to-[#15803d]">
        
        {/* SVG LAYER 1: Dual Mountain Peaks Framing Left & Right (Matches Uploaded Screenshot) */}
        <div className="absolute inset-x-0 bottom-36 h-72 pointer-events-none -z-0 opacity-95">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 300" fill="none">
            {/* Left Mountain Range */}
            <polygon points="-50,300 120,60 380,300" fill="#1e3a8a" />
            <polygon points="120,60 150,60 135,30" fill="#38bdf8" opacity="0.6" />
            
            <polygon points="100,300 280,100 500,300" fill="#1d4ed8" opacity="0.9" />

            {/* Right Mountain Range */}
            <polygon points="700,300 920,90 1120,300" fill="#1d4ed8" opacity="0.9" />
            <polygon points="820,300 1080,50 1250,300" fill="#1e3a8a" />
            <polygon points="1080,50 1110,50 1095,25" fill="#38bdf8" opacity="0.6" />
          </svg>
        </div>

        {/* GROUND LAYER: Clean Green Gradient Floor (Trees and Flowers Removed) */}
        <div className="absolute inset-x-0 bottom-0 h-44 pointer-events-none z-0 bg-gradient-to-t from-[#14532d] via-[#15803d] to-transparent" />

        {/* Floating Animated Pixel Clouds */}
        <motion.div 
          animate={{ x: [0, 80, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-8 left-16 text-5xl opacity-90 pointer-events-none select-none"
        >
          ☁️
        </motion.div>
        <motion.div 
          animate={{ x: [0, -80, 0] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="absolute top-12 right-20 text-6xl opacity-80 pointer-events-none select-none"
        >
          ☁️
        </motion.div>

        {/* 1. TOP HEADER SUBTITLE (Matches Screenshot: START YOUR) */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-20 pt-4"
        >
          <span className="font-mono text-xs sm:text-sm font-extrabold tracking-[0.35em] uppercase text-yellow-300 drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]">
            S T A R T &nbsp; Y O U R
          </span>
        </motion.div>

        {/* 2. BIG 3D RETRO PIXEL TITLE (Matches Screenshot: Coding Adventure) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-20 my-2 space-y-2"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-mono font-black tracking-tight text-white drop-shadow-[0_8px_0_rgba(0,0,0,0.8)]">
            <span className="bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 bg-clip-text text-transparent drop-shadow-xl">
              GameDev
            </span>{" "}
            <span className="text-white drop-shadow-[0_8px_0_rgba(0,0,0,0.9)]">
              Adventure
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-100 font-sans max-w-xl mx-auto font-semibold drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]">
            The most fun and beginner-friendly way to learn game development. ✦ ✧
          </p>
        </motion.div>

        {/* 3. CRT MASCOT & 3D BUTTONS */}
        <div className="relative z-20 max-w-4xl w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 my-4">
          
          {/* CRT Computer Mascot */}
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#090f1d]/95 border-2 border-yellow-400 p-3 shadow-2xl flex flex-col items-center justify-center text-4xl relative cursor-pointer group"
          >
            <div className="absolute -top-3 right-2 text-lg animate-pulse">⚡</div>
            <span>💻</span>
            <span className="text-[10px] font-mono font-bold text-yellow-400 mt-1">GameDevBot</span>

            {/* Floating Game Collectibles around Mascot */}
            <motion.span animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-6 top-2 text-xl">🧊</motion.span>
            <motion.span animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -right-6 top-6 text-xl">⚡</motion.span>
          </motion.div>

          {/* Action Buttons: Get Started + Sign Up */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="px-8 sm:px-10 py-4 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-black font-mono font-black text-base sm:text-lg uppercase shadow-[0_6px_0_#ca8a04] hover:shadow-[0_3px_0_#ca8a04] hover:translate-y-0.5 transition-all border-2 border-yellow-500 flex items-center gap-2.5"
            >
              <span>Get started</span>
              <ArrowRight className="w-5 h-5 stroke-[3]" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenSignUp}
              className="px-8 sm:px-10 py-4 rounded-2xl bg-[#090f1d]/90 hover:bg-[#121c2e] text-cyan-300 font-mono font-extrabold text-base sm:text-lg uppercase shadow-[0_6px_0_#0f172a] hover:shadow-[0_3px_0_#0f172a] hover:translate-y-0.5 transition-all border-2 border-cyan-400/60 flex items-center gap-2"
            >
              <span>✨ Sign Up (+50 XP)</span>
            </motion.button>
          </div>

        </div>

        {/* 4. SUPPORTED BY LOGO BAR (Matches Screenshot Bottom Bar) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative z-20 pb-4 pt-2 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]"
        >
          <span className="uppercase tracking-widest text-[11px] font-bold text-yellow-300">SUPPORTED BY</span>
          <div className="flex items-center gap-6 font-bold text-white">
            <span className="flex items-center gap-1.5"><Code className="w-4 h-4 text-yellow-300" /> GitHub</span>
            <span className="flex items-center gap-1.5"><Cpu className="w-4 h-4 text-cyan-300" /> Unity</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-emerald-300" /> Raylib</span>
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-amber-300" /> Godot</span>
          </div>
        </motion.div>

      </div>

      {/* FEATURE CARDS FOOTER BELOW OPENING HERO */}
      <div className="bg-[#050810] py-12 px-4 border-t border-[#182338]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-3xl font-mono font-extrabold text-white tracking-wide">
              Explore 250+ hours of free game dev courses & diagnostic tools
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans mt-2">
              Unbox engine mechanics, write real C# code in the browser, and track your skill progression step-by-step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div 
              onClick={onGetStarted}
              className="p-6 rounded-2xl bg-[#0c1322] border border-[#1a273e] hover:border-yellow-400/50 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                🕹️
              </div>
              <h3 className="font-mono font-bold text-white text-base mb-2">Step-by-Step Learning Journeys</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Master Unity, C#, Colliders, 3D Assets, Audio, Animations, and Game Mechanics through 8-chapter roadmaps.
              </p>
            </div>

            <div 
              onClick={onGetStarted}
              className="p-6 rounded-2xl bg-[#0c1322] border border-[#1a273e] hover:border-cyan-400/50 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                🎯
              </div>
              <h3 className="font-mono font-bold text-white text-base mb-2">Skill Progression Diagnostic</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Take our 5-pillar assessment quiz to detect your abstraction reliance and get a customized improvement report.
              </p>
            </div>

            <div 
              onClick={onGetStarted}
              className="p-6 rounded-2xl bg-[#0c1322] border border-[#1a273e] hover:border-emerald-400/50 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                💻
              </div>
              <h3 className="font-mono font-bold text-white text-base mb-2">In-Browser C# Sandbox IDE</h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Write C# game code directly in the browser, run it live in the terminal output, and earn +10 XP per exercise!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
