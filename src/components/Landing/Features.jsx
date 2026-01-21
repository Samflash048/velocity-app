import React from 'react';
// FIX: Added 'Quote' to this list
import { Globe, Zap, GraduationCap, TrendingUp, Quote } from 'lucide-react';

export default function Features() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Built for the <span className="text-brand-purple">Obsessed.</span></h2>
        <p className="text-slate-400">Everything you need to analyze, execute, and grow.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[500px]">
        
        {/* Box 1: Global Markets (Large Vertical) */}
        <div className="md:col-span-1 md:row-span-2 bg-slate-900/50 border border-white/5 p-8 rounded-2xl hover:border-brand-purple/50 transition-all group flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-brand-purple/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
            <Globe className="text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Global Access</h3>
          <p className="text-slate-400 mb-8">Trade Forex pairs, Crypto assets, and Commodities from a single wallet. No more switching apps.</p>
          
          <div className="mt-auto space-y-3">
            <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
              <span className="text-white text-sm">🇬🇧 GBP/USD</span>
              <span className="text-green-400 text-sm">+0.4%</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
              <span className="text-white text-sm">🇳🇬 NGN/USD</span>
              <span className="text-slate-400 text-sm">1,550.00</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
              <span className="text-white text-sm">₿ BTC/USDT</span>
              <span className="text-green-400 text-sm">+1.2%</span>
            </div>
          </div>
        </div>

        {/* Box 2: Speed */}
        <div className="md:col-span-2 bg-slate-900/50 border border-white/5 p-8 rounded-2xl hover:border-brand-purple/50 transition-all group relative">
          <div className="flex items-start justify-between">
            <div>
              <div className="w-12 h-12 bg-brand-success/20 rounded-lg flex items-center justify-center mb-6">
                <Zap className="text-brand-success" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Zero Latency Execution</h3>
              <p className="text-slate-400 max-w-md">Our engine matches orders in milliseconds. Slippage is a thing of the past.</p>
            </div>
          </div>
        </div>

        {/* Box 3: Trading Wisdom */}
        <div className="md:col-span-1 bg-gradient-to-br from-brand-purple to-indigo-900 border border-white/5 p-8 rounded-2xl flex flex-col justify-center relative overflow-hidden">
           {/* This line caused the error before because Quote wasn't imported */}
           <Quote className="absolute top-4 right-4 text-white/10 w-24 h-24" />
           <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
             <GraduationCap /> Pro Insight
           </h3>
           <p className="text-white/90 text-lg italic">
             "Amateurs think about how much they can make. Professionals think about how much they can lose."
           </p>
           <div className="mt-4 flex items-center gap-2">
             <div className="w-8 h-1 bg-white/30 rounded-full"></div>
             <p className="text-xs text-white/60 uppercase tracking-widest">Daily Wisdom</p>
           </div>
        </div>

        {/* Box 4: Analytics */}
        <div className="md:col-span-1 bg-slate-900/50 border border-white/5 p-8 rounded-2xl hover:border-brand-purple/50 transition-all">
          <TrendingUp className="text-brand-purple mb-4" />
          <h3 className="text-xl font-bold text-white">Advanced Charting</h3>
          <p className="text-slate-400 text-sm mt-2">Professional tools built directly into your dashboard.</p>
        </div>

      </div>
    </section>
  );
}