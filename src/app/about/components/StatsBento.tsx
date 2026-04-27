// import React from 'react';

// export default function StatsBento() {
//   return (
//     <section className="py-24 px-8 md:px-16 bg-white">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {/* Card 1 */}
//           <div className="bg-zinc-50 p-12 rounded-3xl flex flex-col justify-between min-h-[320px] border border-zinc-100">
//             <span className="material-symbols-outlined text-green-700 text-5xl">verified_user</span>
//             <div>
//               <div className="text-5xl font-headline font-black text-zinc-900 uppercase italic">3-Year</div>
//               <div className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 mt-2">Kinetic Guarantee</div>
//             </div>
//           </div>

//           {/* Featured Card */}
//           <div className="bg-green-700 text-white p-12 rounded-3xl flex flex-col justify-between min-h-[320px] md:scale-105 shadow-2xl relative overflow-hidden">
//             <span className="material-symbols-outlined text-5xl opacity-40">manufacturing</span>
//             <div className="relative z-10">
//               <div className="text-5xl font-headline font-black uppercase italic">240 hrs</div>
//               <div className="text-[10px] uppercase tracking-[0.2em] font-black opacity-70 mt-2">Avg. Reconditioning Time</div>
//             </div>
//             <span className="absolute -bottom-10 -right-10 material-symbols-outlined text-[15rem] opacity-10 rotate-12">settings_suggest</span>
//           </div>

//           {/* Card 3 */}
//           <div className="bg-zinc-50 p-12 rounded-3xl flex flex-col justify-between min-h-[320px] border border-zinc-100">
//             <span className="material-symbols-outlined text-green-700 text-5xl">public</span>
//             <div>
//               <div className="text-5xl font-headline font-black text-zinc-900 uppercase italic">Worldwide</div>
//               <div className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 mt-2">Curated Logistics</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

//2nd
import React from 'react';

export default function StatsBento() {
  return (
    <section className="py-20 px-4 md:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Card 1 */}
          <div className="bg-zinc-50 p-8 md:p-12 rounded-3xl flex flex-col justify-between min-h-[280px] md:min-h-[320px] border border-zinc-100">
            <span className="material-symbols-outlined text-green-700 text-4xl md:text-5xl">verified_user</span>
            <div>
              <div className="text-4xl md:text-5xl font-headline font-black text-zinc-900 uppercase italic">3-Year</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 mt-2">Kinetic Guarantee</div>
            </div>
          </div>

          {/* Featured Card */}
          <div className="bg-green-700 text-white p-8 md:p-12 rounded-3xl flex flex-col justify-between min-h-[280px] md:min-h-[320px] md:scale-105 shadow-2xl relative overflow-hidden">
            <span className="material-symbols-outlined text-4xl md:text-5xl opacity-40">manufacturing</span>
            <div className="relative z-10">
              <div className="text-4xl md:text-5xl font-headline font-black uppercase italic">240 hrs</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-black opacity-70 mt-2">Avg. Reconditioning Time</div>
            </div>
            {/* Hidden on very small screens to prevent layout breaks, visible on tablet+ */}
            <span className="absolute -bottom-10 -right-10 material-symbols-outlined text-[10rem] md:text-[15rem] opacity-10 rotate-12 pointer-events-none">
              settings_suggest
            </span>
          </div>

          {/* Card 3 */}
          <div className="bg-zinc-50 p-8 md:p-12 rounded-3xl flex flex-col justify-between min-h-[280px] md:min-h-[320px] border border-zinc-100">
            <span className="material-symbols-outlined text-green-700 text-4xl md:text-5xl">public</span>
            <div>
              <div className="text-4xl md:text-5xl font-headline font-black text-zinc-900 uppercase italic">Worldwide</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 mt-2">Curated Logistics</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}