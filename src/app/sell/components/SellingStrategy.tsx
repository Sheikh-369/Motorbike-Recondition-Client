export default function SellingStrategy() {
  const strategies = [
    {
      id: "direct",
      icon: "straight",
      title: "Sell Directly",
      desc: "List your bike exactly as it is for maximum private-party value through our verified network."
    },
    {
      id: "recon",
      icon: "build",
      title: "Request Reconditioning",
      desc: "Let our master technicians detail and service your bike to increase market premium and speed up sale."
    }
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-4">
        <h2 className="text-2xl font-headline font-black text-zinc-900 mb-2 uppercase italic">Selling Strategy</h2>
        <p className="text-sm text-zinc-500 font-medium">Choose how you want to move your machine through our network.</p>
      </div>

      <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
        {strategies.map((strategy) => (
          <label key={strategy.id} className="relative flex-1 cursor-pointer group">
            <input 
              type="radio" 
              name="strategy" 
              defaultChecked={strategy.id === "direct"} 
              className="peer sr-only" 
            />
            <div className="h-full p-8 rounded-2xl bg-white border-2 border-zinc-100 peer-checked:border-green-600 peer-checked:bg-green-50/30 transition-all shadow-sm hover:shadow-md">
              <div className="flex justify-between items-start mb-8">
                <span className="material-symbols-outlined text-green-700 text-4xl group-hover:scale-110 transition-transform">
                  {strategy.icon}
                </span>
                {/* Custom Radio Circle */}
                <div className="w-6 h-6 rounded-full border-2 border-zinc-200 peer-checked:bg-green-600 flex items-center justify-center transition-all bg-white">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-600 opacity-0 peer-checked:opacity-100"></div>
                </div>
              </div>
              
              <h3 className="text-xl font-headline font-black text-zinc-900 mb-3 uppercase italic tracking-tight">
                {strategy.title}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed font-medium">
                {strategy.desc}
              </p>
            </div>
          </label>
        ))}
      </div>
    </section>
  );
}