import React from 'react';
import { Gamepad2, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050810] border-t border-[#162238] py-12 text-slate-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold text-sm">
            🎮
          </div>
          <span className="text-slate-200 font-mono font-bold text-sm">
            GameDevDex • Step-by-Step Game Dev Learning & Progression Analyzer
          </span>
        </div>

        <p className="text-slate-500 text-center md:text-right">
          Capstone Project Analysis • Academic Year 2025-2026
        </p>
      </div>
    </footer>
  );
}
