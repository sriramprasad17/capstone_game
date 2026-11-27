import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, ChevronDown, Sparkles, X, UserPlus, User, LogOut } from 'lucide-react';
import { userProfile, learnCategories } from '../data/coursesData';

export default function CodedexHeader({ onSelectCourse, onGoToLanding, onOpenSignUp, onOpenProfile, onLogout, userProfile: userProfileProp }) {
  const profile = userProfileProp || userProfile;
  const [learnDropdown, setLearnDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLearnDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTopicClick = (topicName) => {
    setLearnDropdown(false);
    
    let courseId = "csharp-unity";
    if (topicName.includes("Colliders") || topicName.includes("Effectors")) courseId = "colliders-physics";
    else if (topicName.includes("Sound") || topicName.includes("Audio")) courseId = "audio-scripting";
    else if (topicName.includes("Animation")) courseId = "scripting-animations";
    else if (topicName.includes("Mechanics") || topicName.includes("Mini-Map") || topicName.includes("UI")) courseId = "game-mechanics";

    if (onSelectCourse) {
      onSelectCourse(courseId);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#070a14] border-b border-[#182338] text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand Logo & Title */}
          <div className="flex items-center gap-8">
            <button 
              onClick={onGoToLanding || (() => {})} 
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center font-black text-black text-sm shadow-md shadow-yellow-400/20 group-hover:scale-105 transition-transform">
                🎮
              </div>
              <span className="font-mono text-lg font-extrabold tracking-wider text-white group-hover:text-yellow-400 transition-colors">
                GameDev<span className="text-yellow-400">Dex</span>
              </span>
            </button>

            {/* Navigation links with Dropdowns */}
            <nav className="hidden lg:flex items-center gap-1 font-semibold text-sm text-slate-300">
              {/* Learn Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setLearnDropdown(!learnDropdown)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors font-bold ${
                    learnDropdown ? 'bg-yellow-400/10 text-yellow-400' : 'hover:bg-[#121b2d] hover:text-white'
                  }`}
                >
                  <span>Learn</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${learnDropdown ? 'rotate-180 text-yellow-400' : ''}`} />
                </button>

                {/* Codédex Multi-Column Mega Menu */}
                {learnDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-[850px] p-6 rounded-2xl bg-[#090e1a] border border-[#1e2d4a] shadow-2xl z-50 text-xs">
                    <div className="flex justify-between items-center border-b border-[#18253c] pb-3 mb-5">
                      <div className="font-mono text-xs font-bold text-yellow-400 tracking-wider flex items-center gap-2">
                        <span>📚</span> COURSE CATALOG & TOPIC MAP (Click any topic to open IDE)
                      </div>
                      <button 
                        onClick={() => setLearnDropdown(false)}
                        className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-[#152238]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* 4 Categorized Columns */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                      {learnCategories.map((cat, idx) => (
                        <div key={idx} className="space-y-3">
                          <div className="font-mono font-bold text-slate-200 text-[11px] uppercase tracking-wider flex items-center gap-1.5 border-b border-[#162238] pb-1.5">
                            <span>{cat.icon}</span>
                            <span>{cat.title}</span>
                          </div>

                          <div className="space-y-2">
                            {cat.items.map((item, itemIdx) => (
                              <button
                                key={itemIdx}
                                onClick={() => handleTopicClick(item.name)}
                                className="block w-full text-left p-2 rounded-lg hover:bg-[#121d30] group transition-colors"
                              >
                                <div className="font-bold text-slate-200 group-hover:text-yellow-400 transition-colors text-xs">
                                  {item.name}
                                </div>
                                <div className="text-[10px] text-slate-400 font-sans mt-0.5 line-clamp-2">
                                  {item.desc}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom CTA bar */}
                    <div className="mt-6 pt-4 border-t border-[#18253c] flex justify-between items-center bg-[#060a13] p-3 rounded-xl">
                      <span className="text-slate-400 font-sans text-xs">Looking for customized learning progression?</span>
                      <a 
                        href="#diagnostic" 
                        onClick={() => setLearnDropdown(false)}
                        className="text-xs font-mono font-bold text-yellow-400 hover:underline"
                      >
                        Take Skill Assessment →
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <a href="#diagnostic" className="px-3 py-2 rounded-lg hover:bg-[#121b2d] hover:text-white transition-colors flex items-center gap-1.5 text-yellow-400 font-bold">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Diagnostic Assessment</span>
              </a>
              <a href="#journeys" className="px-3 py-2 rounded-lg hover:bg-[#121b2d] hover:text-white transition-colors">
                Learning Journeys
              </a>
            </nav>
          </div>

          {/* Right: Search, Notifications, Avatar, Sign Up, CTA */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#121b2d]">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-[#121b2d] relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-yellow-400 rounded-full" />
            </button>

            {/* Profile Avatar Button -> Launches Full User Profile Page */}
            <button 
              onClick={onOpenProfile || (() => {})}
              className="hidden sm:flex items-center gap-2 p-1.5 rounded-full bg-[#121b2d] border border-[#1e2d4a] hover:border-cyan-400 transition-colors cursor-pointer group"
              title="View Profile Page"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 to-yellow-400 flex items-center justify-center text-sm font-bold text-black group-hover:scale-105 transition-transform">
                {profile.avatarIcon || '🧙‍♂️'}
              </div>
              <span className="text-xs font-mono font-bold text-slate-200 pr-2 group-hover:text-cyan-400">Level {profile.level}</span>
            </button>

            {/* Fun Sign Up / Profile Badge Button */}
            <button 
              onClick={profile.isSignedUp ? (onOpenProfile || (() => {})) : (onOpenSignUp || (() => {}))}
              className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                profile.isSignedUp
                  ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              }`}
            >
              {profile.isSignedUp ? (
                <>
                  <span className="text-xs">✓</span>
                  <span>@{profile.username}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Sign Up</span>
                </>
              )}
            </button>

            {/* Logout Button (Visible when signed up) */}
            {profile.isSignedUp && (
              <button
                onClick={onLogout || (() => {})}
                title="Log Out"
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-mono font-bold transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}

            {/* Signature Codédex yellow CTA button */}
            <button 
              onClick={() => onSelectCourse("csharp-unity")}
              className="px-4 py-2 rounded-lg bg-yellow-400 text-black font-extrabold font-mono text-xs uppercase hover:bg-yellow-300 transition-colors shadow-md shadow-yellow-400/20 border-b-2 border-yellow-600"
            >
              Launch Sandbox IDE
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
