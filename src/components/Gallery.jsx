import React, { useState } from 'react';
import { Camera, Eye, X, ChevronRight, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryItems = [
    {
      id: 1,
      title: '35th District Championship Trophy Victory',
      category: 'champions',
      categoryLabel: 'Champions',
      image: '/images/hero.jpg',
      caption: 'Salem Smart Taekwondo Club athletes celebrating 2026 Overall First Place Championship trophy victory.',
    },
    {
      id: 2,
      title: '34th District Championship Trophy Victory',
      category: 'champions',
      categoryLabel: 'Champions',
      image: '/images/SSTC.jpg',
      caption: 'Salem Smart Taekwondo Club athletes celebrating 2025 Overall Second Place Championship trophy victory.',
    },

  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5 text-sky-600" />
            <span>Action Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 tracking-tight">
            Club Action <span className="sky-gradient-text">Gallery</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            A visual glance into our high-energy dojang training, sparring matches, and championship trophy celebrations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { key: 'all', label: 'All Photos' },
            { key: 'champions', label: 'Trophies & Medals' },
            { key: 'sparring', label: 'Sparring Action' },
            { key: 'training', label: 'Dojang Practice' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${activeFilter === tab.key
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'bg-white text-slate-700 border border-sky-100 hover:bg-sky-50 hover:text-sky-600'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Photo Grid Container - FULL VIEW Image Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-2xl overflow-hidden bg-white border border-sky-100 shadow-md hover:shadow-xl hover:border-sky-300 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 p-2 flex flex-col justify-between"
            >
              {/* Full View Responsive Image Box */}
              <div className="w-full min-h-[260px] sm:min-h-[300px] rounded-xl overflow-hidden bg-slate-50 relative flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto max-h-[340px] object-contain object-center group-hover:scale-105 transition-transform duration-500 rounded-xl"
                  onError={(e) => {
                    e.target.src = '/images/hero.jpg';
                  }}
                />

                {/* Top Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/80 text-amber-400 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                  {item.categoryLabel}
                </div>

                {/* Eye Icon Hover Overlay */}
                <div className="absolute inset-0 bg-sky-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
                  <div className="p-3.5 rounded-full bg-sky-500 text-white shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Caption Title Bar */}
              <div className="p-3 pt-4">
                <h3 className="text-base font-black text-slate-900 uppercase font-heading leading-tight group-hover:text-sky-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-normal">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Gallery Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setSelectedImage(galleryItems[0])}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-slate-800 bg-white hover:bg-sky-50 border border-sky-200 hover:border-sky-400 shadow-md transition-all cursor-pointer hover:scale-105"
          >
            <ImageIcon className="w-4 h-4 text-sky-600" />
            <span>View Full Gallery (Interactive Preview)</span>
            <ChevronRight className="w-4 h-4 text-sky-600" />
          </button>
        </div>

      </div>

      {/* Lightbox Modal - FULL VIEW Full-Screen Image Display */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl border border-sky-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-900/80 text-white hover:text-amber-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Image - FULL VIEW */}
            <div className="w-full max-h-[75vh] bg-slate-100 flex items-center justify-center p-4">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
            </div>

            {/* Modal Footer Description */}
            <div className="p-6 sm:p-8 bg-white border-t border-sky-100 space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-sky-500 text-white font-black text-xs uppercase">
                  {selectedImage.categoryLabel}
                </span>
                <span className="text-xs text-slate-500 uppercase font-semibold">Salem Smart Taekwondo Club Archive</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 uppercase font-heading">
                {selectedImage.title}
              </h3>
              <p className="text-sm text-slate-600">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
