"use client";

import React from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#f0f4f8] p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-green-50 blur-[120px] rounded-full -z-10" />
      
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-10 md:p-12">
        <Link href="/login" className="flex items-center gap-2 text-[#10b981] font-bold text-[10px] uppercase tracking-widest mb-8 hover:opacity-70 transition-opacity">
          <ArrowLeft className="w-4 h-4" /> Back to Login
        </Link>

        <h2 className="text-3xl font-bold text-slate-800 mb-4">Forgot Password?</h2>
        <p className="text-slate-500 text-sm mb-10 leading-relaxed">
          No worries. Enter the email address associated with your account and we'll send a reset link.
        </p>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input type="email" placeholder="name@precisioncycle.com" className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all" />
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-[#059669] to-[#4ade80] text-slate-800 font-bold py-4 rounded-2xl shadow-lg shadow-green-200 hover:shadow-xl transition-all">
            Send Reset Link
          </button>
        </form>
      </div>
    </main>
  );
}