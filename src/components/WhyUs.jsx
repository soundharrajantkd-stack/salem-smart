import React from 'react';
import { Shield, Trophy, Dumbbell, HeartHandshake, CheckCircle2, Zap } from 'lucide-react';

export default function WhyUs() {
  const features = [
    {
      icon: '🥋',
      lucideIcon: Shield,
      title: 'Professional Training',
      description: 'Structured Taekwondo training focused on skill, discipline, and growth for beginner to advance levels.',
      highlight: 'Systematic Belt Curriculum',
      accentColor: 'bg-sky-50 border-sky-200 text-sky-600',
    },
    {
      icon: '🏆',
      lucideIcon: Trophy,
      title: 'Competitive Excellence',
      description: 'Guidance and preparation for athletes who aim to compete and achieve at district, state, and national tournaments.',
      highlight: 'Proven Championship Results',
      accentColor: 'bg-amber-50 border-amber-200 text-amber-600',
    },
    {
      icon: '💪',
      lucideIcon: Dumbbell,
      title: 'Strength & Confidence',
      description: 'Training that develops physical fitness, agility, core strength, self-defense readiness, and unwavering confidence.',
      highlight: 'Peak Athletic Fitness',
      accentColor: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    },
    {
      icon: '🤝',
      lucideIcon: HeartHandshake,
      title: 'Discipline & Character',
      description: 'Helping students build respect, focus, emotional self-control, humility, and strong moral character in everyday life.',
      highlight: 'Indomitable Martial Spirit',
      accentColor: 'bg-indigo-50 border-indigo-200 text-indigo-600',
    },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden border-t border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5 text-sky-600" />
            <span>The SSTKD Difference</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 tracking-tight">
            Why Train <span className="sky-gradient-text">With Us</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Empowering students of all ages with world-class martial arts instruction and lifelong character values.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((item) => {
            const LucideIcon = item.lucideIcon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-8 border border-sky-100 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Emoji & Icon Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-3xl">{item.icon}</div>
                    <div className={`p-3 rounded-2xl border ${item.accentColor}`}>
                      <LucideIcon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-black uppercase text-slate-900 font-heading group-hover:text-sky-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Highlight Feature Tag */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-slate-500 group-hover:text-sky-600 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  <span>{item.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
