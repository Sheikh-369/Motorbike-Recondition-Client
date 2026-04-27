"use client";
import React, { use, useMemo } from "react";
import { getBikeById } from "@/src/lib/bikes";
import { notFound } from "next/navigation";
import Navbar from "@/src/components/Navbar";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ReservationPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const bike = useMemo(() => getBikeById(resolvedParams.id), [resolvedParams.id]);

  if (!bike) return notFound();

  return (
    <div className="bg-[#f6f6ff] font-body text-[#272e42] selection:bg-[#006a2d] selection:text-white min-h-screen">
      {/* Navigation */}
        <Navbar />

      <main className="pt-32 pb-24 px-4 md:px-12 max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="mb-12 md:mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-[#7afbb7] text-[#005e3a] text-[0.6875rem] font-bold px-4 py-1.5 rounded-full tracking-widest uppercase">
              Certified Inventory
            </span>
            <span className="text-[#6f768e] text-sm font-medium">
            Ref: {bike.brand.substring(0,3).toUpperCase()}-{String(bike.id).toUpperCase()}
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-headline font-black tracking-tighter text-[#272e42] mb-6 leading-none italic uppercase">
            {bike.name}
          </h1>
          <p className="text-lg md:text-xl text-[#535b71] max-w-2xl leading-relaxed">
            Secure your slot for an exclusive in-person inspection of the pinnacle of {bike.brand} engineering. Precision performance meets uncompromising style.
          </p>
        </header>

        {/* Main Reservation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Form Section */}
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-[#eef0ff] p-6 md:p-10 rounded-[2rem]">
              <h2 className="text-2xl font-headline font-bold mb-8 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#006a2d]">person_pin</span>
                Personal Details
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[0.6875rem] font-bold text-[#6f768e] tracking-widest uppercase px-1">Full Name</label>
                    <input className="w-full bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-[#006a2d]/40 text-[#272e42] outline-none shadow-sm" placeholder="Alessandro Rossi" type="text"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.6875rem] font-bold text-[#6f768e] tracking-widest uppercase px-1">Email Address</label>
                    <input className="w-full bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-[#006a2d]/40 text-[#272e42] outline-none shadow-sm" placeholder="rossi.a@precision.com" type="email"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.6875rem] font-bold text-[#6f768e] tracking-widest uppercase px-1">Phone Number</label>
                    <input className="w-full bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-[#006a2d]/40 text-[#272e42] outline-none shadow-sm" placeholder="+1 012 345 6789" type="tel"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[0.6875rem] font-bold text-[#6f768e] tracking-widest uppercase px-1">Reservation Type</label>
                    <select className="w-full bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-[#006a2d]/40 text-[#272e42] outline-none shadow-sm appearance-none">
                      <option>Showroom Viewing</option>
                      <option>Technical Consultation</option>
                      <option>Test Drive Inquiry</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-4 pt-4">
                  <h3 className="text-lg font-headline font-bold flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#006a2d]">calendar_month</span>
                    Preferred Visit Time
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input className="w-full bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-[#006a2d]/40 text-[#272e42] outline-none shadow-sm" type="date"/>
                    <input className="w-full bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-[#006a2d]/40 text-[#272e42] outline-none shadow-sm" type="time"/>
                  </div>
                </div>
              </form>
            </section>

            {/* Feature Image */}
            <div className="relative rounded-[2rem] overflow-hidden h-64 md:h-80 group shadow-xl">
              <img alt={bike.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={bike.gallery[1] || bike.image}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <span className="text-[#6bff8f] font-headline font-bold text-sm tracking-widest uppercase">Performance Heritage</span>
                <p className="text-white text-2xl font-headline font-bold italic uppercase">{bike.brand} Racing Spirit</p>
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <section className="bg-[#272e42] text-white p-8 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
                <span className="material-symbols-outlined text-[15rem] md:text-[20rem]">motorcycle</span>
              </div>
              
              <h2 className="text-2xl font-headline font-bold mb-6 relative z-10 italic uppercase">Reservation Deposit</h2>
              
              <div className="space-y-6 relative z-10">
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <span className="text-zinc-400 text-sm font-bold uppercase tracking-widest">Booking Fee</span>
                  <span className="text-3xl md:text-4xl font-headline font-black text-[#6bff8f] tracking-tight">$1,500.00</span>
                </div>

                <div className="bg-white p-6 rounded-2xl flex flex-col items-center gap-4">
                  <div className="w-40 h-40 md:w-48 md:h-48 bg-white flex items-center justify-center border-4 border-[#eef0ff] rounded-xl">
                    {/* QR Code Icon Placeholder */}
                    <svg className="w-32 h-32 md:w-40 md:h-40 fill-[#272e42]" viewBox="0 0 100 100">
                      <path d="M0 0h30v10H10v20H0V0zM70 0h30v30H90V10H70V0zM0 70h10v20h20v10H0V70zM70 100v-10h20V70h10v30H70zM30 30h40v40H30V30zM40 40h20v20H40V40z" />
                      <rect height="5" width="5" x="15" y="15" />
                      <rect height="5" width="5" x="80" y="15" />
                      <rect height="5" width="5" x="15" y="80" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <p className="text-[#272e42] font-black text-sm mb-1 uppercase tracking-tighter">Scan to Secure</p>
                    <p className="text-[#535b71] text-[10px] font-bold uppercase tracking-widest">Supports Bank & Crypto</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="material-symbols-outlined text-[#6bff8f]">verified_user</span>
                  <p className="text-[10px] md:text-xs text-zinc-400 leading-relaxed font-medium">
                    Deposit is 100% refundable until 48 hours before the appointment. Funds held in secure escrow.
                  </p>
                </div>

                <button className="w-full bg-gradient-to-r from-[#006a2d] to-[#6bff8f] py-5 rounded-xl font-headline font-black text-black uppercase tracking-widest text-sm shadow-[0_10px_30px_rgba(107,255,143,0.3)] active:scale-[0.98] transition-all">
                  Confirm Reservation
                </button>
              </div>
            </section>

            {/* Spec Mini List */}
            <section className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm">
              <h3 className="text-xs font-black text-[#6f768e] tracking-[0.2em] uppercase mb-6 italic">Vehicle Snapshot</h3>
              <div className="space-y-3">
                {bike.technicalSpecs.slice(0, 3).map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center bg-[#f6f6ff] p-4 rounded-xl">
                    <span className="text-[10px] font-bold uppercase text-[#535b71] tracking-widest">{spec.label}</span>
                    <span className="text-sm font-black text-[#006a2d]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-zinc-950 py-12 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-[#6bff8f] font-black tracking-tighter text-xl italic uppercase">The Precision Cycle</span>
          <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">© 2026 Engineered for Performance.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <a className="text-zinc-500 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest" href="#">Privacy</a>
          <a className="text-zinc-500 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest" href="#">Terms</a>
          <a className="text-zinc-500 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest" href="#">Support</a>
        </div>
      </footer>
    </div>
  );
}