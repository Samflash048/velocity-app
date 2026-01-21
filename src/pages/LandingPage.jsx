import React from 'react';
import Navbar from '../components/Landing/Navbar';
import HeroVisual from '../components/Landing/HeroVisual';
import Ticker from '../components/Landing/Ticker';
import Features from '../components/Landing/Features';
import Pricing from '../components/Landing/Pricing'; // <--- Import Pricing

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-purple selection:text-white overflow-hidden font-sans">
      <Navbar />
      
      {/* SECTION 1: HERO (ID="markets" points here for now) */}
      <div id="markets" className="pt-32 pb-10 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Trade Global Markets <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-success">
            at Light Speed.
          </span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Experience the professional dashboard for Forex, Crypto, and Commodities. 
          Zero latency. Institutional grade data.
        </p>

        <HeroVisual />  
      </div>

      <Ticker />

      {/* SECTION 2: FEATURES */}
      <div id="features">
        <Features />
      </div>

      {/* SECTION 3: PRICING (New!) */}
      <Pricing />
      
      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2026 Velocity Markets. All rights reserved.</p>
      </footer>

    </div>
  );
}