import React from 'react';
import { learningJourneys } from '../data/coursesData';
import { BookOpen, Award, Clock, ChevronLeft, ChevronRight, Play } from 'lucide-react';

export default function LearningJourneys({ onSelectCourse }) {
  return (
    <section id="journeys" className="space-y-12">
      {/* Title Header matching Screenshot 2 */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">🏔️</span>
          <h2 className="text-2xl sm:text-3xl font-mono font-extrabold text-white">
            Learning Journeys
          </h2>
        </div>
        <p className="text-slate-400 text-sm font-sans">
          Reach your goals with step-by-step guided paths. Click any course to launch the interactive coding IDE sandbox.
        </p>
      </div>

      {learningJourneys.map((journey, jIdx) => (
        <div key={jIdx} className="space-y-6">
          {/* Category Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#18253c] pb-4">
            <div>
              <h3 className="text-lg font-mono font-bold text-white flex items-center gap-2">
                <span>{journey.category}</span>
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-0.5">{journey.description}</p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-cyan-400" /> {journey.totalCourses} Courses</span>
              <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-yellow-400" /> {journey.totalCertificates} Certificates</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-emerald-400" /> {journey.hoursContent} Hours</span>
            </div>
          </div>

          {/* Grid of Course Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journey.courses.map((course) => (
              <div 
                key={course.id}
                onClick={() => onSelectCourse && onSelectCourse(course.id)}
                className="rounded-2xl bg-[#0c1322] border border-[#1a273e] overflow-hidden flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all cursor-pointer group"
              >
                <div>
                  {/* Banner Card Header */}
                  <div className={`h-36 bg-gradient-to-r ${course.bannerBg} p-4 flex flex-col justify-between relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:12px_12px] opacity-15 pointer-events-none" />
                    
                    <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-2.5 py-1 rounded-md bg-black/40 border border-white/10 w-max">
                      COURSE {course.number}
                    </span>

                    <h4 className="text-xl font-mono font-bold text-white group-hover:text-cyan-300 transition-colors drop-shadow-sm">
                      {course.title}
                    </h4>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
                      {course.description}
                    </p>
                  </div>
                </div>

                {/* Footer with Level Badge & Action */}
                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#141f33]">
                  <span className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border ${course.levelBadgeColor}`}>
                    📊 {course.level}
                  </span>

                  <button className="text-xs font-mono font-bold text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Launch IDE</span>
                    <Play className="w-3 h-3 fill-cyan-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
