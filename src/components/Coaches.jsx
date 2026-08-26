import React from 'react';
import { UserCheck, PhoneCall } from 'lucide-react';

export default function Coaches() {
  const coaches = [
    {
      role: 'HEAD COACH',
      name: 'C. Manikandan',
      phone: '9942245143',
      image: '/images/coach_manikandan.png',
      badge: 'Master Instructor',
      experience: 'Head Coach & Founder',
      specialty: 'Kumite Sparring Strategy & High-Performance Conditioning',
      isHead: true,
    },
    {
      role: 'ASSISTANT COACH',
      name: 'K. Arumugam',
      phone: '8344231375',
      image: '/images/coach_arumugam.png',
      badge: 'Certified Instructor',
      experience: 'Assistant Coach',
      specialty: 'Poomsae Technical Precision & Youth Development',
      isHead: false,
    },
  ];

  return (
    <section id="coaches" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-sky-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest">
            <UserCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Leadership & Mentorship</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 tracking-tight">
            Our Master <span className="sky-gradient-text">Coaches</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Dedicated martial arts instructors committed to technical discipline, athlete safety, and championship mindset.
          </p>
        </div>

        {/* Coaches Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {coaches.map((coach) => (
            <div
              key={coach.name}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center transition-all duration-300 group ${
                coach.isHead
                  ? 'bg-gradient-to-b from-white via-sky-50/40 to-white border-2 border-sky-400 shadow-xl shadow-sky-500/10'
                  : 'bg-white border border-sky-100 shadow-md hover:border-sky-300'
              }`}
            >
              {/* Photo Frame Container - Full View Framing */}
              <div className="relative w-full sm:w-48 h-60 sm:h-64 flex-shrink-0 rounded-2xl overflow-hidden border border-sky-200 shadow-md bg-slate-50 group">
                <img
                  src={coach.image}
                  alt={`${coach.name} - ${coach.role}`}
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div 
                  style={{ display: 'none' }}
                  className="w-full h-full flex-col items-center justify-center bg-sky-50 text-slate-500 p-4 text-center"
                >
                  <UserCheck className="w-12 h-12 text-sky-600 mb-2" />
                  <span className="text-xs font-bold uppercase">{coach.role}</span>
                  <span className="text-sm font-black text-slate-900">{coach.name}</span>
                </div>

                {/* Role Overlay Badge */}
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-slate-900/90 text-amber-400 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                  {coach.badge}
                </div>
              </div>

              {/* Coach Information */}
              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-sky-600">
                    {coach.role}
                  </span>
                  <h3 className="text-2xl font-black uppercase text-slate-900 font-heading mt-1">
                    {coach.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 mt-0.5">
                    {coach.experience}
                  </p>
                </div>

                {/* Specialty */}
                <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100 text-xs text-slate-700">
                  <span className="font-bold text-sky-700 block mb-0.5 uppercase tracking-wide">Focus & Expertise</span>
                  {coach.specialty}
                </div>

                {/* Direct Action Contact */}
                <div className="pt-2">
                  <a
                    href={`tel:${coach.phone}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider text-white bg-sky-500 hover:bg-sky-600 shadow-md shadow-sky-500/20 transition-all hover:scale-105"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Coach: {coach.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coach Training Note */}
        <div className="mt-12 text-center text-xs text-slate-500 max-w-xl mx-auto">
          Both Head Coach C. Manikandan and Assistant Coach K. Arumugam actively lead every training session to ensure personalized athlete growth, injury prevention, and competitive readiness.
        </div>

      </div>
    </section>
  );
}
