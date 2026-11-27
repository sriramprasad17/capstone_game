import React from 'react';
import { progressionStages } from '../data/researchData';
import { AlertTriangle } from 'lucide-react';

export default function ProgressionSpectrum() {
  return (
    <section id="spectrum" className="py-20 bg-[#040916] border-y border-emerald-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-widest mb-2">Learner Journey Trajectory</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">The Abstraction Wall Breakdown</h3>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Why shipping a first game does not automatically guarantee long-term progression. How hiding complexity creates an eventual learning plateau.
          </p>
        </div>

        {/* 4 Stage Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {progressionStages.map((stage, idx) => (
            <div 
              key={stage.step}
              className={`glass-card rounded-2xl p-6 border relative flex flex-col justify-between ${stage.color} hover:scale-[1.02] transition-transform`}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-black font-mono text-white/40">{stage.step}</span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#030712] border border-slate-700 font-semibold text-slate-300">
                    {stage.badge}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-1">{stage.title}</h4>
                <p className="text-xs font-mono text-slate-400 mb-3">{stage.subtitle}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">{stage.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Phase Status:</span>
                <span className="font-bold text-white">{stage.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Callout Box */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-cyan-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center gap-6">
          <div className="p-4 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-1">Key Research Insight: The Progression Plateau</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Beginners who start in high-level frameworks often skip Stage 4 (Deconstruction) because the engine provides no natural off-ramp into lower-level mechanics. Without guided unboxing, they remain stuck in Stage 3—copy-pasting forum snippets without mastering vector mathematics, game loop timing, or raw rendering pipelines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
