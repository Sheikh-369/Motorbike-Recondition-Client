// import Navbar from "@/src/components/Navbar";
// import AboutHero from "./components/AboutHero";
// import EngineeringStandards from "./components/EngineeringStandards";
// import PhilosophyCTA from "./components/PhilosophyCTA";
// import StatsBento from "./components/StatsBento";
// import Footer from "@/src/components/Footer";


// export default function AboutPage() {
//   return (
//     <div className="bg-[#f6f6ff] font-body text-[#272e42] antialiased">
//             <Navbar/>
//     <main className="pt-20 bg-white">
//       <AboutHero />
//       <EngineeringStandards />
//       <StatsBento />
      
//       {/* Certifications Row */}
//       <section className="py-16 px-8 bg-zinc-50 overflow-hidden border-y border-zinc-100">
//         <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
//           <div className="flex items-center gap-2 font-headline font-black text-sm uppercase tracking-widest text-zinc-900 italic">
//             <span className="material-symbols-outlined text-base">shield</span> ISO 9001
//           </div>
//           <div className="flex items-center gap-2 font-headline font-black text-sm uppercase tracking-widest text-zinc-900 italic">
//             <span className="material-symbols-outlined text-base">speed</span> DYNOJET CERTIFIED
//           </div>
//           <div className="flex items-center gap-2 font-headline font-black text-sm uppercase tracking-widest text-zinc-900 italic">
//             <span className="material-symbols-outlined text-base">workspace_premium</span> ELITE ENGINEERING
//           </div>
//         </div>
//       </section>

//       <PhilosophyCTA />
//     </main>
//     <Footer/>
//     </div>
//   );
// }

//2nd
'use client'
import Navbar from "@/src/components/Navbar";
import AboutHero from "./components/AboutHero";
import EngineeringStandards from "./components/EngineeringStandards";
import PhilosophyCTA from "./components/PhilosophyCTA";
import StatsBento from "./components/StatsBento";
import Footer from "@/src/components/Footer";

export default function AboutPage() {
  return (
    <div className="bg-[#f6f6ff] font-body text-[#272e42] antialiased overflow-x-hidden">
      <Navbar />
      <main className="pt-20 bg-white">
        <AboutHero />
        <EngineeringStandards />
        <StatsBento />

        {/* Certifications Row */}
        <section className="py-16 px-4 bg-zinc-50 overflow-hidden border-y border-zinc-100">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-6 md:gap-24 opacity-30 grayscale contrast-125">
            <div className="flex items-center gap-2 font-headline font-black text-xs md:text-sm uppercase tracking-widest text-zinc-900 italic whitespace-nowrap">
              <span className="material-symbols-outlined text-base">shield</span> ISO 9001
            </div>
            <div className="flex items-center gap-2 font-headline font-black text-xs md:text-sm uppercase tracking-widest text-zinc-900 italic whitespace-nowrap">
              <span className="material-symbols-outlined text-base">speed</span> DYNOJET CERTIFIED
            </div>
            <div className="flex items-center gap-2 font-headline font-black text-xs md:text-sm uppercase tracking-widest text-zinc-900 italic whitespace-nowrap">
              <span className="material-symbols-outlined text-base">workspace_premium</span> ELITE ENGINEERING
            </div>
          </div>
        </section>

        <PhilosophyCTA />
      </main>
      <Footer />
    </div>
  );
}