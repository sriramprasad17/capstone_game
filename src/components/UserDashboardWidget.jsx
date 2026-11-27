import React from 'react';
import { userProfile as staticUserProfile } from '../data/coursesData';
import { Flame, Star, Shield, Award, Edit3, Sparkles, UserPlus, LogOut } from 'lucide-react';

export default function UserDashboardWidget({ onOpenProfile, onOpenSignUp, onLogout, userProfile: userProfileProp }) {
  const profile = userProfileProp || staticUserProfile;

  // Unregistered Guest State (Shown when NOT signed up)
  if (!profile.isSignedUp) {
    return (
      <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-4">
        {/* Guest Banner */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-500/10 via-amber-500/10 to-orange-500/10 border border-yellow-400/30 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[#142036] border border-yellow-400/30 flex items-center justify-center text-3xl mx-auto shadow-inner">
            👾
          </div>
          <div>
            <h3 className="font-mono font-bold text-sm text-yellow-300">Create Adventurer Profile</h3>
            <p className="text-xs text-slate-300 font-sans mt-1 leading-relaxed">
              Sign up to choose your RPG Character Class, claim your <strong className="text-yellow-400">+50 XP Bonus</strong>, and save progress!
            </p>
          </div>
          <button
            onClick={onOpenSignUp}
            className="w-full py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-mono font-black text-xs uppercase shadow-md shadow-yellow-400/20 transition-all flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>Sign Up & Claim +50 XP</span>
          </button>
        </div>

        {/* Locked Stats Preview */}
        <div className="grid grid-cols-2 gap-3 opacity-60">
          <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2.5">
            <span className="text-yellow-400 text-base">⭐</span>
            <div>
              <div className="text-xs font-bold font-mono text-white">0 XP</div>
              <div className="text-[9px] text-slate-400 uppercase font-mono">Total XP</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2.5">
            <span className="text-amber-400 text-base">🛡️</span>
            <div>
              <div className="text-xs font-bold font-mono text-white">Unranked</div>
              <div className="text-[9px] text-slate-400 uppercase font-mono">Rank</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2.5">
            <span className="text-cyan-400 text-base">💎</span>
            <div>
              <div className="text-xs font-bold font-mono text-white">0 Badges</div>
              <div className="text-[9px] text-slate-400 uppercase font-mono">Badges</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-2.5">
            <span className="text-rose-400 text-base">🔥</span>
            <div>
              <div className="text-xs font-bold font-mono text-white">0 Days</div>
              <div className="text-[9px] text-slate-400 uppercase font-mono">Streak</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active Signed Up User State (Shown ONLY after signing up)
  return (
    <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-5 text-white font-sans shadow-xl space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#142036] border border-cyan-500/30 flex items-center justify-center text-2xl shadow-inner">
            {profile.avatarIcon || '🧙‍♂️'}
          </div>
          <div>
            <div className="font-mono font-bold text-base text-white flex items-center gap-2">
              <span>{profile.fullName || profile.username}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-cyan-400">@{profile.username}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#162238] font-mono text-yellow-400 font-bold">
                Level {profile.level} {profile.className}
              </span>
            </div>
          </div>
        </div>
        <button 
          onClick={onOpenProfile} 
          className="text-xs text-cyan-400 font-semibold hover:underline flex items-center gap-1"
        >
          <Edit3 className="w-3 h-3" /> Edit
        </button>
      </div>

      {/* Grid Stats matching Screenshot 1 */}
      <div className="grid grid-cols-2 gap-3">
        {/* Total XP */}
        <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-yellow-500/10 text-yellow-400 flex items-center justify-center text-lg">
            ⭐
          </div>
          <div>
            <div className="text-sm font-bold text-white font-mono">{profile.totalXp} XP</div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Total XP</div>
          </div>
        </div>

        {/* Rank */}
        <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg">
            🛡️
          </div>
          <div>
            <div className="text-sm font-bold text-white font-mono">{profile.rank}</div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Rank</div>
          </div>
        </div>

        {/* Badges */}
        <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-lg">
            💎
          </div>
          <div>
            <div className="text-sm font-bold text-white font-mono">{profile.badgesCount}</div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Badges</div>
          </div>
        </div>

        {/* Streak */}
        <div className="p-3 rounded-xl bg-[#070b14] border border-[#162238] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center text-lg">
            🔥
          </div>
          <div>
            <div className="text-sm font-bold text-white font-mono">{profile.dayStreak} Days</div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Streak</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2.5 pt-1">
        <button 
          onClick={onOpenProfile}
          className="flex-1 py-2.5 rounded-xl bg-[#142036] hover:bg-[#1a2a47] border border-[#223558] text-slate-200 font-mono text-xs font-bold transition-colors"
        >
          View profile
        </button>

        <button
          onClick={onLogout || (() => {})}
          title="Log Out"
          className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-mono font-bold transition-colors flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
