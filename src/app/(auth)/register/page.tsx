"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { User, Mail, Lock } from 'lucide-react';

export default function RegisterPage() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#f0f4f8] p-4 md:p-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 blur-[120px] rounded-full -z-10" />
      
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-[40px] shadow-2xl shadow-slate-200/60 overflow-hidden">
        
        {/* Left Side: Branding (Consistent with Login) */}
        <div className="relative w-full md:w-1/2 h-[200px] md:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1606907568152-58fcb0a0a4e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW90b3JiaWtlc3xlbnwwfHwwfHx8MA%3D%3D" 
            alt="Motorcycle"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
            <h2 className="text-2xl font-bold italic text-[#4ade80] mb-4">The Precision Cycle</h2>
            <h1 className="text-3xl font-extrabold leading-tight">Join the <br /><span className="text-[#4ade80]">Elite Performance.</span></h1>
          </div>
        </div>

        {/* Right Side: Register Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Create Account</h2>
            <p className="text-slate-500 text-sm">Start managing your high-precision inventory today.</p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="text" placeholder="John Doe" className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="email" placeholder="name@precisioncycle.com" className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input type="password" placeholder="••••••••" className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all" />
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-[#059669] to-[#4ade80] text-slate-800 font-bold py-4 rounded-2xl shadow-lg shadow-green-200 hover:shadow-xl transition-all">
              Create My Account
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account? <Link href="/login" className="text-[#10b981] font-bold hover:underline">Login here</Link>
          </p>
        </div>
      </div>
    </main>
  );
}