import React from 'react';
import { TrendingUp, DollarSign, Activity } from 'lucide-react';

// Added 'balance' to the props
export default function StatsGrid({ currency, rate, balance }) {
  
  const formatMoney = (amount) => {
    if (currency === 'USD') {
      const val = amount / rate;
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
    }
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
  };

  const DAILY_PROFIT = 125400;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      
      {/* Card 1: Total Balance (Dynamic) */}
      <div className="bg-slate-900 border border-white/5 p-6 rounded-xl hover:border-brand-purple/50 transition-colors relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <DollarSign size={64} />
        </div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="p-2 bg-brand-purple/20 rounded-lg">
            <DollarSign className="text-brand-purple" size={20} />
          </div>
          <span className="text-xs font-medium px-2 py-1 bg-brand-success/20 text-brand-success rounded">+12.5%</span>
        </div>
        <p className="text-slate-400 text-sm mb-1">Total Balance</p>
        <h3 className="text-2xl font-bold text-white transition-all duration-300">
          {formatMoney(balance)}
        </h3>
      </div>

      {/* Card 2: 24h Profit (Static for now) */}
      <div className="bg-slate-900 border border-white/5 p-6 rounded-xl hover:border-brand-purple/50 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-brand-success/20 rounded-lg">
            <TrendingUp className="text-brand-success" size={20} />
          </div>
          <span className="text-xs font-medium text-slate-400">Today</span>
        </div>
        <p className="text-slate-400 text-sm mb-1">24h Profit</p>
        <h3 className="text-2xl font-bold text-white transition-all duration-300">
          + {formatMoney(DAILY_PROFIT)}
        </h3>
      </div>

      {/* Card 3 */}
      <div className="bg-slate-900 border border-white/5 p-6 rounded-xl hover:border-brand-purple/50 transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Activity className="text-blue-500" size={20} />
          </div>
          <span className="text-xs font-medium px-2 py-1 bg-slate-800 text-slate-300 rounded">Active</span>
        </div>
        <p className="text-slate-400 text-sm mb-1">Open Positions</p>
        <h3 className="text-2xl font-bold text-white">4 Active Trades</h3>
      </div>
    </div>
  );
}