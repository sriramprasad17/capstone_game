import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Shield, Github, Mail, Trophy, Check, ArrowRight } from 'lucide-react';

export default function SignUpModal({ isOpen, onClose, onCompleteSignup }) {
  const [selectedClass, setSelectedClass] = useState('mage');
  const [fullName, setFullName] = useState('Sriramprasad Kottha');
  const [username, setUsername] = useState('sriramprasad');
  const [step, setStep] = useState(1); // 1: Choose Class, 2: Account Method

  if (!isOpen) return null;

  const characterClasses = [
    { id: 'mage', name: 'Code Mage', icon: '🧙‍♂️', desc: '+20% Logic & Shader Mastery', bonus: '50 XP' },
    { id: 'warrior', name: 'Game Warrior', icon: '⚔️', desc: '+20% Engine Physics Speed', bonus: '50 XP' },
    { id: 'ranger', name: 'Cyber Ranger', icon: '🏹', desc: '+20% Audio & FX Precision', bonus: '50 XP' }
  ];

  const currentClassObj = characterClasses.find(c => c.id === selectedClass) || characterClasses[0];

  const handleFinish = (provider) => {
    if (onCompleteSignup) {
      onCompleteSignup({
        fullName: fullName.trim() || username.trim() || 'Sriramprasad Kottha',
        username: username.trim() || 'sriramprasad',
        selectedClass: selectedClass,
        avatarIcon: currentClassObj.icon,
        className: currentClassObj.name,
        provider,
        xpBonus: 50
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg rounded-3xl bg-[#090e1a] border-2 border-yellow-400 p-6 sm:p-8 text-white font-sans shadow-2xl overflow-hidden"
        >
          {/* Top Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-[#121c2e] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Badge */}
          <div className="text-center space-y-2 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CLAIM +50 XP SIGNUP BONUS 🎉</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-mono font-black text-white">
              {step === 1 ? 'Choose Your RPG Class' : 'Create Your Adventurer'}
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Join 92,000+ developers learning game dev step-by-step!
            </p>
          </div>

          {step === 1 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {characterClasses.map((cls) => (
                  <div
                    key={cls.id}
                    onClick={() => setSelectedClass(cls.id)}
                    className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                      selectedClass === cls.id
                        ? 'bg-yellow-400/15 border-yellow-400 text-yellow-300 shadow-lg shadow-yellow-400/20'
                        : 'bg-[#0c1322] border-[#1a273e] text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-3xl mb-2">{cls.icon}</div>
                    <div className="font-mono font-bold text-xs text-white">{cls.name}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{cls.desc}</div>
                  </div>
                ))}
              </div>

              {/* Full Name & Username inputs */}
              <div className="p-4 rounded-xl bg-[#0c1322] border border-[#1a273e] space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-300 block">Full Name:</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#070b14] p-2.5 rounded-lg border border-[#162238] font-mono text-xs text-white focus:border-yellow-400 focus:outline-none"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-300 block">Choose Adventurer Handle:</label>
                  <div className="flex items-center gap-2 bg-[#070b14] p-2.5 rounded-lg border border-[#162238] font-mono text-xs">
                    <span className="text-slate-500">@</span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="bg-transparent text-yellow-400 font-bold focus:outline-none w-full"
                      placeholder="username"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-mono font-extrabold text-xs uppercase shadow-md shadow-yellow-400/20 flex items-center justify-center gap-2"
              >
                <span>Continue to Account Setup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-[#0c1322] border border-[#1a273e] text-xs font-mono flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{currentClassObj.icon}</span>
                  <div>
                    <div className="font-bold text-white">{fullName}</div>
                    <div className="text-[#94a3b8]">@{username} • {currentClassObj.name}</div>
                  </div>
                </div>
                <span className="text-yellow-400 font-bold">+50 XP</span>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => handleFinish('GitHub')}
                  className="w-full py-3 rounded-xl bg-[#121c2e] hover:bg-[#1a2942] border border-[#1e2d48] text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4 text-yellow-400" />
                  <span>Sign up with GitHub (+50 XP)</span>
                </button>

                <button
                  onClick={() => handleFinish('Discord')}
                  className="w-full py-3 rounded-xl bg-[#5865F2]/20 hover:bg-[#5865F2]/30 border border-[#5865F2]/40 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <span>🎮</span>
                  <span>Sign up with Discord (+50 XP)</span>
                </button>

                <button
                  onClick={() => handleFinish('Email')}
                  className="w-full py-3 rounded-xl bg-[#0c1322] hover:bg-[#162238] border border-[#1e2d48] text-slate-200 font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Sign up with Email</span>
                </button>
              </div>

              <button
                onClick={() => setStep(1)}
                className="w-full py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
              >
                ← Back to Class Selection
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
