import React, { useState } from 'react';
import { Search, Star, TrendingUp, TrendingDown } from 'lucide-react';
import TradeModal from '../components/Dashboard/TradeModal';

// Simulated Market Data
const MARKET_DATA = [
  { id: 1, symbol: 'BTC/USD', name: 'Bitcoin', price: 64230.50, change: 2.4, type: 'Crypto' },
  { id: 2, symbol: 'ETH/USD', name: 'Ethereum', price: 3450.12, change: -1.2, type: 'Crypto' },
  { id: 3, symbol: 'GBP/USD', name: 'British Pound', price: 1.2640, change: 0.15, type: 'Forex' },
  { id: 4, symbol: 'XAU/USD', name: 'Gold', price: 2340.00, change: 1.1, type: 'Commodity' },
  { id: 5, symbol: 'USD/NGN', name: 'US Dollar / Naira', price: 1550.00, change: 0.05, type: 'Forex' },
  { id: 6, symbol: 'SOL/USD', name: 'Solana', price: 145.20, change: 5.6, type: 'Crypto' },
  { id: 7, symbol: 'EUR/USD', name: 'Euro', price: 1.0850, change: -0.02, type: 'Forex' },
];

export default function MarketsPage() {
  const [filter, setFilter] = useState('All'); 
  const [searchTerm, setSearchTerm] = useState('');
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);

  const filteredData = MARKET_DATA.filter(asset => {
    const matchesCategory = filter === 'All' || asset.type === filter;
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          asset.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto text-white">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Market Watch</h1>
          <p className="text-slate-400 text-sm">Real-time prices for global assets.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-brand-purple w-48 text-white"
            />
          </div>
          <div className="flex bg-slate-900 rounded-lg p-1 border border-white/10">
            {['All', 'Crypto', 'Forex'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                  filter === cat ? 'bg-brand-purple text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-xs uppercase text-slate-400 font-medium">
            <tr>
              <th className="px-6 py-4">Asset</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">24h Change</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredData.map((asset) => (
              <tr key={asset.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-colors">
                      <Star size={16} />
                    </div>
                    <div>
                      <div className="font-bold text-white">{asset.symbol}</div>
                      <div className="text-xs text-slate-500">{asset.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-slate-200">
                  {asset.type === 'Forex' ? asset.price.toFixed(4) : '$' + asset.price.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <div className={`flex items-center gap-1 text-sm font-medium ${asset.change >= 0 ? 'text-brand-success' : 'text-brand-danger'}`}>
                    {asset.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {Math.abs(asset.change)}%
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => setIsTradeModalOpen(true)}
                    className="bg-white/5 hover:bg-brand-purple text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
                  >
                    Trade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <TradeModal isOpen={isTradeModalOpen} onClose={() => setIsTradeModalOpen(false)} />
    </div>
  );
}