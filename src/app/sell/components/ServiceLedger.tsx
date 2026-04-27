import React from "react";

export default function ServiceLedger() {
  const records = [
    { id: "log", title: "Digital Service Log", icon: "menu_book", desc: "PDF or scans of your official service booklet." },
    { id: "mod", title: "Modification Receipts", icon: "receipt_long", desc: "Invoices for aftermarket parts (ECU, Exhaust, etc)." },
    { id: "own", title: "Title & Registration", icon: "assignment_ind", desc: "Proof of ownership and clear title documentation." }
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-4">
        <h2 className="text-2xl font-headline font-black text-zinc-900 mb-2 uppercase italic">Service Ledger</h2>
        <p className="text-sm text-zinc-500 font-medium">A machine's value is in its history. Prove the maintenance precision.</p>
      </div>

      <div className="lg:col-span-8 space-y-4">
        {records.map((item) => (
          <div key={item.id} className="group flex items-center justify-between p-6 bg-white border border-zinc-200 rounded-2xl hover:border-green-600 transition-all shadow-sm">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:text-green-600 group-hover:bg-green-50 transition-colors">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div>
                <h3 className="font-headline font-black text-zinc-900 uppercase italic tracking-tight">{item.title}</h3>
                <p className="text-xs text-zinc-400 font-medium">{item.desc}</p>
              </div>
            </div>
            <button type="button" className="px-4 py-2 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-green-700 transition-colors">
              Upload
            </button>
          </div>
        ))}
        
        {/* Maintenance Toggle */}
        <div className="mt-8 p-6 bg-[#d9e2ff]/30 rounded-2xl border border-[#d1dcff]">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#272e42]">verified</span>
            <p className="text-sm font-medium text-[#272e42]">
              All documents are encrypted and verified by our master technicians during the 120-point inspection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}