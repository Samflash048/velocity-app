import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO: Links back to Top of Landing Page */}
        <Link to="/" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center group-hover:bg-violet-600 transition-colors">
            <span className="text-white font-bold text-xl">V</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight group-hover:text-white/90 transition-colors">Velocity</span>
        </Link>

        {/* NAVIGATION LINKS (Scroll Anchors) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#markets" className="hover:text-white transition-colors">Markets</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        {/* AUTH BUTTONS */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-slate-300 hover:text-white font-medium text-sm">
            Sign In
          </Link>
          <Link to="/login" className="bg-brand-purple hover:bg-violet-600 text-white px-5 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-all">
            Start Trading <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </nav>
  );
}