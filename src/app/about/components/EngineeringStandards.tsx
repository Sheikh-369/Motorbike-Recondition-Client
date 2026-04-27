import React from 'react';

export default function EngineeringStandards() {
  const specs = [
    { title: "Metrology-Grade Calibration", desc: "Frame and component alignment verified to within 0.1mm." },
    { title: "Thermal Imaging Analysis", desc: "Stress testing under heat to ensure structural integrity of the powertrain." }
  ];

  return (
    <section className="py-32 px-8 md:px-16 bg-zinc-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        <div className="lg:col-span-7 relative">
          <div className="bg-white rounded-2xl p-4 shadow-2xl overflow-hidden transform rotate-2 border border-zinc-100">
            <img 
              alt="Engine detail" 
              className="rounded-xl w-full aspect-[4/3] object-cover" 
              src="https://images.unsplash.com/photo-1727545724009-8f731e870188?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFuJTIwaW1hZ2UlMjBzaG93aW5nJTIwdGhlJTIwZW5naW5lJTIwb2YlMjBhJTIwbW90b3IlMjBiaWtlfGVufDB8fDB8fHww"
            />
          </div>
          <div className="absolute -bottom-12 -left-12 bg-green-700 text-white p-12 rounded-2xl hidden md:block shadow-2xl transform -rotate-3">
            <div className="text-6xl font-black font-headline leading-none">150+</div>
            <div className="text-[10px] font-black tracking-[0.2em] uppercase opacity-80 mt-3">Point Inspection Protocol</div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <h2 className="font-headline text-4xl md:text-5xl font-black tracking-tight text-zinc-900 uppercase italic leading-none">
            Precision is our <br/>only metric.
          </h2>
          <p className="text-zinc-500 text-lg leading-relaxed font-medium">
            Every machine that enters Moto Kinetic undergoes a rigorous lifecycle restoration. Our engineers aren't just mechanics; they are preservationists of performance.
          </p>
          <ul className="space-y-6">
            {specs.map((spec) => (
              <li key={spec.title} className="flex items-start gap-4">
                <span className="material-symbols-outlined text-green-600 font-bold">check_circle</span>
                <div>
                  <span className="block font-black text-zinc-900 uppercase text-sm tracking-tight">{spec.title}</span>
                  <span className="text-sm text-zinc-400 font-medium">{spec.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}