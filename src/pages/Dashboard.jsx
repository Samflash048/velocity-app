import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  LineChart, 
  Wallet, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  ChevronDown,
  RefreshCcw,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

// IMPORTS
import StatsGrid from '../components/Dashboard/StatsGrid';
import MarketChart from '../components/Dashboard/MarketChart';
import TradeModal from '../components/Dashboard/TradeModal';
import MarketsPage from './MarketsPage'; 
import PortfolioPage from './PortfolioPage'; // <--- Restored
import SettingsPage from './SettingsPage';   // <--- Restored

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currency, setCurrency] = useState('NGN'); 
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);

  // 1. THE BANK: We store the balance here (Base: NGN)
  const [balance, setBalance] = useState(4250000); 

  const RATE = 1550; // 1 USD = 1550 NGN

  const toggleCurrency = () => {
    setCurrency(prev => prev === 'NGN' ? 'USD' : 'NGN');
  };

  // 2. THE LOGIC: Updates balance on trade
  const handleTrade = (type, amountUSD) => {
    const amountNGN = amountUSD * RATE;

    if (type === 'buy') {
      setBalance(prev => prev - amountNGN);
    } else {
      setBalance(prev => prev + amountNGN);
    }
    
    setIsTradeModalOpen(false);
  };

  return (
    <div className="flex h-screen bg-brand-dark text-white font-sans overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 border-r border-white/5 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center mr-3">
            <span className="font-bold text-lg">V</span>
          </div>
          <span className="font-bold text-lg tracking-tight">elocity</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<LineChart size={20} />} label="Markets" active={activeTab === 'markets'} onClick={() => setActiveTab('markets')} />
          <NavItem icon={<Wallet size={20} />} label="Portfolio" active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} />
          <NavItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <LogOut size={20} />
            <span className="font-medium text-sm">Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* HEADER */}
        <header className="h-16 bg-brand-dark border-b border-white/5 flex items-center justify-between px-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-2.5 text-slate-500" size={18} />
            <input type="text" placeholder="Search assets..." className="w-full bg-slate-900/50 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors" />
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setIsTradeModalOpen(true)} className="hidden md:flex bg-brand-purple hover:bg-violet-600 text-white px-4 py-2 rounded-lg font-bold text-sm items-center gap-2 transition-all shadow-lg shadow-brand-purple/20">
              <Plus size={16} /> New Trade
            </button>
            <div className="h-6 w-px bg-white/10 mx-2"></div>
            <button onClick={toggleCurrency} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg border border-white/10 transition-all">
              <RefreshCcw size={14} className={currency === 'USD' ? "text-green-400" : "text-brand-purple"} />
              <span className="text-xs font-bold">{currency}</span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-purple to-indigo-600 flex items-center justify-center border border-slate-700">
                <span className="font-bold text-xs">SS</span>
              </div>
            </div>
          </div>
        </header>

        {/* DYNAMIC CONTENT AREA */}
        <main className="flex-1 overflow-y-auto bg-brand-dark">
          
          {/* VIEW 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="p-6 max-w-7xl mx-auto">
              <StatsGrid currency={currency} rate={RATE} balance={balance} />
              <MarketChart />
              <div className="bg-slate-900 border border-white/5 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/5"><h3 className="font-bold text-white">Recent Activity</h3></div>
                <table className="w-full text-left text-sm text-slate-400">
                  <thead className="bg-white/5 text-xs uppercase font-medium"><tr><th className="px-6 py-3">Asset</th><th className="px-6 py-3">Type</th><th className="px-6 py-3">Amount</th><th className="px-6 py-3">Status</th></tr></thead>
                  <tbody className="divide-y divide-white/5"><tr className="hover:bg-white/5 transition-colors"><td className="px-6 py-4 font-medium text-white">BTC/USD</td><td className="px-6 py-4 text-brand-success">Buy</td><td className="px-6 py-4">0.0245 BTC</td><td className="px-6 py-4"><span className="px-2 py-1 bg-brand-success/20 text-brand-success rounded text-xs">Completed</span></td></tr></tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW 2: MARKETS */}
          {activeTab === 'markets' && <MarketsPage />}

          {/* VIEW 3: PORTFOLIO (Restored) */}
          {activeTab === 'portfolio' && <PortfolioPage />}

          {/* VIEW 4: SETTINGS (Restored) */}
          {activeTab === 'settings' && <SettingsPage />}

        </main>

        <TradeModal 
          isOpen={isTradeModalOpen} 
          onClose={() => setIsTradeModalOpen(false)} 
          onTrade={handleTrade} 
        />

      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${active ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
      {icon}<span className="font-medium text-sm">{label}</span>
    </button>
  );
}