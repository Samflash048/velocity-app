import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

// Fake Data for the Pie Chart
const ASSET_DATA = [
  { name: 'Crypto', value: 45, color: '#7c3aed' },   // Purple
  { name: 'Forex', value: 30, color: '#10b981' },    // Green
  { name: 'Commodities', value: 15, color: '#f59e0b' }, // Yellow
  { name: 'Cash', value: 10, color: '#64748b' },     // Grey
];

// Fake Holdings List
const HOLDINGS = [
  { asset: 'Bitcoin', symbol: 'BTC', amount: '0.45', value: '28,950.00', change: '+2.4%' },
  { asset: 'Ethereum', symbol: 'ETH', amount: '12.5', value: '14,200.00', change: '-1.1%' },
  { asset: 'US Dollar', symbol: 'USD', amount: '5,000', value: '5,000.00', change: '0.0%' },
  { asset: 'Gold', symbol: 'XAU', amount: '10 Oz', value: '23,400.00', change: '+0.8%' },
];

export default function PortfolioPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto text-white">
      <h1 className="text-2xl font-bold mb-8">Asset Allocation</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: The Chart */}
        <div className="lg:col-span-1 bg-slate-900 border border-white/5 rounded-xl p-6 flex flex-col items-center justify-center min-h-[400px]">
          <h3 className="text-slate-400 text-sm font-medium mb-4 w-full text-left">Distribution</h3>
          
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ASSET_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ASSET_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ffffff10', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-slate-400 text-sm">Total Net Worth</p>
            <h2 className="text-3xl font-bold text-white">₦ 4,250,000</h2>
          </div>
        </div>

        {/* RIGHT COLUMN: Detailed List */}
        <div className="lg:col-span-2 bg-slate-900 border border-white/5 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-bold text-white">Your Assets</h3>
            <button className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded transition-colors">
              Download Report
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-xs uppercase text-slate-400 font-medium">
                <tr>
                  <th className="px-6 py-4">Asset</th>
                  <th className="px-6 py-4">Balance</th>
                  <th className="px-6 py-4">Value (USD)</th>
                  <th className="px-6 py-4">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {HOLDINGS.map((item, index) => (
                  <tr key={index} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-purple/20 flex items-center justify-center text-xs font-bold text-brand-purple">
                          {item.symbol[0]}
                        </div>
                        <div>
                          <div className="font-bold text-white">{item.asset}</div>
                          <div className="text-xs text-slate-500">{item.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-mono text-sm">{item.amount}</td>
                    <td className="px-6 py-4 text-white font-bold font-mono">${item.value}</td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-1 text-sm font-medium ${item.change.includes('+') ? 'text-brand-success' : 'text-slate-400'}`}>
                        {item.change.includes('+') ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {item.change}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}