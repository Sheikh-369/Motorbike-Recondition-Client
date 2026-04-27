// // app/bikes/[id]/page.tsx
// "use client";
// import React, { use, useMemo } from "react";
// import { getBikeById } from "@/src/lib/bikes";
// import { notFound } from "next/navigation";
// import Navbar from "@/src/components/Navbar";
// import Footer from "@/src/components/Footer";

// interface PageProps {
//   params: Promise<{ id: string }>;
// }

// export default function BikeDetailPage({ params }: PageProps) {
//   const resolvedParams = use(params);
//   const bike = useMemo(() => getBikeById(resolvedParams.id), [resolvedParams.id]);

//   if (!bike) return notFound();

//   return (
//     <div className="bg-surface font-body text-on-surface">
//       <Navbar />

//       <main className="pt-32 pb-24 px-6 md:px-12 max-w-[1920px] mx-auto">
//         {/* Breadcrumbs */}
//         <nav className="flex gap-2 mb-8 text-on-surface-variant text-sm font-medium items-center">
//           <a href="/bikes" className="hover:text-primary transition-colors">Inventory</a>
//           <span className="material-symbols-outlined text-[16px]">chevron_right</span>
//           <span className="hover:text-primary transition-colors cursor-pointer">{bike.brand}</span>
//           <span className="material-symbols-outlined text-[16px]">chevron_right</span>
//           <span className="text-on-surface font-bold">{bike.name}</span>
//         </nav>

//         {/* Kinetic Gallery */}
//         <section className="grid grid-cols-12 gap-6 mb-16">
//           <div className="col-span-12 lg:col-span-8 relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg group">
//             <img 
//               src={bike.image} 
//               alt={bike.name} 
//               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
//             />
//             <div className="absolute bottom-8 left-8 flex gap-4">
//               <span className="bg-white/80 backdrop-blur-xl px-4 py-2 rounded-full text-xs font-bold tracking-widest text-on-surface flex items-center gap-2">
//                 <span className="material-symbols-outlined text-sm">photo_camera</span> 1/12 VIEW GALLERY
//               </span>
//               <span className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full text-xs font-bold tracking-widest flex items-center gap-2">
//                 <span className="material-symbols-outlined text-sm">verified</span> MOTO KINETIC CERTIFIED
//               </span>
//             </div>
//           </div>
//           <div className="hidden lg:flex lg:col-span-4 flex-col gap-6">
//             <div className="h-1/2 rounded-xl overflow-hidden shadow-md">
//               <img src={bike.gallery[1]} className="w-full h-full object-cover" alt="Engine Detail" />
//             </div>
//             <div className="h-1/2 rounded-xl overflow-hidden shadow-md">
//               <img src={bike.gallery[2]} className="w-full h-full object-cover" alt="Brake Detail" />
//             </div>
//           </div>
//         </section>

//         <div className="grid grid-cols-12 gap-12">
//           {/* Left Column: Tech Canvas */}
//           <div className="col-span-12 lg:col-span-8 space-y-16">
            
//             {/* Header Card */}
//             <div className="bg-white p-12 rounded-xl shadow-sm relative overflow-hidden">
//               <div className="relative z-10">
//                 <div className="flex justify-between items-start mb-4">
//                   <span className="text-primary font-bold text-sm tracking-[0.2em] uppercase">
//                     PRECISION ENGINEERED / {bike.year}
//                   </span>
//                   <div className="flex gap-4">
//                     <button className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-primary transition-colors">
//                       <span className="material-symbols-outlined">favorite</span>
//                     </button>
//                     <button className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-primary transition-colors">
//                       <span className="material-symbols-outlined">share</span>
//                     </button>
//                   </div>
//                 </div>
//                 <h1 className="text-5xl font-headline font-extrabold text-on-surface mb-8 tracking-tighter uppercase leading-none">
//                   {bike.name}
//                 </h1>
//                 <div className="flex flex-col md:flex-row items-center gap-8 py-8 border-y border-zinc-100">
//                   <div className="flex flex-col">
//                     <span className="text-sm font-bold text-zinc-400 tracking-widest uppercase">Asking Price</span>
//                     <span className="text-4xl font-headline font-black text-on-surface">
//                       ${bike.price.toLocaleString()}
//                     </span>
//                   </div>
//                   <button className="bg-gradient-to-r from-[#006a2d] to-[#6bff8f] flex-grow w-full md:w-auto px-12 py-5 rounded-md text-white font-headline font-extrabold text-xl shadow-lg hover:scale-[1.02] transition-all">
//                     RESERVE WITH DEPOSIT
//                   </button>
//                 </div>
//               </div>
//               <div className="absolute -right-16 -bottom-16 opacity-[0.03] pointer-events-none">
//                 <span className="text-[12rem] font-black font-headline select-none">{bike.type.includes('bike') ? 'V4' : 'NK'}</span>
//               </div>
//             </div>

