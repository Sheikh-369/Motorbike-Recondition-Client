"use client";

import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

export default function ResetPassword() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#f0f4f8] p-4 relative overflow-hidden">
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-50 blur-[120px] rounded-full -z-10" />

      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-10 md:p-12">
        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-8">
          <ShieldCheck className="w-8 h-8 text-[#059669]" />
        </div>

        <h2 className="text-3xl font-bold text-slate-800 mb-4">Set New Password</h2>
        <p className="text-slate-500 text-sm mb-10">Your new password must be different from previous passwords.</p>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input type="password" placeholder="••••••••" className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input type="password" placeholder="••••••••" className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all" />
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-[#059669] to-[#4ade80] text-slate-800 font-bold py-4 rounded-2xl shadow-lg shadow-green-200 hover:shadow-xl transition-all">
            Update Password
          </button>
        </form>
      </div>
    </main>
  );
}