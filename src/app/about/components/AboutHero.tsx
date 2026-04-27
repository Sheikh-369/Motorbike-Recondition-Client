export default function AboutHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center px-8 md:px-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Custom motorcycle" 
          className="w-full h-full object-cover grayscale opacity-30" 
          src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f6f6ff] via-[#f6f6ff]/80 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl">
        <span className="inline-block text-[11px] font-black tracking-[0.3em] uppercase text-green-700 mb-6 italic">
          Established Precision
        </span>
        <h1 className="font-headline text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-8 text-zinc-900 uppercase italic">
          The Kinetic <br/><span className="text-green-600">Gallery</span>
        </h1>
        <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl leading-relaxed mb-10 font-medium">
          We don’t just sell motorcycles. We curate engineered masterpieces, reconditioned to a standard that rivals the factory floor.
        </p>
        <button className="bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white px-10 py-5 rounded-xl font-headline font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[0.98] transition-all">
          Explore the Collection
        </button>
      </div>
    </section>
  );
}