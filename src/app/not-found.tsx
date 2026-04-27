"use client";
import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#060e20] selection:bg-[#7afbb7] selection:text-[#005e3a]">
      
      {/* BACKGROUND LAYER: Gritty Industrial Aesthetic */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1655179552613-4532b003cd50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGFuJTIwaW1hZ2UlMjBzaG93aW5nJTIwdGhlJTIwcm95YWwlMjBlbmZpZWxkJTIwYmlrZSUyMGluJTIwZ3JlZW4lMjBjb2xvdXJ8ZW58MHx8MHx8fDA%3D" 
          alt="Dark mechanical workshop"
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060e20] via-transparent to-[#060e20]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#060e20] via-transparent to-[#060e20]"></div>
      </div>

      {/* CONTENT LAYER */}
      <div className="relative z-10 container px-6 text-center">
        
        {/* Error Code HUD */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 mb-8 animate-pulse">
          <span className="material-symbols-outlined text-sm">warning</span>
          <span className="text-[10px] font-black tracking-[0.3em] uppercase">
            System Error: 404 // Path Not Found
          </span>
        </div>

        {/* Big Glitchy Header */}
        <h1 className="font-headline text-[12rem] md:text-[20rem] font-black leading-none text-white/5 italic uppercase tracking-tighter absolute inset-0 flex items-center justify-center select-none z-[-1]">
          404
        </h1>

        <div className="max-w-2xl mx-auto">
          <h2 className="font-headline text-5xl md:text-7xl font-black text-white mb-6 uppercase italic leading-tight tracking-tighter">
            Lost the <br />
            <span className="text-[#006a2d]">Racing Line?</span>
          </h2>
          
          <p className="text-zinc-400 text-lg md:text-xl font-medium mb-12 leading-relaxed">
            The page you are looking for has been decommissioned or moved to a different sector. Let's get you back to the paddock.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/" className="w-full sm:w-auto bg-gradient-to-br from-[#006a2d] to-[#6bff8f] text-black font-black px-10 py-5 rounded-xl text-sm uppercase tracking-widest shadow-[0_10px_40px_rgba(0,106,45,0.3)] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined font-bold">home</span>
              Return Home
            </Link>
            
            <button 
              onClick={() => window.history.back()}
              className="w-full sm:w-auto bg-white/5 backdrop-blur-md text-white border border-white/10 font-black px-10 py-5 rounded-xl text-sm uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined font-bold">arrow_back</span>
              Previous Sector
            </button>
          </div>
        </div>
      </div>

      {/* Decorative HUD Elements */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="text-zinc-600 font-black text-[10px] tracking-[0.4em] uppercase space-y-2">
          <p>Coord: 0.0.0.0</p>
          <p>Status: Disconnected</p>
          <p>Sector: Unknown</p>
        </div>
      </div>

      <div className="absolute top-12 right-12 hidden lg:block">
        <div className="w-32 h-[1px] bg-zinc-800 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#006a2d] rounded-full"></div>
        </div>
      </div>

    </main>
  );
}