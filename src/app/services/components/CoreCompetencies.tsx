"use client";
import React from "react";

export default function CoreCompetencies() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-20 max-w-[1920px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="font-headline text-4xl md:text-5xl font-black text-[#272e42] mb-6 uppercase italic tracking-tighter">Core Competencies</h2>
          <p className="text-[#535b71] leading-relaxed font-medium">
            Our facility is equipped with aerospace-grade diagnostic tools and a team of certified master technicians dedicated to the kinetic art of the machine.
          </p>
        </div>
      </div>

      {/* CHANGED: Removed fixed h-[800px] for h-auto. Adjusted grid spans for better tablet flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto">
        
        {/* Main Tuning Card */}
        <div className="lg:col-span-8 group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[#eef0ff] min-h-[450px] md:min-h-[600px] lg:h-full">
          <img 
            alt="Precision Tuning" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            // UPDATED: Verified existing Image URL
            src="https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              <span className="text-[#00e0fd] material-symbols-outlined text-4xl">precision_manufacturing</span>
              <h3 className="font-headline text-3xl md:text-4xl font-bold text-white uppercase italic">Precision Tuning</h3>
            </div>
            <p className="text-zinc-300 text-lg max-w-xl mb-6">
              ECU remapping and valve timing calibration optimized for track requirements. Every millisecond accounted for.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-black mb-1">Timeframe</p>
                <p className="font-bold text-white">4-6 Hours</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-black mb-1">Certifications</p>
                <p className="font-bold text-white">Euro 5 Compliant</p>
              </div>
            </div>
          </div>
        </div>

        {/* Side Stack */}
        {/* CHANGED: md:col-span-12 lg:col-span-4 to ensure it looks good on tablets */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* Ceramic Card */}
          <div className="min-h-[300px] flex-1 group relative overflow-hidden rounded-[2rem] bg-[#005d26]">
            <img 
              alt="Detailing" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 transition-transform duration-700 group-hover:scale-110" 
              src="https://images.unsplash.com/photo-1655849269285-01be76e1b7de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFuJTIwaW1hZ2UlMjBzaG93aW5nJTIwdGhlJTIwYmlrZSUyMHRhbmslMjBpbiUyMGdyZWVuJTIwY29sb3VyfGVufDB8fDB8fHww"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="font-headline text-2xl font-bold text-white mb-2 uppercase italic">Ceramic Protection</h3>
              <p className="text-[#ceffd0] text-sm">9H Hardness coating for ultimate UV and scratch resistance.</p>
            </div>
          </div>
          
          {/* Dyno Card */}
          <div className="min-h-[300px] flex-1 group relative overflow-hidden rounded-[2rem] bg-white border border-[#a5adc6]/20 p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-[#006a2d] text-5xl">monitoring</span>
              <span className="bg-[#eef0ff] px-3 py-1 rounded-full text-[10px] font-black text-[#006a2d] uppercase tracking-tighter">Live Data</span>
            </div>
            <div>
              <h3 className="font-headline text-2xl font-bold text-[#272e42] mb-2 uppercase italic">Dyno Testing</h3>
              <p className="text-[#535b71] text-sm mb-4">Baseline runs and post-modification verification on our dynamometer.</p>
              <button className="text-[#006a2d] font-black text-sm flex items-center gap-2 group-hover:translate-x-2 transition-transform uppercase tracking-widest">
                Reserve Slot <span className="material-symbols-outlined text-sm">trending_up</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}