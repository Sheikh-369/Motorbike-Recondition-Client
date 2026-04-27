"use client";
import React from "react";

export default function ServiceHero() {
  return (
    // CHANGED: items-center -> items-start
    // ADDED: pt-24 md:pt-40 (Adjusts vertical position)
    <section className="relative h-[80vh] min-h-[600px] md:h-[870px] flex items-start pt-24 md:pt-40 overflow-hidden bg-[#060e20]">
      
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="High performance motorcycle engineering" 
          // CHANGED: Added object-top on mobile to ensure heads aren't cut off when text moves up
          className="w-full h-full object-cover object-center md:object-right-top" 
          src="https://images.unsplash.com/photo-1636761358757-0a616eb9e17e?w=1600&auto=format&fit=crop&q=80" 
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/1920x1080/272e42/white?text=MOTO+KINETIC+STUDIO";
          }}
        />
        
        {/* 2. GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f6f6ff]/95 via-[#f6f6ff]/60 to-transparent z-10 pointer-events-none"></div>
      </div>

      {/* 3. CONTENT CANVAS */}
      <div className="relative z-20 max-w-[1920px] mx-auto px-6 md:px-20 w-full">
        {/* ADDED: md:-mt-10 (Subtle upward nudge for desktop) */}
        <div className="max-w-3xl md:-mt-10">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7afbb7] text-[#005e3a] mb-6 md:mb-8 shadow-sm">
            <div className="h-2 w-2 rounded-full bg-[#006a2d] animate-pulse"></div>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase">Performance Hub</span>
          </div>

          {/* Headline */}
          <h1 className="font-headline text-5xl md:text-8xl font-black tracking-tighter text-[#272e42] leading-[0.85] mb-6 md:mb-8 uppercase italic">
            Precision <br/>
            <span className="text-[#006a2d]">At Speed.</span>
          </h1>

          {/* Subtext */}
          <p className="text-base md:text-xl text-[#535b71] max-w-xl mb-8 md:mb-10 leading-relaxed font-bold">
            Beyond the showroom, we engineer perfection. Access the ultimate suite of professional services designed for those who demand uncompromising performance.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#006a2d] hover:bg-[#004a1d] text-white font-black px-8 md:px-10 py-4 md:py-5 rounded-xl shadow-2xl hover:scale-105 transition-all uppercase tracking-widest text-sm">
              Book Service
            </button>
            <button className="bg-white/80 backdrop-blur-md text-[#272e42] font-black px-8 md:px-10 py-4 md:py-5 rounded-xl border border-zinc-200 hover:bg-white transition-all uppercase tracking-widest text-sm">
              Capability Sheet
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}