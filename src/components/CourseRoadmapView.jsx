import React, { useState } from 'react';
import { courseRoadmapMap } from '../data/courseRoadmapData';
import CourseHeroBanner from './CourseHeroBanner';
import { ChevronDown, ChevronUp, Lock, CheckCircle2, Award, BookOpen, HelpCircle, ArrowLeft, Play, Sparkles, FileText, ArrowRight } from 'lucide-react';
import { userProfile } from '../data/coursesData';
import { motion, AnimatePresence } from 'framer-motion';

export default function CourseRoadmapView({ courseId = "csharp-unity", onLaunchExercise, onBackToDashboard, userProfile: userProfileProp }) {
  const profile = userProfileProp || userProfile;
  const roadmap = courseRoadmapMap[courseId] || courseRoadmapMap["csharp-unity"];
  
  // Track expanded chapter state
  const [expandedNodes, setExpandedNodes] = useState({ 1: true });

  const toggleNode = (nodeNum) => {
    setExpandedNodes((prev) => ({ ...prev, [nodeNum]: !prev[nodeNum] }));
  };

  return (
    <div className="min-h-screen bg-[#070a14] text-slate-100 font-sans selection:bg-yellow-400 selection:text-black">
      
      {/* Top Navbar Header */}
      <header className="sticky top-0 z-50 bg-[#070a14] border-b border-[#182338] text-white font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBackToDashboard} 
              className="flex items-center gap-2 font-mono text-sm font-bold text-slate-300 hover:text-yellow-400 transition-colors"
            >
              <span className="text-xl animate-float">🎮</span>
              <span className="font-extrabold text-white">GameDev<span className="text-yellow-400">Dex</span></span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400 border-l border-[#182338] pl-4">
              <span>Roadmap</span>
              <span>/</span>
              <span className="text-white font-bold">{roadmap.fullTitle || roadmap.courseTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121c2e] hover:bg-[#1a2942] border border-[#1e2d48] text-slate-300 font-mono text-xs font-bold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Catalog Dashboard</span>
            </button>
            <a 
              href="#diagnostic"
              className="px-4 py-2 rounded-xl bg-yellow-400 text-black font-extrabold font-mono text-xs uppercase hover:bg-yellow-300 transition-colors shadow-md shadow-yellow-400/20"
            >
              Diagnostic Test
            </a>
          </div>
        </div>
      </header>

      {/* Main Roadmap Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* CODÉDEX COURSE PIXEL ART HERO BANNER */}
        <CourseHeroBanner roadmap={roadmap} onLaunchExercise={onLaunchExercise} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: VERTICAL TIMELINE NODE PATH (8 Columns) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Vertical Timeline Nodes Container */}
            <div className="relative pl-6 sm:pl-10 space-y-6">
              
              {/* Linked Timeline Line */}
              <div className="absolute top-6 bottom-6 left-10 sm:left-14 w-0.5 bg-[#1a273e] -z-0" />

              {roadmap.chapters.map((chap, idx) => {
                const isExpanded = expandedNodes[chap.nodeNumber];

                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.4 }}
                    className="relative z-10 space-y-3"
                  >
                    {/* Chapter Node Header Bar */}
                    <div 
                      onClick={() => toggleNode(chap.nodeNumber)}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isExpanded
                          ? 'bg-[#0d1424] border-cyan-500/50 shadow-xl shadow-cyan-500/10'
                          : 'bg-[#0a0f1c] border-[#182338] hover:border-[#223558]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Node Number Circle */}
                        <motion.div 
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`w-10 h-10 rounded-full font-mono font-bold text-sm flex items-center justify-center border transition-all shrink-0 ${
                            chap.nodeNumber === 1
                              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-400 shadow-md shadow-cyan-400/20'
                              : chap.isProject
                              ? 'bg-yellow-500/10 text-yellow-400 border-yellow-400'
                              : chap.isCertificate
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-400'
                              : 'bg-[#070b14] text-slate-400 border-[#1c2b47]'
                          }`}
                        >
                          {chap.nodeNumber}
                        </motion.div>

                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <h3 className="font-mono font-bold text-base text-white hover:text-cyan-300 transition-colors">
                              {chap.title}
                            </h3>
                            {chap.isClub && (
                              <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-500/40">
                                CLUB
                              </span>
                            )}
                          </div>
                          {!isExpanded && (
                            <p className="text-xs text-slate-400 font-sans line-clamp-1">{chap.description}</p>
                          )}
                        </div>
                      </div>

                      <button className="text-slate-400 hover:text-white p-2">
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* Chapter Accordion Exercises List with AnimatePresence */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="ml-6 sm:ml-12 p-6 rounded-2xl bg-[#0b101c] border border-[#1a273e] space-y-4 shadow-2xl overflow-hidden"
                        >
                          <p className="text-xs text-slate-300 font-sans leading-relaxed">
                            {chap.description}
                          </p>

                          <div className="space-y-2.5 pt-2">
                            {chap.exercises && chap.exercises.length > 0 ? (
                              chap.exercises.map((ex) => (
                                <div 
                                  key={ex.id}
                                  className="p-3.5 rounded-xl bg-[#070b14] border border-[#162238] flex items-center justify-between hover:border-cyan-500/40 transition-all text-xs font-mono"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-slate-400 font-bold">Exercise {ex.number}</span>
                                    <span className="text-slate-200 font-semibold">{ex.title}</span>
                                  </div>

                                  {/* Action Button */}
                                  {ex.status === 'done' ? (
                                    <span className="px-4 py-1.5 rounded-lg bg-[#142036] text-emerald-400 font-bold border border-emerald-500/30 flex items-center gap-1">
                                      Done 🎉
                                    </span>
                                  ) : ex.status === 'active' ? (
                                    <motion.button
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                      onClick={() => onLaunchExercise && onLaunchExercise(courseId)}
                                      className="px-5 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold uppercase shadow-md shadow-yellow-400/20 flex items-center gap-1.5 animate-pulse-glow"
                                    >
                                      <Sparkles className="w-3.5 h-3.5" />
                                      <span>{ex.xp}</span>
                                    </motion.button>
                                  ) : (
                                    <span className="px-4 py-1.5 rounded-lg bg-[#0e1627] text-slate-500 border border-[#18253c]">
                                      ???
                                    </span>
                                  )}
                                </div>
                              ))
                            ) : (
                              <div className="p-3.5 rounded-xl bg-[#070b14] border border-[#162238] text-xs font-mono text-slate-500 flex items-center justify-between">
                                <span>Complete preceding chapter to unlock exercises</span>
                                <span>???</span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: COURSE PROGRESS & BADGES SIDEBAR (4 Columns) */}
          <div className="lg:col-span-4 space-y-6 sticky top-20">
            
            {/* 1. User Profile Widget */}
            <motion.div 
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#142036] flex items-center justify-center text-xl animate-float">
                  {profile.avatarIcon || '🧙‍♂️'}
                </div>
                <div>
                  <div className="font-mono font-bold text-sm text-white">{profile.fullName || profile.username}</div>
                  <span className="text-[11px] font-mono text-cyan-400">@{profile.username} • Level {profile.level}</span>
                </div>
              </div>
              <button onClick={onBackToDashboard} className="px-3 py-1.5 rounded-lg bg-[#142036] hover:bg-[#1a2a47] text-slate-200 font-mono text-xs font-bold">
                View Profile
              </button>
            </motion.div>

            {/* 2. Course Progress Card */}
            <motion.div 
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-4"
            >
              <h3 className="font-mono font-bold text-sm text-white border-b border-[#182338] pb-3">
                Course Progress
              </h3>

              {/* Exercises */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5">📘 Exercises</span>
                  <span>{roadmap.completedExercisesCount} / {roadmap.totalExercises}</span>
                </div>
                <div className="w-full h-2 bg-[#070b14] rounded-full overflow-hidden border border-[#162238]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(roadmap.completedExercisesCount / roadmap.totalExercises) * 100}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-cyan-400 rounded-full" 
                  />
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5">🖼️ Projects Completed</span>
                  <span>{roadmap.completedProjectsCount} / {roadmap.totalProjects}</span>
                </div>
                <div className="w-full h-2 bg-[#070b14] rounded-full overflow-hidden border border-[#162238]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(roadmap.completedProjectsCount / roadmap.totalProjects) * 100}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-yellow-400 rounded-full" 
                  />
                </div>
              </div>

              {/* XP */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5">⭐ XP Earned</span>
                  <span>{roadmap.earnedXp} / {roadmap.totalXp}</span>
                </div>
                <div className="w-full h-2 bg-[#070b14] rounded-full overflow-hidden border border-[#162238]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(roadmap.earnedXp / roadmap.totalXp) * 100}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-emerald-400 rounded-full" 
                  />
                </div>
              </div>
            </motion.div>

            {/* 3. Course Badges Grid Card */}
            <motion.div 
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-4"
            >
              <div className="flex justify-between items-center border-b border-[#182338] pb-3">
                <h3 className="font-mono font-bold text-sm text-white">Course Badges</h3>
                <span className="text-xs font-mono text-slate-400">{roadmap.earnedBadgesCount} / {roadmap.totalBadgesCount}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Complete chapters to earn badges — collect 'em all!
              </p>

              {/* 8 Pixel Badges Grid */}
              <div className="grid grid-cols-4 gap-3 pt-1">
                {roadmap.badges.map((badge) => (
                  <motion.div 
                    key={badge.id} 
                    title={badge.name}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    className={`h-12 rounded-xl border flex items-center justify-center text-xl transition-all cursor-pointer ${
                      badge.unlocked 
                        ? 'bg-[#142238] border-cyan-500/50 text-white shadow-md shadow-cyan-500/20 glow-cyan' 
                        : 'bg-[#070b14] border-[#162238] text-slate-600 opacity-40'
                    }`}
                  >
                    {badge.icon}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 4. Cheat Sheets Card */}
            <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-3">
              <div className="flex justify-between items-center border-b border-[#182338] pb-3">
                <h3 className="font-mono font-bold text-sm text-white">Cheat Sheets</h3>
                <span className="text-xs font-mono text-slate-400">0 / 2</span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Unlock printables with C# functions and concepts.
              </p>

              <div className="space-y-2 pt-1 text-xs font-mono text-slate-400">
                {roadmap.cheatSheets.map((cs) => (
                  <div key={cs.id} className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-3">
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span>{cs.unlockReq}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Need Help Card */}
            <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-3">
              <h3 className="font-mono font-bold text-sm text-white">Need Help?</h3>
              <p className="text-xs text-slate-400 font-sans">
                Ask questions in our game dev community!
              </p>
              <button className="w-full py-2.5 rounded-xl bg-[#142036] hover:bg-[#1a2a47] border border-[#223558] text-slate-200 font-mono text-xs font-bold transition-colors">
                Go to Community
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
