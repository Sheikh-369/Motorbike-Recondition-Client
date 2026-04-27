// import React from 'react';

// export default function PhilosophyCTA() {
//   return (
//     <>
//       <section className="py-32 px-8 md:px-16">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
//           <div className="w-full md:w-1/2 order-2 md:order-1">
//             <h2 className="font-headline text-5xl font-black tracking-tight text-zinc-900 mb-8 uppercase italic leading-none">The Gallery Philosophy</h2>
//             <p className="text-zinc-500 text-lg leading-relaxed mb-6 font-medium">
//               Born in a small precision machine shop in 2012, The Precision Cycle was founded on a singular frustration: the lack of transparency in the pre-owned market.
//             </p>
//             <p className="text-zinc-500 text-lg leading-relaxed mb-10 font-medium">
//               We believe a motorcycle is more than a vehicle—it's a kinetic sculpture. Our "Gallery" approach ensures every detail, from titanium bolts to fuel mapping, is documented with total clarity.
//             </p>
//             <div className="p-10 border-l-8 border-green-600 bg-zinc-50 rounded-r-2xl">
//               <p className="italic text-zinc-900 font-headline text-2xl font-bold leading-tight">
//                 "We don't repair bikes. We restore the intention of the original engineer."
//               </p>
//               <span className="block mt-6 font-black text-[10px] tracking-[0.3em] uppercase text-zinc-400">— Marcus Thorne, Founder</span>
//             </div>
//           </div>
//           <div className="w-full md:w-1/2 order-1 md:order-2">
//             <img 
//               alt="Workshop Portrait" 
//               className="rounded-3xl w-full aspect-square object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
//               src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="py-24 px-8 md:px-16">
//         <div className="max-w-7xl mx-auto bg-zinc-900 rounded-[3rem] p-16 md:p-24 relative overflow-hidden shadow-2xl">
//           <div className="relative z-10 text-center space-y-10">
//             <h2 className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter uppercase italic leading-[0.9]">
//               Ready to feel the <br/><span className="text-green-400">difference?</span>
//             </h2>
//             <p className="text-zinc-400 text-xl max-w-2xl mx-auto font-medium">
//               Schedule a private viewing at the Kinetic Gallery or browse our current inventory of certified machines.
//             </p>
//             <div className="flex flex-col md:flex-row justify-center gap-6">
//               <button className="bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white px-12 py-5 rounded-xl font-headline font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[0.98] transition-all">
//                 View Inventory
//               </button>
//               <button className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-12 py-5 rounded-xl font-headline font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
//                 Book a Private Tour
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

//2nd
import React from 'react';

export default function PhilosophyCTA() {
  return (
    <>
      <section className="py-20 px-6 md:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-20 items-center">
          
          {/* Text Content */}
          <div className="w-full md:w-1/2 order-2 md:order-1 text-left">
            <h2 className="font-headline text-3xl md:text-5xl font-black tracking-tight text-zinc-900 mb-6 uppercase italic leading-none">
              The Gallery Philosophy
            </h2>
            <p className="text-zinc-500 text-base md:text-lg leading-relaxed mb-6 font-medium">
              Born in a small precision machine shop in 2012, The Precision Cycle was founded on a singular frustration: the lack of transparency in the pre-owned market.
            </p>
            <p className="text-zinc-500 text-base md:text-lg leading-relaxed mb-8 font-medium">
              We believe a motorcycle is more than a vehicle—it's a kinetic sculpture. Our "Gallery" approach ensures every detail is documented with total clarity.
            </p>
            
            <div className="p-6 md:p-10 border-l-4 md:border-l-8 border-green-600 bg-zinc-50 rounded-r-2xl">
              <p className="italic text-zinc-900 font-headline text-xl md:text-2xl font-bold leading-tight">
                "We don't repair bikes. We restore the intention of the original engineer."
              </p>
              <span className="block mt-4 font-black text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-zinc-400">
                — Marcus Thorne, Founder
              </span>
            </div>
          </div>

          {/* Image Content */}
          <div className="w-full md:w-1/2 order-1 md:order-2">
            <img 
              alt="Workshop Portrait" 
              className="rounded-3xl w-full aspect-[4/3] md:aspect-square object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80"
            />
          </div>
        </div>
      </section>

      {/* Dark CTA Section */}
      <section className="py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-7xl mx-auto bg-zinc-900 rounded-[2rem] md:rounded-[3rem] p-8 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 text-center space-y-8 md:space-y-10">
            <h2 className="text-4xl md:text-7xl font-headline font-black text-white tracking-tighter uppercase italic leading-[0.9]">
              Ready to feel the <br/><span className="text-green-400">difference?</span>
            </h2>
            <p className="text-zinc-400 text-base md:text-xl max-w-2xl mx-auto font-medium">
              Schedule a private viewing at the Kinetic Gallery or browse our current inventory of certified machines.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
              <button className="w-full sm:w-auto bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white px-8 md:px-12 py-4 md:py-5 rounded-xl font-headline font-black text-[10px] md:text-xs uppercase tracking-widest shadow-xl hover:scale-[0.98] transition-all">
                View Inventory
              </button>
              <button className="w-full sm:w-auto bg-white/5 backdrop-blur-md text-white border border-white/10 px-8 md:px-12 py-4 md:py-5 rounded-xl font-headline font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                Book a Private Tour
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}