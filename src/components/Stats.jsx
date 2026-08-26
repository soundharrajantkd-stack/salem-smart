import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Medal, Calendar, Users } from 'lucide-react';

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      id: 'years',
      value: '8+',
      label: 'Years of Excellence',
      subtext: 'Founded May 2018',
      icon: Calendar,
      accent: 'from-sky-500 to-blue-600',
      badge: 'Legacy',
    },
    {
      id: 'national',
      value: 'National',
      label: 'Level Players',
      subtext: 'High-Level State & National Progression',
      icon: Users,
      accent: 'from-blue-600 to-indigo-600',
      badge: 'Elite Athletes',
    },
    {
      id: '2025',
      value: '2025',
      label: 'Overall 2nd Place',
      subtext: '34th District Championship',
      icon: Medal,
      accent: 'from-slate-400 to-slate-600',
      badge: 'Silver Medalists 🥈',
    },
    {
      id: '2026',
      value: '2026',
      label: 'Overall Champions',
      subtext: '35th District Championship',
      icon: Trophy,
      accent: 'from-amber-400 to-yellow-500',
      badge: 'Overall 1st Place 🏆🥇',
      isHighlight: true,
    },
  ];

  return (
    <section id="stats" ref={sectionRef} className="py-16 bg-sky-50/50 relative overflow-hidden border-y border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className={`relative group rounded-2xl p-6 sm:p-8 transition-all duration-500 transform ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${
                  stat.isHighlight
                    ? 'bg-gradient-to-b from-white via-amber-50/40 to-white border-2 border-amber-400 shadow-xl shadow-amber-500/10'
                    : 'bg-white border border-sky-100 shadow-sm hover:border-sky-300 hover:shadow-md'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Badge top right */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                    stat.isHighlight
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-extrabold'
                      : 'bg-sky-50 text-sky-700 border-sky-200 font-bold'
                  }`}>
                    {stat.badge}
                  </span>

                  <div className={`p-2.5 rounded-xl ${
                    stat.isHighlight ? 'bg-amber-100 text-amber-600 border border-amber-200' : 'bg-sky-50 text-sky-600 border border-sky-100'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Main Stat Number / Value */}
                <div className="space-y-1">
                  <div className={`text-4xl sm:text-5xl font-black tracking-tight font-heading ${
                    stat.isHighlight ? 'gold-gradient-text' : 'sky-gradient-text'
                  }`}>
                    {stat.value}
                  </div>
                  <div className="text-base sm:text-lg font-black uppercase text-slate-900 font-heading">
                    {stat.label}
                  </div>
                </div>

                {/* Subtext */}
                <p className="mt-3 text-xs text-slate-500 font-medium">
                  {stat.subtext}
                </p>

                {/* Highlight line */}
                <div className={`mt-4 h-1 w-12 rounded-full bg-gradient-to-r ${stat.accent} group-hover:w-full transition-all duration-500`}></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
