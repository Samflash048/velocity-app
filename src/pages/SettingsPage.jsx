import React from 'react';
import { User, Lock, Bell, Moon, Shield, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto text-white pb-20">
      <h1 className="text-2xl font-bold mb-8">Account Settings</h1>

      {/* SECTION 1: PROFILE */}
      <div className="bg-slate-900 border border-white/5 rounded-xl p-6 mb-6">
        <h2 className="flex items-center gap-2 text-lg font-bold mb-6 text-slate-200">
          <User className="text-brand-purple" size={20} /> Profile Information
        </h2>
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-purple to-indigo-600 flex items-center justify-center border-4 border-slate-800 shadow-xl">
              <span className="text-2xl font-bold">SS</span>
            </div>
            <button className="text-xs text-brand-purple hover:text-white font-medium transition-colors">
              Change Avatar
            </button>
          </div>

          {/* Form Fields */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="space-y-1">
              <label className="text-xs text-slate-400">Full Name</label>
              <input type="text" defaultValue="Solomon Samuel" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-purple" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">Email Address</label>
              <input type="email" defaultValue="solomon@velocity.app" disabled className="w-full bg-slate-950/50 border border-white/5 rounded-lg p-3 text-sm text-slate-500 cursor-not-allowed" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">Phone Number</label>
              <input type="tel" defaultValue="+234 812 345 6789" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-purple" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400">Location</label>
              <input type="text" defaultValue="Lagos, Nigeria" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-purple" />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: SECURITY */}
      <div className="bg-slate-900 border border-white/5 rounded-xl p-6 mb-6">
        <h2 className="flex items-center gap-2 text-lg font-bold mb-6 text-slate-200">
          <Lock className="text-brand-purple" size={20} /> Security
        </h2>
        
        <div className="space-y-4 max-w-lg">
          <div className="space-y-1">
            <label className="text-xs text-slate-400">Current Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-purple" />
          </div>
          <div className="flex gap-4">
            <div className="space-y-1 flex-1">
              <label className="text-xs text-slate-400">New Password</label>
              <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-purple" />
            </div>
            <div className="space-y-1 flex-1">
              <label className="text-xs text-slate-400">Confirm Password</label>
              <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-purple" />
            </div>
          </div>
          <button className="bg-white/5 hover:bg-brand-purple hover:text-white text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 mt-2">
            <Shield size={16} /> Update Password
          </button>
        </div>
      </div>

      {/* SECTION 3: PREFERENCES */}
      <div className="bg-slate-900 border border-white/5 rounded-xl p-6 mb-8">
        <h2 className="flex items-center gap-2 text-lg font-bold mb-6 text-slate-200">
          <Bell className="text-brand-purple" size={20} /> Notifications & Display
        </h2>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Trade Confirmations</p>
              <p className="text-xs text-slate-500">Receive an email when an order is executed.</p>
            </div>
            <div className="w-12 h-6 bg-brand-success rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">Market Volatility Alerts</p>
              <p className="text-xs text-slate-500">Get notified when BTC moves more than 5%.</p>
            </div>
            <div className="w-12 h-6 bg-slate-700 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/5 pt-6">
            <div className="flex items-center gap-2">
              <Moon size={18} className="text-slate-400" />
              <div>
                <p className="text-sm font-medium text-white">Dark Mode</p>
                <p className="text-xs text-slate-500">Velocity is designed for the dark.</p>
              </div>
            </div>
            <span className="text-xs bg-brand-purple/20 text-brand-purple px-2 py-1 rounded font-bold">Always On</span>
          </div>
        </div>
      </div>

      {/* SAVE BUTTON */}
      <div className="flex justify-end">
        <button className="bg-brand-purple hover:bg-violet-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-brand-purple/20 transition-all">
          <Save size={18} /> Save Changes
        </button>
      </div>

    </div>
  );
}