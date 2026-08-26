import React from 'react';
import { Shield, Trophy, ChevronRight, Award, Flame, ArrowDown } from 'lucide-react';
import Logo from './Logo';

export default function Hero() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50">
      {/* Subtle Sky Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(#0284C7_1px,transparent_1px)] [background-size:28px_28px]"></div>
      
      {/* Sky Blue Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sky-200 text-sky-700 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-ping"></span>
              <Award className="w-4 h-4 text-sky-600" />
              <span>Est. May 2018 • Kothanur, Salem</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-slate-900 uppercase leading-[1.05]">
                SALEM SMART <br />
                <span className="sky-gradient-text">TAEKWONDO CLUB</span>
              </h1>
              <p className="text-sky-600 font-heading font-extrabold text-lg sm:text-2xl tracking-wide uppercase pt-1">
                8 Years of Discipline. Dedication. Excellence.
              </p>
            </div>

            {/* Supporting Text */}
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Building confident athletes, strong minds, and future champions through the art of Taekwondo.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => handleScroll('about')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-extrabold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-sky-500 via-sky-400 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Explore Our Journey</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => handleScroll('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-extrabold text-sm uppercase tracking-wider text-slate-800 bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 shadow-sm transition-all duration-300 cursor-pointer"
              >
                <span>Contact Us</span>
              </button>
            </div>

            {/* Quick Hero Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-sky-100 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                  <Trophy className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-500 uppercase font-semibold">2026 Title</div>
                  <div className="text-sm font-extrabold text-slate-900">District Champions</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-600">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-500 uppercase font-semibold">Level</div>
                  <div className="text-sm font-extrabold text-slate-900">National Competitors</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                  <Flame className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-500 uppercase font-semibold">Legacy</div>
                  <div className="text-sm font-extrabold text-slate-900">Since 2018</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Visual / Full View Photo Display Container */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            
            {/* Visual Container */}
            <div className="relative w-full">
              
              {/* Soft Ambient Glow */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-sky-400/20 via-blue-500/20 to-amber-400/20 blur-xl opacity-60 animate-pulse-glow"></div>

              {/* Main Photo Card - FULL VIEW Image Display */}
              <div className="relative rounded-2xl overflow-hidden border border-sky-200 bg-white shadow-2xl shadow-sky-900/10 p-2 sm:p-3">
                
                {/* Responsive Full View Image Container */}
                <div className="relative w-full overflow-hidden rounded-xl bg-slate-100 flex items-center justify-center">
                  <img
                    src="/images/hero.jpg"
                    alt="Salem Smart Taekwondo Club Team Athlete Photo"
                    className="w-full h-auto max-h-[460px] sm:max-h-[540px] object-contain object-center rounded-xl"
                    onError={(e) => {
                      e.target.src = '/images/hero.png';
                    }}
                  />
                </div>

                {/* Floating Official Emblem Badge */}
                <div className="absolute top-5 right-5 glass-panel p-2 rounded-2xl border border-sky-200 shadow-lg animate-float">
                  <Logo size="md" showText={false} />
                </div>

                {/* Floating Champion Badge */}
                <div className="mt-3 p-3.5 rounded-xl bg-gradient-to-r from-sky-50 via-white to-sky-50 border border-sky-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-400 text-slate-950 font-black">
                      🥇
                    </div>
                    <div>
                      <div className="text-xs font-bold text-sky-600 uppercase tracking-widest">District Champions</div>
                      <div className="text-base font-black text-slate-900">35th Championship 2026</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-sky-500 text-white shadow-xs">
                    Overall 1st
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 text-center flex flex-col items-center justify-center">
          <button 
            onClick={() => handleScroll('stats')}
            className="text-slate-500 hover:text-sky-600 transition-colors flex flex-col items-center gap-1 cursor-pointer group"
          >
            <span className="text-xs uppercase font-semibold tracking-widest group-hover:text-sky-600">Discover More</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-sky-500" />
          </button>
        </div>

      </div>
    </section>
  );
}
