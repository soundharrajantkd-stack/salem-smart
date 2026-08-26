import React from 'react';
import { Trophy, Sparkles, PlusCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Achievements() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0284C7', '#F59E0B', '#38BDF8', '#0369A1'],
    });
  };

  return (
    <section id="achievements" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden border-t border-sky-100">
      {/* Glow Effects */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-sky-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5 text-sky-600" />
            <span>Honors & Titles</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 tracking-tight">
            Championship <span className="sky-gradient-text">Achievements</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Documenting our official district standings and team competition milestones.
          </p>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: 2025 34th District Championship */}
          <div className="bg-white rounded-3xl p-8 border border-sky-100 shadow-md hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                  Silver Distinction
                </span>
                <div className="text-4xl">🥈</div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-extrabold text-sky-600 uppercase tracking-widest">
                  Year 2025
                </div>
                <h3 className="text-2xl font-black uppercase text-slate-900 font-heading leading-tight group-hover:text-sky-600 transition-colors">
                  34th District Taekwondo Championship
                </h3>
                <div className="inline-block pt-2">
                  <span className="text-lg font-extrabold text-slate-800 uppercase bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
                    Overall Second Place
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                Demonstrated outstanding team performance and athletic technique across categories to secure 2nd place overall in the 34th District Championship.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>District Level</span>
              <span className="font-bold text-slate-700">Official Award</span>
            </div>
          </div>

          {/* Card 2: 2026 35th District Championship (HIGHLIGHT) */}
          <div className="relative rounded-3xl p-8 bg-gradient-to-b from-white via-sky-50/50 to-white border-2 border-sky-400 shadow-xl shadow-sky-500/10 flex flex-col justify-between transform hover:-translate-y-1 transition-all duration-300">
            {/* Top Badge */}
            <div className="absolute -top-3 right-8 px-4 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-widest shadow-md">
              Current Champions
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-sky-100 text-sky-700 border border-sky-200">
                  Gold Trophy 🏆
                </span>
                <div className="text-4xl flex items-center gap-1">
                  <span>🏆</span>
                  <span>🥇</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-black text-sky-600 uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  <span>Year 2026</span>
                </div>
                <h3 className="text-2xl font-black uppercase text-slate-900 font-heading leading-tight sky-gradient-text">
                  35th District Taekwondo Championship
                </h3>
                <div className="pt-2">
                  <span className="text-lg font-black text-white uppercase bg-gradient-to-r from-sky-500 via-sky-400 to-blue-600 px-4 py-1.5 rounded-xl shadow-md inline-block">
                    Overall First Place Champions
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                Crowned Undisputed Overall Champions at the 35th District Taekwondo Championship 2026, capturing top honors and showcasing elite competitive martial arts skill.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-sky-100 flex items-center justify-between">
              <span className="text-xs font-bold text-sky-700">District Champions</span>
              <button
                onClick={triggerConfetti}
                className="px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>Celebrate</span>
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Future Achievements Space */}
          <div className="bg-white rounded-3xl p-8 border border-dashed border-sky-200 shadow-sm hover:border-sky-400 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-500 border border-slate-200">
                  Upcoming Milestones
                </span>
                <div className="p-3 rounded-full bg-sky-50 text-sky-600">
                  <PlusCircle className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Future Championships
                </div>
                <h3 className="text-xl font-black uppercase text-slate-800 font-heading leading-tight group-hover:text-sky-600 transition-colors">
                  Next Chapter of Excellence
                </h3>
                <div className="pt-2">
                  <span className="text-sm font-bold text-slate-600 uppercase bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
                    State & National Stage
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                As our athletes continue intensive daily dojang training, new victory titles and tournament medals will be documented here.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Salem Smart TKD</span>
              <span className="font-semibold text-slate-500">Reserved Space</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