//             {/* Spec Sheet */}
//             <section>
//               <h2 className="text-2xl font-headline font-bold mb-8 flex items-center gap-3">
//                 <span className="material-symbols-outlined text-primary">analytics</span> Technical Specifications
//               </h2>
//               <div className="rounded-xl overflow-hidden border border-zinc-100">
//                 {bike.technicalSpecs.map((spec, i) => (
//                   <div key={spec.label} className={`grid grid-cols-2 p-6 items-center ${i % 2 === 0 ? 'bg-zinc-50' : 'bg-white'}`}>
//                     <span className="font-bold text-zinc-400 text-xs tracking-widest uppercase">{spec.label}</span>
//                     <span className="font-headline font-bold text-on-surface">{spec.value}</span>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             {/* Condition Bento */}
//             <section className="bg-[#060e20] text-white p-12 rounded-xl">
//               <div className="flex justify-between items-center mb-12">
//                 <div>
//                   <h2 className="text-3xl font-headline font-extrabold tracking-tight">Condition Report</h2>
//                   <p className="text-zinc-500 text-sm mt-2">Verified by Specialists</p>
//                 </div>
//                 <div className="flex flex-col items-end">
//                   <span className="text-5xl font-headline font-black text-[#6bff8f]">98/100</span>
//                 </div>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 {bike.conditionScores.map((item) => (
//                   <div key={item.category} className="bg-white/5 p-8 rounded-lg">
//                     <span className="text-xs font-bold tracking-widest text-zinc-400 block mb-4 uppercase">{item.category}</span>
//                     <span className="text-3xl font-headline font-bold block mb-2">{item.score}<span className="text-zinc-500 text-sm">/100</span></span>
//                     <div className="h-1 w-full bg-white/10 rounded-full">
//                       <div className="h-full bg-[#6bff8f] rounded-full" style={{ width: `${item.score}%` }}></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </section>
//           </div>

//           {/* Right Column: Sticky Sidebar */}
//           <aside className="col-span-12 lg:col-span-4">
//             <div className="sticky top-32 space-y-6">
//               <div className="bg-white p-10 rounded-xl shadow-sm border border-zinc-50">
//                 <h3 className="text-xl font-headline font-bold mb-6 text-on-surface">Ready to Ride?</h3>
//                 <div className="space-y-4">
//                   <button className="w-full bg-zinc-100 text-primary py-4 rounded-md font-bold flex items-center justify-center gap-3 transition-all hover:bg-primary hover:text-white">
//                     <span className="material-symbols-outlined">calendar_month</span> Book Test Ride
//                   </button>
//                   <button className="w-full bg-zinc-50 text-on-surface py-4 rounded-md font-bold flex items-center justify-center gap-3 transition-all hover:bg-zinc-200">
//                     <span className="material-symbols-outlined">forum</span> Message Specialist
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }


