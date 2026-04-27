import React from "react";

const steps = [
  { id: "01", title: "Deep Diagnostic", icon: "analytics", desc: "Full digital telemetry scan and thermal imaging of critical points." },
  { id: "02", title: "Tech Review", icon: "engineering", desc: "Personal consultation with a lead engineer to define tuning scope." },
  { id: "03", title: "Execution", icon: "speed", desc: "Implementation utilized OEM parts and proprietary techniques." },
  { id: "04", title: "Validation", icon: "verified", desc: "Final Dyno run and certification of performance gains." },
];

export default function KineticJourney() {
  return (
    <section className="bg-[#060e20] py-32 rounded-t-[3rem] md:rounded-t-[5rem]">
      <div className="max-w-[1920px] mx-auto px-6 md:px-20">
        <div className="text-center mb-24">
          <h2 className="font-headline text-5xl md:text-6xl font-black text-white mb-6 uppercase italic">The Kinetic Journey</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto font-medium">Our transparent 4-stage process ensures your machine returns in its most efficient, lethal state.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.id} className="group relative p-10 bg-white/5 rounded-[2rem] hover:bg-white/10 transition-all border border-white/5">
              <div className="text-white/10 font-headline text-7xl font-black absolute top-4 right-8">{step.id}</div>
              <span className="material-symbols-outlined text-[#6bff8f] text-4xl mb-8">{step.icon}</span>
              <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">{step.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}