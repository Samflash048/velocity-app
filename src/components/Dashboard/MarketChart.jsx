import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '09:00', value: 4000 },
  { time: '10:00', value: 3000 },
  { time: '11:00', value: 5000 },
  { time: '12:00', value: 2780 },
  { time: '13:00', value: 1890 },
  { time: '14:00', value: 6390 },
  { time: '15:00', value: 7490 },
  { time: '16:00', value: 5200 },
];

export default function MarketChart() {
  return (
    <div className="bg-slate-900 border border-white/5 p-6 rounded-xl mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-white">Market Overview (BTC/USD)</h3>
        <div className="flex gap-2">
          {['1H', '1D', '1W', '1M', '1Y'].map((tf) => (
            <button key={tf} className="px-3 py-1 text-xs font-medium rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
              {tf}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ffffff10', borderRadius: '8px' }}
              itemStyle={{ color: '#7c3aed' }}
            />
            <Area type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}