import React from 'react';
import { Play, Clock, Users, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CourseHeroBanner({ roadmap, onLaunchExercise }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative rounded-3xl overflow-hidden border border-[#1a273e] mb-10 shadow-2xl bg-[#090e1a]"
    >
      {/* Pixel Art Styled Background Artwork Banner */}
      <div 
        className={`relative min-h-[300px] sm:min-h-[340px] p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-r ${roadmap.bannerGradient || 'from-[#0f172a] via-[#1e1b4b] to-[#311042]'} overflow-hidden`}
      >
        {/* Pixel grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none" />
        
        {/* Decorative background image blend */}
        {roadmap.bannerImage && (
          <motion.div 
            initial={{ scale: 1.05, opacity: 0.2 }}
            animate={{ scale: 1, opacity: 0.35 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center mix-blend-overlay pointer-events-none"
            style={{ backgroundImage: `url(${roadmap.bannerImage})` }}
          />
        )}

        {/* Top Pills: Level & Course Badge */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="relative z-10 flex items-center gap-2"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-white/20 text-cyan-300 font-mono text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <BarChart2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>{roadmap.level || 'BEGINNER'}</span>
          </span>
          <span className="font-mono text-xs text-slate-300 uppercase tracking-widest font-bold">
            • COURSE
          </span>
        </motion.div>

        {/* Center: Big Retro Pixel Title & Tagline */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative z-10 max-w-3xl my-6 space-y-3"
        >
          <h1 className="text-4xl sm:text-6xl font-mono font-black text-white tracking-tight drop-shadow-lg">
            {roadmap.courseTitle || roadmap.fullTitle}
          </h1>

          <p className="text-sm sm:text-base text-slate-200 font-sans leading-relaxed max-w-2xl drop-shadow-sm font-normal">
            {roadmap.description}
          </p>
        </motion.div>

        {/* Bottom Bar: Action Button + Meta Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-6 pt-2"
        >
          {/* Signature Codédex Yellow Action Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onLaunchExercise && onLaunchExercise(roadmap.courseId)}
            className="px-7 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-black font-mono font-extrabold text-sm uppercase shadow-xl shadow-yellow-400/25 border-b-4 border-yellow-600 flex items-center gap-2 animate-pulse-glow"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>Resume Learning</span>
          </motion.button>

          {/* Meta Stats Row: Time to Complete + Learner Avatars */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-slate-300 bg-black/40 px-4 py-2.5 rounded-2xl border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Time to complete: <strong>{roadmap.completionTime || '22h'}</strong></span>
            </div>

            <div className="flex items-center gap-2 border-l border-white/20 pl-6">
              <div className="flex -space-x-2">
                <motion.div whileHover={{ y: -3 }} className="w-6 h-6 rounded-full bg-cyan-500 border border-black flex items-center justify-center text-[10px]">👾</motion.div>
                <motion.div whileHover={{ y: -3 }} className="w-6 h-6 rounded-full bg-purple-500 border border-black flex items-center justify-center text-[10px]">🧙‍♂️</motion.div>
                <motion.div whileHover={{ y: -3 }} className="w-6 h-6 rounded-full bg-yellow-500 border border-black flex items-center justify-center text-[10px]">🤖</motion.div>
              </div>
              <span className="font-bold text-white">+{roadmap.learnersCount || '92.4K'} learners</span>
            </div>
          </div>

        </motion.div>

      </div>
    </motion.div>
  );
}
