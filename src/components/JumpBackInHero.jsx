import React from 'react';
import { userProfile } from '../data/coursesData';
import { Play, ArrowRight } from 'lucide-react';

export default function JumpBackInHero({ onSelectCourse }) {
  const active = userProfile.activeCourse;

  return (
    <div className="space-y-4">
      {/* Speech bubble bot header (Matches Screenshot 1 top left) */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#121c2e] border border-[#1e2d48] flex items-center justify-center text-2xl shrink-0">
          💻
        </div>
        <div className="px-5 py-2.5 rounded-xl bg-[#0c1322] border border-[#1a273e] text-slate-300 font-mono text-sm relative">
          <span>Beep boop! Ready to unbox your game engine mechanics today?</span>
        </div>
      </div>

      <h2 className="text-xl font-extrabold font-mono text-white tracking-wide pt-2">
        Jump back in
      </h2>

      {/* Main Active Course Card (Matches Screenshot 1) */}
      <div className="rounded-2xl border border-[#1e2e4a] bg-[#0c1322] overflow-hidden shadow-2xl relative">
        {/* Pixel Art Styled Banner Background */}
        <div className="h-44 sm:h-52 bg-gradient-to-r from-emerald-900 via-teal-900 to-cyan-950 p-6 flex flex-col justify-end relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />
          
          {/* Progress Bar Indicator */}
          <div className="mb-4 max-w-md">
            <div className="flex justify-between items-center text-xs font-mono font-bold text-white mb-1.5">
              <span>PROGRESS</span>
              <span>{active.progressPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/20">
              <div 
                className="h-full bg-cyan-400 rounded-full transition-all duration-500 shadow-sm shadow-cyan-400" 
                style={{ width: `${active.progressPercent}%` }} 
              />
            </div>
          </div>

          <div className="relative z-10">
            <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 font-bold block mb-1">
              CURRENT COURSE
            </span>
            <h3 className="text-2xl sm:text-3xl font-mono font-extrabold text-white drop-shadow-md">
              {active.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-100 font-sans mt-1">
              {active.nextLesson}
            </p>
          </div>
        </div>

        {/* Action Button Bar */}
        <div className="p-4 sm:p-5 bg-[#070b14] flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => onSelectCourse && onSelectCourse("csharp-unity")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-black font-mono font-extrabold text-xs uppercase hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/20"
          >
            <Play className="w-3.5 h-3.5 fill-black" />
            <span>Continue Learning</span>
          </button>

          <a
            href="#journeys"
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-semibold"
          >
            <span>View course catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
