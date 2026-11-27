import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const engineData = [
  {
    name: "Scratch / MakeCode",
    category: "Block-Based Visual",
    abstraction: "Very High (95%)",
    loopExposed: false,
    physicsType: "Implicit / Built-in",
    customShaders: false,
    idealFor: "Elementary Intro to Logic",
    progressionLimit: "Cannot write custom data structures or raw memory loops."
  },
  {
    name: "GameMaker (GML)",
    category: "2D Dedicated Engine",
    abstraction: "High (75%)",
    loopExposed: false,
    physicsType: "Box2D / Built-in Variables",
    customShaders: "Limited (GLSL ES)",
    idealFor: "Rapid 2D Indie Games",
    progressionLimit: "Encourages object-centric state sprawl if unguided."
  },
  {
    name: "Godot Engine",
    category: "Node-Based Multi-Purpose",
    abstraction: "Medium-High (70%)",
    loopExposed: "Via _process(delta)",
    physicsType: "GodotPhysics / Jolt",
    customShaders: "Custom Visual / Code Shaders",
    idealFor: "2D/3D Indie Prototyping",
    progressionLimit: "move_and_slide() hides collision resolution math."
  },
  {
    name: "Unity / Unreal",
    category: "Industrial 3D Engines",
    abstraction: "Medium (60%)",
    loopExposed: "MonoBehaviour Lifecycle",
    physicsType: "PhysX / Chaos",
    customShaders: "Shader Graph / HLSL",
    idealFor: "Commercial Studio Production",
    progressionLimit: "Massive API surface causes cognitive overload."
  },
  {
    name: "Raylib / Love2D",
    category: "Low-Level Code Library",
    abstraction: "Low (35%)",
    loopExposed: "Explicit while (!WindowShouldClose())",
    physicsType: "Manual Math / Optional Libs",
    customShaders: "Full OpenGL / Raylib Shaders",
    idealFor: "CS Game Dev Pedagogy",
    progressionLimit: "Slower asset workflow (requires custom editor tools)."
  },
  {
    name: "Custom C++ / OpenGL / WGPU",
    category: "Direct Hardware API",
    abstraction: "Zero (5%)",
    loopExposed: "Hand-Crafted Engine Loop",
    physicsType: "Custom SAT / Impulse Resolver",
    customShaders: "Raw GLSL / SPIR-V Pipelines",
    idealFor: "Engine Architecture Mastery",
    progressionLimit: "High time investment before rendering first sprite."
  }
];

export default function FrameworkComparator() {
  const [selectedEngine, setSelectedEngine] = useState(engineData[2]);

  return (
    <section id="comparator" className="py-20 bg-[#040916] border-y border-emerald-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-widest mb-2">Comparative Pedagogy Matrix</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Framework & Engine Spectrum</h3>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Evaluating popular tools across abstraction depth, exposure of fundamental loops, and architectural limits.
          </p>
        </div>

        {/* Matrix Table */}
        <div className="glass-card rounded-2xl border border-emerald-900/40 overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#060c18] text-slate-300 font-mono text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="p-4">Framework / Tool</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Abstraction Depth</th>
                  <th className="p-4">Game Loop Explicit?</th>
                  <th className="p-4">Custom Physics Math</th>
                  <th className="p-4">Pedagogical Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-sans">
                {engineData.map((engine, idx) => (
                  <tr 
                    key={idx}
                    onClick={() => setSelectedEngine(engine)}
                    className={`cursor-pointer transition-colors ${
                      selectedEngine.name === engine.name ? 'bg-emerald-500/15' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="p-4 font-bold text-white flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${selectedEngine.name === engine.name ? 'bg-emerald-400 glow-emerald' : 'bg-slate-600'}`} />
                      {engine.name}
                    </td>
                    <td className="p-4 text-slate-300 font-mono text-xs">{engine.category}</td>
                    <td className="p-4 text-emerald-400 font-mono">{engine.abstraction}</td>
                    <td className="p-4">
                      {engine.loopExposed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400 text-xs font-mono">
                          <Check className="w-3.5 h-3.5" /> Exposing Loop
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-400 text-xs font-mono">
                          <X className="w-3.5 h-3.5" /> Hidden / Blackbox
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-slate-300 text-xs">{engine.physicsType}</td>
                    <td className="p-4 text-cyan-300 text-xs font-medium">{engine.idealFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Engine Deep Dive Card */}
        <div className="p-6 rounded-2xl glass-card border border-emerald-500/30 flex flex-col md:flex-row gap-6 items-start justify-between">
          <div className="space-y-2">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Selected Tool Detail</span>
            <h4 className="text-2xl font-bold text-white">{selectedEngine.name}</h4>
            <p className="text-sm text-slate-300 font-mono">{selectedEngine.category} • Abstraction: {selectedEngine.abstraction}</p>
          </div>
          <div className="max-w-md p-4 rounded-xl bg-[#060c18] border border-slate-800 text-xs space-y-2">
            <span className="text-rose-400 font-bold uppercase font-mono block">Progression Wall Risk:</span>
            <p className="text-slate-300 leading-relaxed">{selectedEngine.progressionLimit}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
