import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Achievements from './components/Achievements';
import Coaches from './components/Coaches';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <main>
        <Hero />
        <Stats />
        <About />
        <Achievements />
        <Coaches />
        <WhyUs />
        <Gallery />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
