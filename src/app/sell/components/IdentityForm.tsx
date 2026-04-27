export default function IdentityForm() {
  const inputs = [
    { label: "Manufacturer", placeholder: "e.g. Ducati, BMW, Triumph", type: "text" },
    { label: "Model Name", placeholder: "e.g. Panigale V4 S", type: "text" },
    { label: "Production Year", placeholder: "2024", type: "number" },
    { label: "Current Mileage (KM)", placeholder: "0", type: "number" },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-4">
        <h2 className="text-2xl font-headline font-black text-zinc-900 mb-2 uppercase italic">The Identity</h2>
        <p className="text-sm text-zinc-500 font-medium">Essential information that defines the make, age, and wear of your bike.</p>
      </div>
      
      <div className="lg:col-span-8 bg-zinc-50 rounded-2xl p-8 md:p-12 space-y-8 border border-zinc-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {inputs.map((input) => (
            <div key={input.label} className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">
                {input.label}
              </label>
              <input 
                type={input.type}
                placeholder={input.placeholder}
                className="w-full bg-white border border-zinc-200 rounded-xl px-6 py-4 text-zinc-900 focus:ring-2 focus:ring-green-600/20 focus:border-green-600 outline-none transition-all placeholder:text-zinc-300 font-medium"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}