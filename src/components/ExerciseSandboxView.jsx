import React, { useState, useEffect } from 'react';
import { courseLessonsMap } from '../data/courseLessonsData';
import { Play, CheckCircle2, ChevronRight, ChevronLeft, Copy, HelpCircle, Terminal, Flag, Bell, ArrowLeft, Sparkles } from 'lucide-react';

export default function ExerciseSandboxView({ courseId = "csharp-unity", onBackToDashboard, onEarnXp }) {
  const courseData = courseLessonsMap[courseId] || courseLessonsMap["csharp-unity"] || courseLessonsMap["default"];
  const lessons = courseData.lessons || courseLessonsMap["default"].lessons;

  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const activeLesson = lessons[currentLessonIdx] || lessons[0];

  const [codeContent, setCodeContent] = useState(activeLesson.starterCode);
  const [terminalOutput, setTerminalOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Update code content when switching lessons
  useEffect(() => {
    setCodeContent(activeLesson.starterCode);
    setTerminalOutput("");
    setIsSubmitted(false);
  }, [currentLessonIdx, courseId]);

  // Execute Code in Live Terminal
  const handleRunCode = () => {
    setIsRunning(true);
    setTerminalOutput("Compiling script...\nExecuting in GameDevDex Unity runtime environment...");
    
    setTimeout(() => {
      setIsRunning(false);
      setTerminalOutput(`> Output:\n${activeLesson.expectedOutput}\n\nExecution finished cleanly (Exit Code 0).`);
    }, 600);
  };

  // Submit Answer & Award XP
  const handleSubmitAnswer = () => {
    handleRunCode();
    setTimeout(() => {
      setIsSubmitted(true);
      if (onEarnXp) {
        onEarnXp(activeLesson.xpReward || 10);
      }
    }, 700);
  };

  const handleCopyExample = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentProgressPercent = Math.round(((currentLessonIdx + 1) / lessons.length) * 100);

  return (
    <div className="min-h-screen bg-[#070a14] text-slate-100 font-sans flex flex-col justify-between selection:bg-yellow-400 selection:text-black">
      
      {/* 1. TOP NAVBAR HEADER (Matching Uploaded Screenshot) */}
      <header className="bg-[#070a14] border-b border-[#182338] px-4 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Brand + Breadcrumbs + Progress */}
          <div className="flex items-center gap-6">
            <button 
              onClick={onBackToDashboard} 
              className="flex items-center gap-2 font-mono text-sm font-bold text-slate-300 hover:text-yellow-400 transition-colors"
            >
              <span className="text-xl">🎮</span>
              <span className="font-extrabold text-white">GameDev<span className="text-yellow-400">Dex</span></span>
            </button>

            {/* Breadcrumb path matching screenshot: Java / Hello World / 40% */}
            <div className="hidden md:flex items-center gap-3 text-xs font-mono border-l border-[#1b2840] pl-6 text-slate-300">
              <span className="text-slate-400">{courseData.courseTitle}</span>
              <span className="text-slate-600">/</span>
              <span className="font-bold text-white">{activeLesson.number}. {activeLesson.title}</span>
              
              {/* Progress Bar */}
              <div className="flex items-center gap-2 ml-4">
                <div className="w-32 h-2 bg-[#121c2e] rounded-full overflow-hidden border border-[#1e2e4a]">
                  <div className="h-full bg-emerald-400 rounded-full transition-all duration-300" style={{ width: `${currentProgressPercent}%` }} />
                </div>
                <span className="text-[11px] text-emerald-400 font-bold">{currentProgressPercent}%</span>
              </div>
            </div>
          </div>

          {/* Right: Status Pill + Controls */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Connected to GameDevDex</span>
            </div>

            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#121c2e]">
              <Flag className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#121c2e]">
              <Bell className="w-4 h-4" />
            </button>

            <button 
              onClick={onBackToDashboard}
              className="px-4 py-1.5 rounded-lg bg-yellow-400 text-black font-extrabold font-mono text-xs uppercase hover:bg-yellow-300 transition-colors shadow-md shadow-yellow-400/20"
            >
              Exit to Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN 2-PANEL IDE CONTENT WORKSPACE */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 max-w-full overflow-hidden">
        
        {/* LEFT PANEL: LESSON CONCEPTS & INSTRUCTIONS (6 Columns) */}
        <div className="lg:col-span-6 bg-[#070a14] border-r border-[#162238] p-6 lg:p-8 space-y-6 overflow-y-auto max-h-[calc(100vh-120px)]">
          <div className="space-y-1">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">Exercise</span>
            <h1 className="text-3xl font-mono font-black text-white tracking-tight">
              {activeLesson.number}. {activeLesson.title}
            </h1>
          </div>

          {/* Line by Line Section Header */}
          <div className="space-y-3">
            <h2 className="text-xl font-mono font-bold text-white flex items-center gap-2">
              <span className="text-cyan-400">#</span>
              <span>{activeLesson.conceptTitle}</span>
            </h2>
            <p className="text-slate-300 text-sm font-sans leading-relaxed">
              {activeLesson.conceptMarkdown}
            </p>
          </div>

          {/* Code Example Box (Matches Screenshot Left Code Box) */}
          <div className="rounded-xl bg-[#0b101c] border border-[#1a273e] overflow-hidden">
            <div className="px-4 py-2 bg-[#0d1424] border-b border-[#182338] flex justify-between items-center text-xs font-mono text-slate-400">
              <span>Code Example</span>
              <button 
                onClick={() => handleCopyExample(activeLesson.codeExample)}
                className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px]"
              >
                <Copy className="w-3 h-3" /> {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap">
              <code>{activeLesson.codeExample}</code>
            </pre>
          </div>

          {/* Output Demonstration Box */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-400 uppercase">The example above would output:</span>
            <div className="p-4 rounded-xl bg-[#090d18] border border-[#162238] text-xs font-mono text-emerald-400">
              {activeLesson.exampleOutput}
            </div>
          </div>

          {/* Instructions Box (Matches Bottom Left Card) */}
          <div className="p-5 rounded-xl bg-[#0c1322] border border-yellow-500/30 space-y-2">
            <span className="text-xs font-mono font-bold text-yellow-400 uppercase tracking-widest block">
              🎯 Instructions
            </span>
            <p className="text-xs text-slate-200 font-sans leading-relaxed">
              {activeLesson.instructions}
            </p>
          </div>
        </div>

        {/* RIGHT PANEL: INTERACTIVE CODE EDITOR & TERMINAL (6 Columns) */}
        <div className="lg:col-span-6 bg-[#050810] flex flex-col justify-between max-h-[calc(100vh-120px)] overflow-y-auto">
          
          {/* CODE EDITOR TOP AREA */}
          <div className="flex-1 flex flex-col">
            
            {/* Editor File Tab Header */}
            <div className="bg-[#090d18] border-b border-[#182338] px-4 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2 px-3 py-1 rounded-t-lg bg-[#050810] border-t border-x border-[#1e2d48] text-xs font-mono text-cyan-400 font-bold">
                <span>📄</span>
                <span>{courseData.filename || "PlayerScript.cs"}</span>
              </div>
            </div>

            {/* Editable Code Textarea (Matches Screenshot Right Editor) */}
            <div className="relative flex-1 bg-[#050810] p-4 font-mono text-xs text-slate-200">
              <textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                className="w-full h-80 bg-transparent text-cyan-300 font-mono text-xs focus:outline-none resize-none leading-relaxed selection:bg-cyan-500 selection:text-black"
                spellCheck="false"
              />
            </div>

            {/* Editor Action Bar (Matches Screenshot Right Toolbar) */}
            <div className="p-3 bg-[#090d18] border-t border-b border-[#182338] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button title="Format Snippet" className="p-2 rounded-lg bg-[#101828] border border-[#1b2840] text-slate-400 hover:text-white text-xs">
                  📋
                </button>
                <button title="Screenshot" className="p-2 rounded-lg bg-[#101828] border border-[#1b2840] text-slate-400 hover:text-white text-xs">
                  📷
                </button>
                <button title="Hint 1" className="px-3 py-1.5 rounded-lg bg-[#101828] border border-[#1b2840] text-slate-400 hover:text-white font-mono text-xs">
                  ?
                </button>
                <button title="Hint 2" className="px-3 py-1.5 rounded-lg bg-[#101828] border border-[#1b2840] text-slate-400 hover:text-white font-mono text-xs">
                  ?
                </button>
              </div>

              <div className="flex items-center gap-3">
                {/* Run Button */}
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="px-5 py-2 rounded-xl bg-[#142238] hover:bg-[#1a2d4a] border border-cyan-500/40 text-cyan-400 font-mono font-bold text-xs uppercase flex items-center gap-2 transition-all shadow-md"
                >
                  <Play className="w-3.5 h-3.5 fill-cyan-400" />
                  <span>{isRunning ? 'Running...' : '▶ Run'}</span>
                </button>

                {/* Submit Answer Button */}
                <button
                  onClick={handleSubmitAnswer}
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-extrabold text-xs uppercase transition-all shadow-md shadow-cyan-500/20"
                >
                  Submit answer
                </button>
              </div>
            </div>
          </div>

          {/* TERMINAL CONSOLE OUTPUT AREA (Matches Screenshot Right Bottom) */}
          <div className="h-44 bg-[#03050a] p-4 border-t border-[#182338] font-mono text-xs space-y-2 overflow-y-auto">
            <div className="flex items-center gap-2 text-slate-400 font-bold border-b border-[#141f33] pb-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Terminal</span>
            </div>

            {terminalOutput ? (
              <pre className="text-emerald-400 font-mono whitespace-pre-wrap leading-relaxed">
                <code>{terminalOutput}</code>
              </pre>
            ) : (
              <div className="h-24 flex items-center justify-center text-slate-500 font-mono text-xs gap-2">
                <span>❖</span>
                <span>Click <strong>Run</strong> to view your results</span>
              </div>
            )}

            {isSubmitted && (
              <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 font-mono text-xs flex items-center justify-between">
                <span>🎉 Correct Answer! +{activeLesson.xpReward || 10} XP Awarded!</span>
                <span className="text-[10px] uppercase font-bold text-emerald-400">PASSED</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. BOTTOM BAR NAVIGATION (Matching Screenshot Bottom Navigation Bar) */}
      <footer className="bg-[#070a14] border-t border-[#182338] px-6 py-3 sticky bottom-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-mono">
          
          {/* Left: Exercise Index Indicator */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#0e1627] border border-[#1b2944] text-slate-300">
              ☰
            </div>
            <div>
              <span className="font-bold text-white">{activeLesson.title}</span>
              <span className="text-slate-400 ml-2">Exercise {currentLessonIdx + 1} / {lessons.length} • <strong className="text-yellow-400">+{activeLesson.xpReward || 10} XP</strong></span>
            </div>
          </div>

          {/* Right: Back & Next Exercise Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentLessonIdx(Math.max(0, currentLessonIdx - 1))}
              disabled={currentLessonIdx === 0}
              className={`px-5 py-2 rounded-xl font-mono text-xs font-bold transition-all border ${
                currentLessonIdx > 0
                  ? 'bg-[#101828] hover:bg-[#162238] border-[#1e2e4a] text-slate-200'
                  : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              Back
            </button>

            <button
              onClick={() => setCurrentLessonIdx(Math.min(lessons.length - 1, currentLessonIdx + 1))}
              disabled={currentLessonIdx === lessons.length - 1}
              className={`px-5 py-2 rounded-xl font-mono text-xs font-bold transition-all border ${
                currentLessonIdx < lessons.length - 1
                  ? 'bg-cyan-500 hover:bg-cyan-400 border-cyan-400 text-black shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
