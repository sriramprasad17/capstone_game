import React, { useState } from 'react';
import { frameworkLevels } from '../data/researchData';
import { Sliders, Zap, Brain, ShieldAlert, Share2 } from 'lucide-react';

export default function AbstractionSimulator() {
  const [levelIndex, setLevelIndex] = useState(1);

  const currentLevel = frameworkLevels[levelIndex];

  return (
    <section id="simulator" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-3">
            <Sliders className="w-3.5 h-3.5" />
            <span>INTERACTIVE TRADE-OFF SIMULATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Abstraction vs. Mastery Balance</h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Adjust the framework abstraction level to visualize how black-box convenience boosts initial shipping speed while restricting deep architectural autonomy.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6 sm:p-10 border border-emerald-900/40">
          {/* Slider Controls */}
          <div className="mb-10 max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <span>Framework Abstraction Level:</span>
                <span className="text-emerald-400 font-mono font-bold">Level {currentLevel.level} - {currentLevel.name}</span>
              </label>
              <span className="text-xs font-mono text-slate-400">({currentLevel.examples})</span>
            </div>

            <input
              type="range"
              min="0"
              max={frameworkLevels.length - 1}
              step="1"
              value={levelIndex}
              onChange={(e) => setLevelIndex(parseInt(e.target.value))}
              className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
            />

            <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-2">
              <span>Level 1: Visual / Blocks</span>
              <span>Level 2: Engine Nodes</span>
              <span>Level 3: Low-Level Libs</span>
              <span>Level 4: Custom Engine</span>
            </div>
          </div>

          {/* Level Details Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left side description */}
            <div className="lg:col-span-5 space-y-4 border-r-0 lg:border-r border-slate-800 lg:pr-8">
              <div className="p-4 rounded-xl bg-[#060c18] border border-slate-800">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-1">Target Paradigm</span>
                <h3 className="text-xl font-bold text-white mb-2">{currentLevel.name}</h3>
                <p className="text-xs font-mono text-slate-400 mb-3">{currentLevel.examples}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{currentLevel.description}</p>
              </div>

              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase mb-1">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Progression Limitation</span>
                </div>
                <p className="text-rose-200 text-xs sm:text-sm">{currentLevel.consequence}</p>
              </div>
            </div>

            {/* Right side metric bars */}
            <div className="lg:col-span-7 space-y-6">
              <h4 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Learner Outcomes & Metrics
              </h4>

              {/* Metric 1: Velocity */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Speed to First Playable Game
                  </span>
                  <span className="text-emerald-400 font-mono">{currentLevel.speedToFirstGame}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" 
                    style={{ width: `${currentLevel.speedToFirstGame}%` }} 
                  />
                </div>
              </div>

              {/* Metric 2: Deep Understanding */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-cyan-400 flex items-center gap-1.5">
                    <Brain className="w-3.5 h-3.5" /> Deep Architectural Understanding
                  </span>
                  <span className="text-cyan-400 font-mono">{currentLevel.deepUnderstanding}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500" 
                    style={{ width: `${currentLevel.deepUnderstanding}%` }} 
                  />
                </div>
              </div>

              {/* Metric 3: Error Autonomy */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-teal-400 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" /> Error Recovery Autonomy
                  </span>
                  <span className="text-teal-400 font-mono">{currentLevel.errorAutonomy}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500" 
                    style={{ width: `${currentLevel.errorAutonomy}%` }} 
                  />
                </div>
              </div>

              {/* Metric 4: Skill Transferability */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-amber-400 flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5" /> Skill Transferability across Languages
                  </span>
                  <span className="text-amber-400 font-mono">{currentLevel.skillTransferability}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500" 
                    style={{ width: `${currentLevel.skillTransferability}%` }} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
