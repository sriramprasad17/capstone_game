import React from 'react';
import { Calendar, Users, Trophy } from 'lucide-react';

export default function MonthlyChallenge() {
  return (
    <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-[#182338] pb-3">
        <h3 className="font-mono font-bold text-sm text-white flex items-center gap-2">
          <span>🏆</span>
          <span>Monthly Challenge</span>
        </h3>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          ACTIVE
        </span>
      </div>

      {/* Challenge Card Banner */}
      <div className="rounded-xl border border-lime-500/40 bg-[#0e1828] p-4 text-center space-y-3 relative overflow-hidden">
        <div className="py-3 px-2 rounded-lg bg-lime-500/10 border border-lime-500/30">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-lime-400 block mb-1">
            SEPTEMBER 2026
          </span>
          <h4 className="font-mono font-extrabold text-base text-white">
            UNBOX THE ENGINE GAME JAM
          </h4>
        </div>

        <div className="space-y-1.5 text-xs text-slate-300 font-mono">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-[11px]">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>Submit by Sep 30, 2026</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-[11px]">
            <Users className="w-3.5 h-3.5 text-yellow-400" />
            <span>58 submissions queued</span>
          </div>
        </div>
      </div>

      <button className="w-full py-2.5 rounded-xl bg-transparent hover:bg-[#121c2e] border border-cyan-500/40 text-cyan-400 font-mono text-xs font-bold transition-colors">
        Join the challenge
      </button>
    </div>
  );
}
