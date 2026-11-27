import React from 'react';
import { recommendations } from '../data/researchData';
import { Lightbulb, CheckCircle2, GraduationCap, Download } from 'lucide-react';

export default function Recommendations() {
  const handlePrintSummary = () => {
    window.print();
  };

  return (
    <section id="recommendations" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>RESEARCH RECOMMENDATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Pedagogical Framework Solutions</h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            How educators and engine designers can structure game dev curricula to allow rapid initial shipping without creating an abstraction wall.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          {recommendations.map((rec, index) => (
            <div 
              key={index}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-emerald-900/40 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-mono font-bold mb-6">
                  0{index + 1}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{rec.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{rec.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Actionable Curriculum Fix</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action / Print Bar */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-cyan-950/40 border border-emerald-500/30 text-center max-w-4xl mx-auto shadow-xl">
          <GraduationCap className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Capstone Project Ready for Presentation</h3>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto mb-6">
            This webpage synthesizes your complete research abstract, 5 game dev pillars, interactive trade-off simulator, and pedagogical recommendations into a polished, professional portfolio presentation.
          </p>

          <button
            onClick={handlePrintSummary}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-black font-extrabold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Print / Save Capstone Executive Summary</span>
          </button>
        </div>
      </div>
    </section>
  );
}
