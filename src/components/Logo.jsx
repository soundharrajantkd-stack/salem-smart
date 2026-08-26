import React from 'react';

export default function Logo({ size = 'md', showText = true, className = '' }) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12 md:w-14 md:h-14',
    lg: 'w-16 h-16 md:w-20 md:h-20',
    xl: 'w-24 h-24 md:w-28 md:h-28',
    hero: 'w-32 h-32 md:w-40 md:h-40',
  };

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {/* Official Circular Logo Badge */}
      <div className={`relative flex-shrink-0 ${sizeClasses[size] || sizeClasses.md} group`}>
        {/* Soft Sky & Gold Ring Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 via-amber-400 to-sky-500 rounded-full blur-md opacity-30 group-hover:opacity-75 transition duration-300"></div>
        
        {/* Clean Circular Emblem Frame */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-sky-400 shadow-md bg-white flex items-center justify-center p-0.5 transform group-hover:scale-105 transition-transform duration-300">
          <img
            src="/images/logo.png"
            alt="Salem Smart Taekwondo Club Official Logo"
            className="w-full h-full object-contain rounded-full"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          {/* Fallback */}
          <div 
            style={{ display: 'none' }} 
            className="w-full h-full rounded-full bg-sky-900 text-amber-400 font-black items-center justify-center text-xs text-center p-1 border border-amber-400"
          >
            SSTKD
          </div>
        </div>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col justify-center">
          <span className="font-heading font-black tracking-wider text-slate-900 text-base md:text-lg uppercase leading-tight group-hover:text-sky-600 transition-colors">
            SALEM SMART
          </span>
          <span className="font-heading font-extrabold text-sky-600 text-xs md:text-sm tracking-widest uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></span>
            TAEKWONDO CLUB
          </span>
        </div>
      )}
    </div>
  );
}
