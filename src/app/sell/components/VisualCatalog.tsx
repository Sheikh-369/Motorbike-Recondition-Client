export default function VisualCatalog() {
  const slots = [
    { icon: "photo_camera", title: "Full Front Profile", desc: "Eye-level shot in daylight." },
    { icon: "side_navigation", title: "Lateral Side View", desc: "Full exhaust and drive-side." },
    { icon: "settings", title: "Engine Detail", desc: "Close-up of mechanical parts." },
    { icon: "speed", title: "Cockpit & Odometer", desc: "Clear view of mileage." },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-4">
        <h2 className="text-2xl font-headline font-black text-zinc-900 mb-2 uppercase italic">The Visual Catalog</h2>
        <p className="text-sm text-zinc-500 font-medium">High-resolution assets ensure faster verification.</p>
      </div>
      
      <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {slots.map((slot) => (
          <div key={slot.title} className="group relative bg-white border-2 border-dashed border-zinc-200 rounded-2xl aspect-[4/3] flex flex-col items-center justify-center hover:border-green-600/50 hover:bg-zinc-50 transition-all cursor-pointer overflow-hidden p-6 text-center">
            <span className="material-symbols-outlined text-4xl text-zinc-300 mb-3 group-hover:scale-110 group-hover:text-green-600 transition-all">
              {slot.icon}
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-zinc-900">{slot.title}</span>
            <p className="text-[10px] text-zinc-400 mt-2 font-medium uppercase tracking-tighter">{slot.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}