import React from 'react';
import { Calendar, Trophy, Medal, Sparkles, TrendingUp, ShieldCheck, Flame } from 'lucide-react';
import Logo from './Logo';

export default function About() {
  const timelineEvents = [
    {
      year: '2018',
      date: 'May 2018',
      title: 'Salem Smart Taekwondo Club Established',
      description: 'Founded with a mission to develop physical discipline, mental toughness, and athletic potential in Kothanur, Salem.',
      icon: Calendar,
      badge: 'Foundation',
      statusColor: 'border-sky-200 bg-sky-50 text-sky-700',
    },
    {
      year: '2025',
      date: '34th District Championship',
      title: 'Overall 2nd Place Silver Victory',
      description: 'Proven excellence across age categories, earning the Overall Second Place trophy at the 34th District Taekwondo Championship.',
      icon: Medal,
      badge: 'District Silver 🥈',
      statusColor: 'border-slate-300 bg-slate-100 text-slate-700',
    },
    {
      year: '2026',
      date: '35th District Championship',
      title: 'Overall 1st Place Champions',
      description: 'Reached the pinnacle of district competitive Taekwondo, clinching Overall 1st Place Champions title at the 35th District Championship.',
      icon: Trophy,
      badge: 'District Champions 🏆🥇',
      statusColor: 'border-amber-300 bg-amber-400 text-slate-950 font-black',
      isHighlight: true,
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Our Heritage & Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 tracking-tight">
            More Than Training. <br />
            <span className="sky-gradient-text">Building Champions.</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed pt-2">
            Established in May 2018, Salem Smart Taekwondo Club has been dedicated to developing discipline, confidence, strength, and competitive excellence. Over the years, our athletes have represented themselves at higher levels, with many progressing to national-level competition.
          </p>
        </div>

        {/* Progression Timeline Container */}
        <div className="mt-12 bg-gradient-to-b from-sky-50/50 via-white to-sky-50/30 rounded-3xl p-6 sm:p-10 border border-sky-100 shadow-xl relative">
          
          {/* Progression Banner Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-sky-100">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-sky-500 text-white shadow-md shadow-sky-500/20">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold uppercase text-slate-900 font-heading">
                  Milestones & Victory Progression
                </h3>
                <p className="text-xs text-slate-500">
                  From 2nd Place Contenders to Undisputed Overall Champions
                </p>
              </div>
            </div>

            {/* Emblem badge */}
            <div className="hidden sm:block">
              <Logo size="sm" showText={false} />
            </div>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-12 right-12 h-1 bg-gradient-to-r from-sky-200 via-sky-400 to-amber-400 z-0 transform -translate-y-12"></div>

            {timelineEvents.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.year}
                  className={`relative z-10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    item.isHighlight
                      ? 'bg-white border-2 border-amber-400 shadow-xl shadow-amber-500/10 transform md:-translate-y-2'
                      : 'bg-white border border-sky-100 shadow-sm hover:border-sky-300'
                  }`}
                >
                  {/* Top Row: Year Pill & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase border ${item.statusColor}`}>
                        {item.badge}
                      </span>
                      <div className={`p-3 rounded-xl ${item.isHighlight ? 'bg-amber-400 text-slate-950 font-extrabold' : 'bg-sky-50 text-sky-600 border border-sky-100'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Year & Title */}
                    <div className="space-y-2 mb-4">
                      <div className="text-xs font-bold text-sky-600 uppercase tracking-widest">{item.date}</div>
                      <h4 className="text-xl font-black uppercase text-slate-900 font-heading leading-snug">
                        {item.title}
                      </h4>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Progression Tag */}
                  {item.isHighlight && (
                    <div className="mt-6 pt-4 border-t border-amber-200 flex items-center justify-between text-xs font-bold text-amber-700">
                      <span className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-amber-500" />
                        Peak District Distinction
                      </span>
                      <span className="uppercase font-black bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded shadow-xs">1st Rank</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Progression Highlight Bar */}
          <div className="mt-10 p-4 rounded-2xl bg-white border border-sky-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-sky-600 flex-shrink-0" />
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                Continuous dedication, structured coaching, and athlete resolve propelled Salem Smart Taekwondo Club from <span className="text-slate-900 font-bold">2nd Place in 2025</span> to <span className="text-sky-600 font-extrabold">Overall Champions in 2026</span>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
