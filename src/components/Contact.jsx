import React from 'react';
import { MapPin, Phone, MessageSquare, ExternalLink, Compass } from 'lucide-react';
import Logo from './Logo';

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export default function Contact() {
  const coachesContact = [
    {
      role: 'Head Coach',
      name: 'C. Manikandan',
      phone: '9942245143',
      rawPhone: '919942245143',
    },
    {
      role: 'Assistant Coach',
      name: 'K. Arumugam',
      phone: '8344231375',
      rawPhone: '918344231375',
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-sky-50/50 relative overflow-hidden border-t border-sky-100">
      {/* Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-sky-600" />
            <span>Join Salem Smart Taekwondo</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 tracking-tight">
            Begin Your <span className="sky-gradient-text">Journey</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Visit our training dojang in Kothanur, Salem, or get in touch directly with our leadership coaches.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Coach Cards & Social Links */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Location Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-md space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-sky-500 text-white font-black shadow-md shadow-sky-500/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-black uppercase text-sky-600 tracking-widest">Training Academy Location</span>
                  <h3 className="text-2xl font-black uppercase text-slate-900 font-heading">
                    Kothanur, Salem
                  </h3>
                  <p className="text-sm text-slate-600">Tamil Nadu, India</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.app.goo.gl/6rzAdz1pt6L9bEz68?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider text-white bg-sky-500 hover:bg-sky-600 shadow-md shadow-sky-500/20 transition-all hover:scale-[1.02]"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Coach Contacts Cards */}
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase text-sky-700 tracking-widest px-2">
                Direct Coach Contacts
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {coachesContact.map((coach) => (
                  <div key={coach.name} className="bg-white rounded-2xl p-5 border border-sky-100 shadow-sm space-y-4 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                        {coach.role}
                      </span>
                      <h4 className="text-lg font-black uppercase text-slate-900 font-heading mt-2">
                        {coach.name}
                      </h4>
                      <p className="text-xs font-bold text-sky-600 mt-0.5">
                        📞 +91 {coach.phone}
                      </p>
                    </div>

                    {/* Action Buttons: Call & WhatsApp */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <a
                        href={`tel:${coach.phone}`}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-black uppercase bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-sky-400" />
                        <span>Call</span>
                      </a>

                      <a
                        href={`https://wa.me/${coach.rawPhone}?text=Hello%20Coach%20${encodeURIComponent(coach.name)},%20I%20want%20to%20inquire%20about%20Salem%20Smart%20Taekwondo%20Club%20training.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-black uppercase bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Instagram Connect */}
            <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="p-3 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 text-white">
                  <InstagramIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-black uppercase text-slate-900 font-heading">
                    Follow Our Official Instagram
                  </h4>
                  <p className="text-xs text-slate-500">
                    @salem_smart_taekwondo__club
                  </p>
                </div>
              </div>

              <a
                href="https://www.instagram.com/salem_smart_taekwondo__club/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-slate-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors flex items-center gap-2"
              >
                <span>Visit Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive View Container */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white rounded-3xl p-3 border border-sky-200 overflow-hidden shadow-xl">
              <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
                {/* Embed Map Iframe for Salem */}
                <iframe
                  title="Salem Smart Taekwondo Club Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.562305541018!2d78.140000!3d11.660000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDM5JzM2LjAiTiA3OMKwMDgnMjQuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 transition-all duration-500"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                {/* Floating Overlay Badge on Map */}
                <div className="absolute top-4 left-4 glass-panel p-3 rounded-2xl border border-sky-200 backdrop-blur-md flex items-center gap-3 shadow-md">
                  <Logo size="sm" showText={false} />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 uppercase">Salem Smart TKD</div>
                    <div className="text-[10px] text-sky-600 font-bold uppercase">Kothanur, Salem</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-sky-100 text-center shadow-xs">
              <p className="text-xs text-slate-600 font-medium">
                Regular daily evening classes & weekend intensive sparring sessions available for all age groups.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
