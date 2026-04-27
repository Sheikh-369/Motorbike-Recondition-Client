"use client";
import React from "react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CoreCompetencies from "./components/CoreCompetencies";
import KineticJourney from "./components/KineticJourney";
import ServiceHero from "./components/ServiceHero";
import ServiceFAQ from "./components/ServiceFAQ";

export default function ServicesPage() {
  return (
    <div className="bg-[#f6f6ff] font-body text-[#272e42] antialiased">
      <Navbar />
      <main className="pt-20">
        <ServiceHero />
        <CoreCompetencies />
        <KineticJourney />
        <ServiceFAQ />
        
        {/* CTA Section */}
        <section className="py-16 md:py-32 px-4 md:px-8">
  <div className="max-w-4xl mx-auto text-center p-8 sm:p-12 md:p-20 rounded-[2rem] bg-[#d9e2ff] relative overflow-hidden">
    {/* Background Decorative Element */}
    <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#006a2d]/10 rounded-full blur-3xl"></div>
    
    <div className="relative z-10">
      {/* Title: Adjusted mobile size from 4xl to 3xl for better wrapping */}
      <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl font-black text-[#272e42] mb-6 md:mb-8 uppercase italic leading-tight">
        Ready to elevate <br className="sm:hidden" /> your ride?
      </h2>
      
      {/* Paragraph: Adjusted padding for better flow */}
      <p className="text-[#535b71] mb-8 md:mb-12 max-w-xl mx-auto font-medium text-base md:text-lg">
        Speak with a Service Advisor today to build your bespoke performance package.
      </p>
      
      {/* Buttons: Added 'w-full sm:w-auto' to prevent tiny buttons on mobile and fixed centering */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button className="w-full sm:w-auto bg-gradient-to-br from-[#006a2d] to-[#6bff8f] text-black font-black px-8 md:px-12 py-4 md:py-5 rounded-xl text-base md:text-lg uppercase tracking-widest shadow-xl hover:scale-105 transition-transform active:scale-95">
          Inquire Now
        </button>
        <button className="w-full sm:w-auto bg-white text-[#272e42] font-black px-8 md:px-12 py-4 md:py-5 rounded-xl border border-[#a5adc6]/30 text-base md:text-lg uppercase tracking-widest hover:bg-zinc-50 transition-colors active:scale-95">
          Call Studio
        </button>
      </div>
    </div>
  </div>
</section>
      </main>
      <Footer />
    </div>
  );
}