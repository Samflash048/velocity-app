import React, { useState } from 'react';
import { X, ArrowRight, Wallet } from 'lucide-react';

// Added 'onTrade' prop
export default function TradeModal({ isOpen, onClose, onTrade }) {
  const [type, setType] = useState('buy');
  const [amount, setAmount] = useState('');

  if (!isOpen) return null;

  // New Submit Handler
  const handleSubmit = () => {
    if (!amount) return; // Don't submit empty
    onTrade(type, parseFloat(amount)); // Send data back to Dashboard
    setAmount(''); // Reset form
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl">
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">New Order</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-slate-800 p-1 rounded-lg mb-6">
          <button onClick={() => setType('buy')} className={`py-2 text-sm font-bold rounded-md transition-all ${type === 'buy' ? 'bg-brand-success text-white' : 'text-slate-400 hover:text-white'}`}>Buy</button>
          <button onClick={() => setType('sell')} className={`py-2 text-sm font-bold rounded-md transition-all ${type === 'sell' ? 'bg-brand-danger text-white' : 'text-slate-400 hover:text-white'}`}>Sell</button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1 block">Amount (USD)</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-500">$</span>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 pl-8 text-white focus:outline-none focus:border-brand-purple"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 flex items-center justify-between text-sm">
            <span className="text-slate-400">Available Margin:</span>
            <div className="flex items-center gap-2 text-white font-medium">
              <Wallet size={14} className="text-brand-purple" />
              $2,450.00
            </div>
          </div>

          <button 
            onClick={handleSubmit} // Call our new function
            className={`w-full py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 mt-4 transition-all ${type === 'buy' ? 'bg-brand-success hover:bg-emerald-600' : 'bg-brand-danger hover:bg-rose-600'}`}
          >
            Confirm {type === 'buy' ? 'Buy' : 'Sell'} Order <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}