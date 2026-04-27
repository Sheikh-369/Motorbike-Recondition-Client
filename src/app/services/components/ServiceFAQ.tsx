"use client";
import React, { useState } from "react";

const faqs = [
  {
    q: "Does tuning void my factory warranty?",
    a: "No. Under the Magnuson-Moss Warranty Act, your warranty remains intact. We use manufacturer-approved methods and provide full transparency."
  },
  {
    q: "How long is the waitlist for Ceramic Protection?",
    a: "Standard wait time is 1-2 weeks. We recommend booking in advance as our laboratory-grade booth has limited slots."
  },
  {
    q: "Do you offer bike pick-up and delivery?",
    a: "Yes. We offer nationwide enclosed transport. Your machine is insured from the moment it leaves your garage to the moment it returns."
  }
];

export default function ServiceFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 md:px-20 max-w-[1920px] mx-auto bg-[#eef0ff] rounded-b-[3rem] md:rounded-b-[5rem]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
        {/* Left: Transparency Table */}
        <div>
          <h2 className="font-headline text-4xl font-black text-[#272e42] mb-8 uppercase italic">Service Transparency</h2>
          <p className="text-[#535b71] mb-12 font-medium">
            We believe in absolute clarity. Every bolt tightened is logged, and every fluid change is documented in your Moto Kinetic digital garage.
          </p>
          
          <div className="overflow-hidden rounded-3xl bg-white border border-[#a5adc6]/20 shadow-sm">
            {[
              { label: "LABOR RATE", value: "$145 / HR" },
              { label: "OEM PARTS SOURCING", value: "INCLUDED" },
              { label: "WARRANTY RETENTION", value: "GUARANTEED" },
              { label: "TRANSPORTATION", value: "NATIONWIDE" },
            ].map((row, i) => (
              <div key={row.label} className={`flex justify-between p-6 ${i !== 3 ? 'border-b border-[#a5adc6]/10' : ''} ${i % 2 === 0 ? 'bg-[#f6f6ff]' : ''}`}>
                <span className="text-[10px] font-black tracking-widest text-[#535b71] uppercase">{row.label}</span>
                <span className={`font-bold text-sm ${row.label === 'LABOR RATE' ? 'text-[#006a2d]' : 'text-[#272e42]'}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Accordion FAQ */}
        <div className="space-y-4">
          <h3 className="font-headline text-2xl font-bold text-[#272e42] mb-8 uppercase italic">Common Inquiries</h3>
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl border border-[#a5adc6]/10 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex justify-between items-center w-full p-6 text-left font-bold text-[#272e42] hover:bg-zinc-50 transition-colors"
              >
                <span className="uppercase tracking-tight text-sm md:text-base">{faq.q}</span>
                <span className={`material-symbols-outlined text-[#006a2d] transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
                  add
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-[#535b71] text-sm leading-relaxed font-medium animate-in slide-in-from-top-2 duration-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}