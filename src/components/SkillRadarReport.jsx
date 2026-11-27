import React from 'react';
import { ShieldAlert, CheckCircle2, ArrowRight, Zap, Target, BookOpen, RotateCcw } from 'lucide-react';

export default function SkillRadarReport({ scores, onReset }) {
  // Compute overall average score
  const pillarKeys = Object.keys(scores);
  const totalScore = pillarKeys.reduce((acc, key) => acc + scores[key], 0);
  const averageScore = Math.round(totalScore / (pillarKeys.length || 1));

  // Identify weak areas (< 60%)
  const weakPillars = pillarKeys.filter(k => scores[k] < 60);

  const pillarNames = {
    gameLoop: "Game Loop & Timestep Math",
    physics: "Physics & Collision Resolution",
    graphics: "Graphics & Draw Call Batching",
    input: "Input Action Buffering",
    audio: "Audio Polyphony & PCM Buffers"
  };

  return (
    <div className="rounded-2xl bg-[#0c1322] border border-cyan-500/40 p-6 sm:p-8 space-y-8 shadow-2xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#1a273e] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono mb-2">
            🎯 DIAGNOSTIC ANALYSIS COMPLETE
          </div>
          <h3 className="text-2xl font-mono font-extrabold text-white">
            Your Game Dev Learning Progress & Skill Breakdown
          </h3>
          <p className="text-xs text-slate-400 font-sans mt-1">
            Analyzing abstraction reliance and identifying exact areas requiring step-by-step improvement.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#070b14] border border-[#162238] text-center min-w-[140px]">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Overall Readiness</span>
          <span className={`text-3xl font-mono font-black ${averageScore >= 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {averageScore}%
          </span>
        </div>
      </div>

      {/* Radar Progress Bars per Pillar */}
      <div className="space-y-5">
        <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
          Pillar Mastery Scores
        </h4>

        {Object.entries(scores).map(([pillar, score]) => {
          const isWeak = score < 60;
          return (
            <div key={pillar} className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono font-semibold">
                <span className="text-slate-200 flex items-center gap-2">
                  <span>{isWeak ? '⚠️' : '✅'}</span>
                  <span>{pillarNames[pillar] || pillar}</span>
                </span>
                <span className={isWeak ? 'text-rose-400' : 'text-emerald-400'}>{score}%</span>
              </div>
              
              <div className="w-full h-3 bg-[#070b14] rounded-full overflow-hidden p-0.5 border border-[#162238]">
                <div 
                  className={`h-full rounded-full transition-all duration-700 ${
                    isWeak ? 'bg-gradient-to-r from-rose-500 to-amber-500' : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                  }`}
                  style={{ width: `${Math.max(score, 8)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Areas Needing Improvement Box */}
      <div className="p-6 rounded-xl bg-[#140e1b] border border-rose-500/30 space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono font-bold text-sm">
          <ShieldAlert className="w-5 h-5" />
          <span>IDENTIFIED AREAS NEEDING IMPROVEMENT (Abstraction Trap Alert)</span>
        </div>

        {weakPillars.length > 0 ? (
          <div className="space-y-3">
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Your test results indicate reliance on engine black-box helpers in the following domains. Here are your personalized step-by-step unboxing modules:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {weakPillars.map(pillarKey => (
                <div key={pillarKey} className="p-3 rounded-lg bg-[#0a0712] border border-rose-500/20 text-xs font-mono">
                  <span className="text-rose-400 font-bold block mb-1">🚨 Need Improvement: {pillarNames[pillarKey]}</span>
                  <p className="text-slate-400 text-[11px] font-sans">
                    Recommended: Complete Course module on explicit math & delta time to fix unexpected frame glitches.
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-emerald-300 font-sans">
            🎉 Great job! You demonstrated strong foundational knowledge across all 5 game dev pillars. You are ready to build custom engine frameworks!
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121c2e] hover:bg-[#1a2942] border border-[#1e2d48] text-slate-300 font-mono text-xs font-bold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retake Diagnostic Assessment</span>
        </button>

        <a
          href="#journeys"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-mono font-extrabold text-xs uppercase shadow-md shadow-yellow-400/20"
        >
          <BookOpen className="w-4 h-4" />
          <span>Start Recommended Improvement Track</span>
        </a>
      </div>
    </div>
  );
}
