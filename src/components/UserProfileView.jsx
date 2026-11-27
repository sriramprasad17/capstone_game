import React, { useState } from 'react';
import CodedexHeader from './CodedexHeader';
import Footer from './Footer';
import { userProfile as staticUserProfile } from '../data/coursesData';
import { Calendar, Users, Edit3, Award, Plus, FolderPlus, Sparkles, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UserProfileView({ onSelectCourse, onGoToLanding, onBackToDashboard, onOpenSignUp, onLogout, userProfile: userProfileProp }) {
  const profile = userProfileProp || staticUserProfile;
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-[#070a14] text-slate-100 font-sans selection:bg-yellow-400 selection:text-black flex flex-col justify-between">
      
      {/* Top Navbar Header */}
      <CodedexHeader 
        onSelectCourse={onSelectCourse} 
        onGoToLanding={onGoToLanding} 
        onOpenSignUp={onOpenSignUp}
        onLogout={onLogout}
        userProfile={profile}
      />

      {/* MAIN PROFILE WORKSPACE (Matches Uploaded Screenshot media_1790013368800.png) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="space-y-8">
          
          {/* 1. PANORAMIC PIXEL ART BANNER & OVERLAPPING AVATAR */}
          <div className="relative rounded-3xl bg-[#0d1424] border border-[#1a273e] overflow-hidden shadow-2xl">
            {/* Wide Pixel Art Nature Landscape Banner */}
            <div 
              className="h-48 sm:h-64 w-full bg-cover bg-center relative"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1600&q=80')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-transparent to-black/30" />
            </div>

            {/* Guest Sign Up Alert Banner if not signed up */}
            {!profile.isSignedUp && (
              <div className="bg-gradient-to-r from-yellow-500/15 via-amber-500/15 to-orange-500/15 border-b border-yellow-400/30 px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span className="text-yellow-200">You are currently in Guest Mode. Complete Sign Up to save your projects, pick an RPG class, and claim your +50 XP bonus!</span>
                </div>
                <button
                  onClick={onOpenSignUp}
                  className="px-4 py-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold uppercase transition-colors"
                >
                  Sign Up Now
                </button>
              </div>
            )}

            {/* Profile Info Header (Avatar Overlapping Banner) */}
            <div className="px-6 sm:px-10 pb-6 relative flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 -mt-16 sm:-mt-20">
              
              {/* Left: Overlapping Circular Avatar + Details */}
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-[#070a14] bg-[#121c2e] overflow-hidden shadow-2xl flex items-center justify-center text-6xl relative z-10 shrink-0">
                  {profile.isSignedUp ? (profile.avatarIcon || '🧙‍♂️') : '👾'}
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl sm:text-4xl font-mono font-black text-white tracking-tight">
                      {profile.isSignedUp ? (profile.fullName || profile.username) : 'Guest Explorer'}
                    </h1>
                    <span className={`px-3 py-1 rounded-full font-mono text-xs font-bold border ${
                      profile.isSignedUp
                        ? 'bg-yellow-400/15 border-yellow-400/40 text-yellow-300'
                        : 'bg-slate-700/40 border-slate-600 text-slate-400'
                    }`}>
                      {profile.isSignedUp ? profile.className : 'Unregistered Guest'}
                    </span>
                  </div>
                  <p className="text-sm font-mono text-cyan-400">@{profile.username}</p>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-cyan-400" /> Joined Jun 2026</span>
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-yellow-400" /> <strong>0</strong> Followers • <strong>0</strong> Following</span>
                  </div>
                </div>
              </div>

              {/* Right: Action Buttons (Edit Profile / Sign Up / Log Out) */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={onOpenSignUp || (() => {})}
                  className="px-5 py-2.5 rounded-xl bg-[#0e1728] hover:bg-[#16243d] border border-[#1e2e4a] text-slate-200 font-mono text-xs font-bold transition-colors flex items-center gap-2"
                >
                  <Edit3 className="w-4 h-4 text-cyan-400" />
                  <span>{profile.isSignedUp ? 'Edit Profile' : 'Sign Up to Unlock'}</span>
                </button>

                {profile.isSignedUp && (
                  <button 
                    onClick={onLogout || (() => {})}
                    className="px-5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 font-mono text-xs font-bold transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                )}
              </div>

            </div>

            {/* Profile Navigation Tabs (Overview, Projects, Posts) */}
            <div className="px-6 sm:px-10 border-t border-[#162238] flex gap-8 font-mono text-xs font-bold">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`py-3.5 border-b-2 transition-colors ${
                  activeTab === 'overview' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('projects')}
                className={`py-3.5 border-b-2 transition-colors ${
                  activeTab === 'projects' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Projects
              </button>
              <button 
                onClick={() => setActiveTab('posts')}
                className={`py-3.5 border-b-2 transition-colors ${
                  activeTab === 'posts' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                Posts
              </button>
            </div>
          </div>

          {/* 2. MAIN 2-COLUMN PROFILE CONTENT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Projects Showcase (8 Columns - Matches Screenshot) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-mono font-bold text-white">Projects</h2>
                <button className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
              </div>

              {/* Projects Content Box (Matches Screenshot) */}
              <div className="p-10 rounded-2xl bg-[#0c1322] border border-[#1a273e] text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#121c2e] text-slate-400 flex items-center justify-center mx-auto text-2xl">
                  📁
                </div>
                <p className="text-sm font-sans text-slate-300">
                  You don't have any projects yet. Add one to the <a href="#" className="text-cyan-400 underline font-semibold">Project Showcase</a>!
                </p>
              </div>
            </div>

            {/* Right Column: Profile Stats, Achievements & Skills (4 Columns - Matches Screenshot) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Card 1: User Profile Widget */}
              <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#142036] flex items-center justify-center text-xl">
                    {profile.avatarIcon || '🧙‍♂️'}
                  </div>
                  <div>
                    <div className="font-mono font-bold text-sm text-white">{profile.fullName || profile.username}</div>
                    <span className="text-[11px] font-mono text-cyan-400">@{profile.username} • Level {profile.level}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2">
                    <span className="text-yellow-400">⭐</span>
                    <div>
                      <div className="text-xs font-bold font-mono text-white">{profile.totalXp}</div>
                      <div className="text-[9px] text-slate-400 uppercase font-mono">Total XP</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2">
                    <span className="text-amber-400">🛡️</span>
                    <div>
                      <div className="text-xs font-bold font-mono text-white">{profile.rank}</div>
                      <div className="text-[9px] text-slate-400 uppercase font-mono">Rank</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2">
                    <span className="text-cyan-400">💎</span>
                    <div>
                      <div className="text-xs font-bold font-mono text-white">{profile.badgesCount}</div>
                      <div className="text-[9px] text-slate-400 uppercase font-mono">Badges</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2">
                    <span className="text-rose-400">🔥</span>
                    <div>
                      <div className="text-xs font-bold font-mono text-white">{profile.dayStreak}</div>
                      <div className="text-[9px] text-slate-400 uppercase font-mono">Day Streak</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Achievements Widget (Matches Screenshot) */}
              <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-3">
                <h3 className="font-mono font-bold text-sm text-white">Achievements</h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Want to earn your first achievement? Complete an entire course to receive a course badge!
                </p>
                <button 
                  onClick={onBackToDashboard}
                  className="w-full py-2.5 rounded-xl bg-[#0e1728] hover:bg-[#16243d] border border-[#1e2e4a] text-slate-200 font-mono text-xs font-bold transition-colors"
                >
                  Explore courses
                </button>
              </div>

              {/* Card 3: Skills Widget (Matches Screenshot) */}
              <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-3">
                <h3 className="font-mono font-bold text-sm text-white">Skills</h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  You haven't listed any skills yet.
                </p>
                <button className="w-full py-2.5 rounded-xl bg-[#0e1728] hover:bg-[#16243d] border border-[#1e2e4a] text-slate-200 font-mono text-xs font-bold transition-colors flex items-center justify-center gap-2">
                  <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Add skills</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
