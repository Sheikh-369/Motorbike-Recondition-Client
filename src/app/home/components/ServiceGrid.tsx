import React from 'react';

const ServiceCard = ({ icon, title, desc }: { icon: string; title: string; desc: string }) => (
  <div className="bg-[#e3e3ec] p-10 rounded-[2.5rem] hover:shadow-xl transition-all duration-500 group cursor-pointer border border-zinc-100 flex flex-col items-start text-left">
    <div className="mb-8 w-12 h-12 flex items-center justify-center">
      <span className="material-symbols-outlined text-3xl text-[#006a2d] font-light group-hover:scale-110 transition-transform">
        {icon}
      </span>
    </div>
    <h3 className="font-bold text-xl mb-3 text-[#272e42] tracking-tight">
      {title}
    </h3>
    <p className="text-sm text-[#535b71] leading-relaxed">
      {desc}
    </p>
  </div>
);

export default function ServiceGrid() {
  const services = [
    { icon: "speed", title: "Performance Tuning", desc: "ECU remapping and suspension setup." },
    { icon: "shield", title: "Ceramic Protection", desc: "Aerospace-grade paint protection." },
    { icon: "local_shipping", title: "White Glove Delivery", desc: "Enclosed transport to your door." },
    { icon: "account_balance_wallet", title: "Bespoke Finance", desc: "Tailored lending for premium assets." },
  ];

  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-black text-[#272e42] mb-4 tracking-tight">Precision Services</h2>
        <p className="text-[#535b71] max-w-2xl mx-auto text-lg">
          Beyond the sale, we offer specialized care to keep your machine in peak performance.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((s) => <ServiceCard key={s.title} {...s} />)}
      </div>
    </section>
  );
}