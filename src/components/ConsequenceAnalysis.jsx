import React from 'react';
import { consequenceAnalysis } from '../data/researchData';
import { UserX, AlertTriangle, HelpCircle } from 'lucide-react';

const iconMap = {
  UserX: UserX,
  AlertTriangle: AlertTriangle,
  HelpCircle: HelpCircle
};

export default function ConsequenceAnalysis() {
  return (
    <section id="consequences" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono mb-3">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>PRIMARY FINDINGS & IMPLICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">The Three Core Consequences</h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            "The consequence is a workflow that excludes users, increases task error or presents advice without adequate explanation."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {consequenceAnalysis.map((item, index) => {
            const IconComponent = iconMap[item.icon] || AlertTriangle;
            return (
              <div 
                key={index}
                className="glass-card rounded-2xl p-6 sm:p-8 border border-emerald-900/40 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} p-0.5 mb-6 shadow-lg`}>
                    <div className="w-full h-full bg-[#030712] rounded-[10px] flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">{item.description}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#060c18] border border-slate-800">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Observed Field Impact</span>
                  <p className="text-xs text-slate-300 italic">{item.impact}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
