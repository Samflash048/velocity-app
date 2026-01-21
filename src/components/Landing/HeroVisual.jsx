import React from 'react';
import { TrendingUp, Activity, Globe } from 'lucide-react';

export default function HeroVisual() {
  return (
    <div className="relative mt-16 mx-auto max-w-5xl perspective-1000">
      
      {/* The Glow Effect behind the card */}
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple to-brand-success rounded-xl blur-2xl opacity-30 animate-pulse"></div>

      {/* The Tilted Card */}
      <div className="relative bg-brand-dark border border-white/10 rounded-xl shadow-2xl overflow-hidden transform rotate-x-12 hover:rotate-x-0 transition-transform duration-700 ease-out">
        
        {/* Fake Browser Header */}
        <div className="h-8 bg-slate-900/50 border-b border-white/5 flex items-center px-4 gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
        </div>

        {/* Fake Dashboard Content */}
        <div className="p-6 grid grid-cols-3 gap-6 opacity-90">
          
          {/* Left Column: Sidebar placeholder */}
          <div className="col-span-1 space-y-4">
            <div className="h-32 bg-slate-800/50 rounded-lg border border-white/5 p-4">
              <div className="flex items-center gap-2 mb-2 text-brand-purple">
                <Activity size={16} /> <span className="text-xs font-bold">LIVE MARKET</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-slate-700/50 rounded"></div>
                <div className="h-2 w-3/4 bg-slate-700/50 rounded"></div>
                <div className="h-2 w-1/2 bg-slate-700/50 rounded"></div>
              </div>
            </div>
            <div className="h-20 bg-slate-800/50 rounded-lg border border-white/5"></div>
          </div>

          {/* Right Column: Chart placeholder */}
          <div className="col-span-2 bg-slate-800/30 rounded-lg border border-white/5 p-4 flex flex-col justify-between h-64 relative overflow-hidden">
            {/* Fake Chart Lines */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-purple/20 to-transparent"></div>
            <svg className="absolute bottom-0 left-0 right-0 w-full h-32 stroke-brand-purple fill-none stroke-2" viewBox="0 0 100 20">
              <path d="M0 15 Q 10 5 20 12 T 40 8 T 60 14 T 80 5 T 100 10" />
            </svg>
            
            <div className="flex justify-between items-start z-10">
              <div>
                <p className="text-xs text-slate-400">Total Balance (NGN)</p>
                <h3 className="text-2xl font-bold text-white">₦ 4,250,000.00</h3>
              </div>
              <div className="px-2 py-1 bg-brand-success/20 text-brand-success text-xs rounded font-bold flex items-center gap-1">
                <TrendingUp size={12} /> +2.4%
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}