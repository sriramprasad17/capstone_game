import React, { useState } from 'react';
import { corePillars } from '../data/researchData';
import { Monitor, Gamepad2, Volume2, Boxes, Cpu, Eye, Code, AlertTriangle } from 'lucide-react';

const iconMap = {
  Monitor: Monitor,
  Gamepad2: Gamepad2,
  Volume2: Volume2,
  Boxes: Boxes,
  Cpu: Cpu
};

export default function CorePillars() {
  const [activeTab, setActiveTab] = useState(corePillars[0].id);

  const activePillar = corePillars.find(p => p.id === activeTab) || corePillars[0];
  const IconComponent = iconMap[activePillar.icon] || Monitor;

  return (
    <section id="pillars" className="py-20 relative bg-[#040916] border-y border-emerald-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-widest mb-2">Simultaneous Skill Acquisition</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">The 5 Pillars of Game Development</h3>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Game development forces beginners to acquire 5 distinct computational domains at once. Here is what beginner frameworks hide vs. what remains unlearned.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {corePillars.map((pillar) => {
            const PillarIcon = iconMap[pillar.icon];
            const isActive = pillar.id === activeTab;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveTab(pillar.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all border ${
                  isActive
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/15'
                    : 'glass-card border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                <PillarIcon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{pillar.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Card Breakdown */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-emerald-900/40 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left side: Overview & Deficit */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl bg-gradient-to-tr ${activePillar.color} text-white shadow-lg`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${activePillar.badgeColor}`}>
                    Pillar Analysis
                  </span>
                  <h4 className="text-2xl font-bold text-white mt-1">{activePillar.name}</h4>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#060c18] border border-slate-800">
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider mb-2">
                    <Eye className="w-4 h-4" />
                    <span>Framework Convenience (What it hides)</span>
                  </div>
                  <p className="text-slate-300 text-sm">{activePillar.frameworkConvenience}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#060c18] border border-slate-800">
                  <div className="flex items-center gap-2 text-teal-400 font-semibold text-xs uppercase tracking-wider mb-2">
                    <Code className="w-4 h-4" />
                    <span>Hidden Architectural Complexity</span>
                  </div>
                  <p className="text-slate-300 text-sm">{activePillar.hiddenComplexity}</p>
                </div>

                <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30">
                  <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs uppercase tracking-wider mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Consequence / Learning Deficit</span>
                  </div>
                  <p className="text-rose-200 text-sm">{activePillar.learningDeficit}</p>
                </div>
              </div>
            </div>

            {/* Right side: Code comparison */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h5 className="text-xs font-mono font-semibold text-slate-400 uppercase mb-3 flex items-center justify-between">
                  <span>Code Paradigm Contrast</span>
                  <span className="text-emerald-400 font-normal">High-Level vs Low-Level</span>
                </h5>

                <div className="space-y-4">
                  {/* High level code snippet */}
                  <div className="rounded-xl bg-[#03060d] border border-slate-800 overflow-hidden">
                    <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
                      <span>Beginner Framework Abstraction</span>
                      <span className="text-emerald-400">Convenient</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                      <code>{activePillar.codeComparison.framework}</code>
                    </pre>
                  </div>

                  {/* Low level code snippet */}
                  <div className="rounded-xl bg-[#03060d] border border-slate-800 overflow-hidden">
                    <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
                      <span>Explicit Low-Level Implementation</span>
                      <span className="text-cyan-400">Educational</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap">
                      <code>{activePillar.codeComparison.lowLevel}</code>
                    </pre>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Click through all 5 pillars to evaluate abstraction impact</span>
                <span className="text-emerald-400 font-mono font-semibold">{activePillar.id.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
