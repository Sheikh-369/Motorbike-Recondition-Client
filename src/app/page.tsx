
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Hero from './home/components/Hero';
import GalleryCard from './home/components/GalleryCard';
import StandardSection from './home/components/StandardSection';
import Footer from '../components/Footer';
import ServiceGrid from './home/components/ServiceGrid';

export default function Home() {
  const bikes = [
    { category: "SUPERBIKE", name: "Ducati Panigale V4 S", price: "$24,900", displacement: "1103 CC", performance: "214 HP", imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDUCIil7apI6vNwSg3kjNDzCZm8bkA1gpQBa6Nr7OjP-iXHe4BSBCx_puJr-205OPdvjn-4PYbBFMO-x7KBpDEgaXngcNPs-zWaeQI1UtE_yKLEMykkZeEh44l_sBVhHI4l38jhdErLE0kxOJaCxaoZbRiS06YReHpF1rJit9S_zYiVpyc0NkvvnhmN7jrMboI3l17OEwMdYLaY4jk8GlGxIhweP3wx4udxWrCQJL8yLe7SY3bGyXJDip73m1N4UcUfUumypuDfMT5" },
    { category: "ADVENTURE", name: "BMW R 1250 GS", price: "$19,450", displacement: "1254 CC", performance: "136 HP", imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxyw-5g-PKyB_w1OhugwFQ4bGD-SafhcJrJV6L4m9R_7Sgnpr4QmHyN0h3W5UY_rsdY5F22E7mGea3_iuKbqKrTwcLxKDuOm9Z6gj-iaz-Eq4B-49xFtJhLWeaknajeUrxNIXtRXpnp9WAhDYGrtXTQIrH3YZV3niuLO-_BxtrE4OXJRm4-RIMO4ri8UrY10IisDkruAXfwA21sAw0jktFXXLGq7aqgIgfz9eBl9sH0hBm-24h14VjJf0f7WQiLwkFPe1BOFOyrLqY" },
    { category: "CRUISER", name: "Indian Scout Rogue", price: "$13,200", displacement: "1133 CC", performance: "100 HP", imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuChJ4y-_xzoSzlrbIULY1EY8OcqWNcq-ynB8b9MPOeM5M5T4hGfnBm5Y1-OfG0ktg3KyQcferRLsbKF0xEheHIkqJBhaVaG7oVXmqpNq7Nlzu8xKhaG8CucC7I_ZU1HGJD7hpkwUxpFLW_8Fg0vKNwRK3cm4W11s0MxFpxEIbomyreSmY1F0yyigYTO2yGESshBEUSXrDEeygmVELvLRYGWYBrRo7LjwjPLVoy_quSziyaTsbdogkc1Ghznmi3j7UlWocY3oma_Oqe6" },
  ];

  return (
    <main className="bg-[#f6f6ff] font-body text-on-surface antialiased">
      <Navbar />
      <Hero />

      {/* Gallery Section */}
      <section className="py-32 px-6 md:px-12 max-w-[1920px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold font-headline text-on-surface mb-4">The Kinetic Gallery</h2>
            <p className="text-on-surface-variant">Hand-picked superbikes and adventure icons for the discerning rider.</p>
          </div>
          <div className="flex gap-4">
            <button className="p-4 rounded-full bg-surface-container-low hover:bg-surface-container-high transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-4 rounded-full bg-surface-container-low hover:bg-surface-container-high transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {bikes.map((bike) => <GalleryCard key={bike.name} {...bike} />)}
        </div>
      </section>

      <StandardSection />

      {/* Services Grid */}
      <ServiceGrid/>

      {/* Final CTA Banner */}
      <section className="px-6 md:px-12 pb-32">
        <div className="max-w-[1920px] mx-auto relative h-[500px] rounded-xl overflow-hidden flex items-center justify-center text-center">
          <div className="absolute inset-0 z-0">
            <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8FA86sDlNIMNFo-CGG-pAz4uaVZGomSFdRgjcLPtYG00wCMPyCTISPD4tFqcd1H_xH7w6slbXkqwFBSO2LhzoIneNyxXzke6sYoIikofGxnOIWlmWB8hCxzElM4uCOAnSDewWzmmJttp8v581MnCUz2qlbRcRshVzppIF52RVt4IhaekLwBTAWGJFVCe_uQjdtbz-IgPhk5OtWMrC_821b7XmP5MmuUHjv_ABJhNGlBUVpT_EoiGCm3zZWYQqnXkdiin9toQ-04q8" alt="Night road" fill className="object-cover" />
            <div className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm"></div>
          </div>
          <div className="relative z-10 max-w-3xl px-6">
            <h2 className="text-5xl font-extrabold font-headline text-white mb-8 tracking-tighter">Ready to Ride?</h2>
            <p className="text-white/80 text-xl mb-12">Your next masterpiece is waiting. Join the elite community.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-gradient-to-br from-[#006a2d] to-[#6bff8f] text-on-primary-fixed px-12 py-5 rounded-md font-bold text-lg hover:scale-105 transition-transform">
                Explore Inventory
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-5 rounded-md font-bold text-lg hover:bg-white/20 transition-all">
                Schedule a Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}