//2nd
"use client";
import React, { use, useMemo, useState } from "react";
import { getBikeById } from "@/src/lib/bikes";
import { notFound } from "next/navigation";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function BikeDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const bike = useMemo(() => getBikeById(resolvedParams.id), [resolvedParams.id]);
  
  const [activeView, setActiveView] = useState(0);

  if (!bike) return notFound();

  const views = [
    { label: "FRONT", src: bike.image, icon: "tire_repair" },
    { label: "REAR", src: bike.gallery[1], icon: "settings_backup_restore" },
    { label: "LEFT", src: bike.gallery[2], icon: "turn_left" },
    { label: "RIGHT", src: bike.gallery[3] || bike.image, icon: "turn_right" },
  ];

  return (
    <div className="bg-white dark:bg-[#080808] font-body text-zinc-900 dark:text-white transition-colors">
      <Navbar />

      <main className="pt-24 md:pt-28 pb-24 px-4 md:px-12 max-w-[1920px] mx-auto">
        {/* Breadcrumbs */}
        <nav className="flex gap-2 mb-6 text-zinc-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] items-center">
          <a href="/bikes" className="hover:text-primary transition-colors">Inventory</a>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-zinc-900 dark:text-white">{bike.name}</span>
        </nav>

        {/* --- INTERACTIVE VERTICAL GALLERY STAGE --- */}
        <section className="relative w-full h-[50vh] md:h-[calc(100vh-200px)] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-2xl mb-12 group border border-zinc-200 dark:border-white/5">
          <img 
            key={activeView}
            src={views[activeView].src} 
            alt={bike.name} 
            className="w-full h-full object-cover animate-in fade-in duration-700" 
          />
          
          {/* VERTICAL FLOATING PREVIEW DOCK (Right Side) */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 p-2 bg-black/40 backdrop-blur-2xl rounded-2xl border border-white/10 z-20">
            {views.map((view, i) => (
              <button 
                key={i}
                onClick={() => setActiveView(i)}
                className={`relative group w-14 h-14 md:w-20 md:h-20 rounded-xl overflow-hidden transition-all duration-300 border-2 flex items-center justify-center ${
                  activeView === i ? "border-emerald-500 scale-105 shadow-lg" : "border-transparent opacity-50 hover:opacity-100"
                }`}
              >
                <img src={view.src} className="absolute inset-0 w-full h-full object-cover" alt={view.label} />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <span className="relative z-10 material-symbols-outlined text-white text-xl md:text-2xl drop-shadow-md">
                  {view.icon}
                </span>
              </button>
            ))}
          </div>

          {/* Perspective Label Overlay */}
          <div className="absolute bottom-8 left-8">
             <div className="bg-black/60 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black tracking-[0.3em] text-white border border-white/10 uppercase flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {views[activeView].label} VIEW
             </div>
          </div>
        </section>

        <div className="grid grid-cols-12 gap-8 md:gap-16">
          {/* Left: Content Canvas */}
          <div className="col-span-12 lg:col-span-8 space-y-16">
            
            {/* Action Header */}
            <div className="relative">
              <span className="text-emerald-500 font-bold text-xs tracking-[0.5em] uppercase mb-4 block">
                Official Certification // {bike.year}
              </span>
              <h1 className="text-5xl md:text-8xl font-headline font-black text-zinc-900 dark:text-white mb-12 tracking-tighter uppercase leading-[0.85] italic">
                {bike.name}
              </h1>

              {/* RESERVE BAR */}
              <div className="bg-zinc-900 dark:bg-black p-3 rounded-[2rem] md:rounded-full flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/5">
                <div className="px-10 py-2">
                  <span className="text-zinc-500 text-[10px] font-black tracking-widest block uppercase mb-1">MSRP Valuation</span>
                  <span className="text-4xl md:text-5xl font-headline font-black text-white">
                    ${bike.price.toLocaleString()}
                  </span>
                </div>
                
                <Link 
                  href={`/bikes/${bike.id}/reserve`}
                  className="w-full md:w-auto bg-gradient-to-r from-emerald-600 to-emerald-400 px-16 py-7 md:py-9 text-black font-headline font-black text-xl md:text-2xl transition-all rounded-[1.5rem] md:rounded-full flex items-center justify-center gap-4 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-95"
                >
                  RESERVE THIS BIKE
                  <span className="material-symbols-outlined text-3xl">payments</span>
                </Link>
              </div>
            </div>

            {/* Performance Specs Grid */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-headline font-black tracking-tighter uppercase italic">Technical Canvas</h2>
                <div className="h-[1px] flex-grow bg-zinc-100 dark:bg-white/10" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bike.technicalSpecs.map((spec) => (
                  <div key={spec.label} className="bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-100 dark:border-white/5 flex justify-between items-center group hover:border-emerald-500/30 transition-colors">
                    <span className="text-zinc-400 text-[10px] font-black tracking-widest uppercase">{spec.label}</span>
                    <span className="font-headline font-bold text-zinc-900 dark:text-white text-lg">{spec.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Condition Bento Grid */}
            <section className="bg-zinc-900 dark:bg-zinc-950 p-10 md:p-14 rounded-[3rem] border border-white/5">
              <div className="flex justify-between items-end mb-12">
                <h2 className="text-3xl font-headline font-black tracking-tighter italic text-white uppercase">Condition Index</h2>
                <div className="text-right">
                  <span className="text-emerald-500 font-black text-6xl font-headline">98%</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bike.conditionScores.map((item) => (
                  <div key={item.category} className="bg-white/5 p-8 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-4">{item.category}</p>
                    <p className="text-4xl font-headline font-bold text-white mb-4">{item.score}</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full">
                      <div className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)]" style={{ width: `${item.score}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Sticky Action Sidebar */}
          <aside className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-6">
              <div className="bg-zinc-50 dark:bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-100 dark:border-white/5">
                <h3 className="text-xl font-headline font-black mb-8 text-center uppercase italic">Ownership Tools</h3>
                <div className="space-y-4">
                  <button className="w-full bg-white dark:bg-white/5 text-emerald-500 py-5 rounded-2xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-3 border border-zinc-100 dark:border-white/10 hover:bg-emerald-500 hover:text-black transition-all">
                    <span className="material-symbols-outlined">calendar_today</span> Schedule Test Ride
                  </button>
                  <button className="w-full bg-zinc-900 text-white py-5 rounded-2xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all shadow-xl">
                    <span className="material-symbols-outlined">chat</span> Speak with Specialist
                  </button>
                </div>
                <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-white/10 text-center">
                   <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-loose">
                     Global Delivery • Certified Title • Financing Available
                   </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}