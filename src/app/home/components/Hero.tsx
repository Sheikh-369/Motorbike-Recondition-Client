import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#f6f6ff]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 flex justify-end">
        <div className="relative w-full h-full lg:w-[85%]">
           <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd24oWPPz0qnlry18eSVpv5fwz0d5CBfNcMtqsW63-8GEvKQQU1WWnLgIPPtwfcAyqXkgwsxSJJK1A25HH0GiUeIYSxtHb8BSJWG7_qalrh5J-cRCSy2djd3DOATKnfkzkCK2W3sdG425eIXINrymi06crsNHvKXijLvfbpOWx1LW43OP2VWvjj1tB5bGhjMxmZKDX-s7RHcnnJ7jOwXHMolC2TJ-GTcfwdlJPBedxgouKPrAArI2-PtpaUB-rEyUV4eRQK0Llw_6j" 
            alt="High-performance motorcycle detail"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Subtle overlay to soften the image edges */}
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        
        {/* The Master Gradient Overlay - This creates the white-to-transparent fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f6f6ff] via-[#f6f6ff]/80 to-transparent z-10 w-full lg:w-[70%]"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto w-full">
        <div className="max-w-3xl">
          <span className="inline-block bg-[#7afbb7] text-[#005e3a] px-3 py-1 rounded-md text-[10px] font-bold tracking-widest mb-8 uppercase font-label">
            Performance Reimagined
          </span>
          
          <h1 className="text-5xl md:text-6xl lg:text-[72px] font-extrabold font-headline leading-[1.05] tracking-tight text-[#272e42] mb-8">
            Precision Reconditioned. <br/>
            <span className="text-[#006a2d] italic">Engineered for the Road.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#535b71] mb-12 max-w-xl leading-relaxed font-medium">
            Experience the pinnacle of pre-owned motorcycles. Each machine is hand-selected and rigorously certified for uncompromising performance.
          </p>
          
          <div className="flex flex-wrap gap-5">
            <button className="bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white px-10 py-5 rounded-lg font-bold flex items-center gap-3 shadow-lg hover:shadow-green-900/20 transition-all active:scale-95">
              Browse Motorcycles
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </button>
            
            <button className="bg-[#d9e2ff] text-[#006a2d] px-10 py-5 rounded-lg font-bold hover:bg-[#ced9ff] transition-colors active:scale-95">
              Sell Your Bike
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}