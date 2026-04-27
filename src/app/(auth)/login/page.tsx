"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#f0f4f8] p-4 md:p-8 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 blur-[120px] rounded-full -z-10" />

      {/* Main Card */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-[40px] shadow-2xl shadow-slate-200/60 overflow-hidden">
        
        {/* Left Side: Image & Branding */}
        <div className="relative w-full md:w-1/2 h-[300px] md:h-auto min-h-[500px]">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfCZGBubITUVmAJmsuGeeLk-z-S6S_N4Cxx3HOzFs_kTlKNuATS4iQ4nMtPe7sqcIYr7IJH4w0jl-f7GRbqnOyDpRJbF49Ru3wuuVIb769JQt5o0DeArQvRwvZrD9CWhr2p4OuBQqkid7noO-zN3nSlLK8kRZ8UuqHifD8g4QhDV6nM_qwB0kBC9x8ekRabE68EIMeVMvgYpmQsAUcreJeHpaZPBRZyA2NnBqaG7e_rHvoo_vqeMnPgr1lQ98HmTBMldb8Fdn_0bCX" 
            alt="Motorcycle Engine"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          
          {/* Text Content */}
          <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
            <h2 className="text-2xl md:text-3xl font-bold italic text-[#4ade80] mb-6 tracking-tight">
              The Precision Cycle
            </h2>
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Engineered for <br />
              <span className="text-[#4ade80]">Performance.</span>
            </h1>
            <p className="text-gray-300 text-sm md:text-base max-w-sm leading-relaxed opacity-90">
              Access your dashboard to manage high-precision machinery and logistics.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome Back</h2>
            <p className="text-slate-500 text-sm">Sign in to manage your precision inventory.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="email"
                  placeholder="name@precisioncycle.com"
                  className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-green-400 transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Password
                </label>
                <Link href="/forgot-password" className="text-[10px] font-bold text-[#10b981] uppercase tracking-widest hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#eef2ff] border-none rounded-2xl py-4 pl-12 pr-4 text-slate-700 focus:ring-2 focus:ring-green-400 transition-all"
                />
              </div>
            </div>

            {/* Login Button */}
            <button className="w-full bg-gradient-to-r from-[#059669] to-[#4ade80] text-slate-800 font-bold py-4 rounded-2xl shadow-lg shadow-green-200 hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95">
              Login to Dashboard
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
              <span className="bg-white px-4 text-slate-400">Or continue with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[#eef2ff] rounded-2xl hover:bg-slate-100 transition-colors">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
              <span className="text-sm font-bold text-slate-700">Google</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[#eef2ff] rounded-2xl hover:bg-slate-100 transition-colors">
              <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="w-5 h-5" alt="Facebook" />
              <span className="text-sm font-bold text-slate-700">Facebook</span>
            </button>
          </div>

          {/* Signup Link */}
          <p className="mt-10 text-center text-sm text-slate-500">
            New to the cycle? <Link href="/register" className="text-[#10b981] font-bold hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}