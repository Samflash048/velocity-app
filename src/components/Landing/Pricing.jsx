import React from 'react';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
      
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simple, Transparent <span className="text-brand-purple">Pricing.</span></h2>
        <p className="text-slate-400">Start for free, upgrade when you scale.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* FREE PLAN */}
        <div className="bg-slate-900/50 border border-white/5 p-8 rounded-2xl flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
          <p className="text-slate-400 text-sm mb-6">Perfect for learning the ropes.</p>
          <div className="text-3xl font-bold text-white mb-6">Free</div>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check size={16} className="text-brand-purple"/> Real-time Data</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check size={16} className="text-brand-purple"/> 5 Trades / Day</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check size={16} className="text-brand-purple"/> Basic Charting</li>
          </ul>
          
          <button className="w-full py-3 border border-white/10 rounded-lg text-white font-bold hover:bg-white/5 transition-colors">Get Started</button>
        </div>

        {/* PRO PLAN (Highlighted) */}
        <div className="bg-gradient-to-b from-brand-purple/20 to-slate-900 border border-brand-purple p-8 rounded-2xl flex flex-col relative transform md:-translate-y-4 shadow-2xl shadow-brand-purple/10">
          <div className="absolute top-0 right-0 bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
          <h3 className="text-xl font-bold text-white mb-2">Pro Trader</h3>
          <p className="text-slate-400 text-sm mb-6">For serious day traders.</p>
          <div className="text-3xl font-bold text-white mb-6">₦15,000<span className="text-base font-normal text-slate-400">/mo</span></div>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-white text-sm"><Check size={16} className="text-brand-success"/> Unlimited Trades</li>
            <li className="flex items-center gap-3 text-white text-sm"><Check size={16} className="text-brand-success"/> Level 2 Data</li>
            <li className="flex items-center gap-3 text-white text-sm"><Check size={16} className="text-brand-success"/> 0% Commission</li>
            <li className="flex items-center gap-3 text-white text-sm"><Check size={16} className="text-brand-success"/> Priority Support</li>
          </ul>
          
          <button className="w-full py-3 bg-brand-purple hover:bg-violet-600 rounded-lg text-white font-bold transition-colors shadow-lg">Upgrade to Pro</button>
        </div>

        {/* INSTITUTIONAL PLAN */}
        <div className="bg-slate-900/50 border border-white/5 p-8 rounded-2xl flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2">Institutional</h3>
          <p className="text-slate-400 text-sm mb-6">API access & dedicated servers.</p>
          <div className="text-3xl font-bold text-white mb-6">Custom</div>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check size={16} className="text-brand-purple"/> API Access</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check size={16} className="text-brand-purple"/> Dedicated Account Mgr</li>
            <li className="flex items-center gap-3 text-slate-300 text-sm"><Check size={16} className="text-brand-purple"/> White Labeling</li>
          </ul>
          
          <button className="w-full py-3 border border-white/10 rounded-lg text-white font-bold hover:bg-white/5 transition-colors">Contact Sales</button>
        </div>

      </div>
    </section>
  );
}