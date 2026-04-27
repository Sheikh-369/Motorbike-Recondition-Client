import React from 'react';
import Image from 'next/image';

export default function AdminDashboard() {
  return (
    <div className="p-10 space-y-10 max-w-[1600px] mx-auto w-full">
      
      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-[0.2em]">System Command</p>
          <h1 className="text-[52px] font-black text-slate-900 leading-[1.1] tracking-tight">
            Operations <br />
            <span className="text-emerald-800">Overview</span>
          </h1>
        </div>
        
        {/* System Status Pill */}
        <div className="bg-white/60 backdrop-blur-md px-8 py-5 rounded-[2.5rem] shadow-sm border border-white flex items-center gap-5">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">System Status</p>
            <p className="text-lg font-bold text-slate-800">Optimal Performance</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500">
            <span className="material-symbols-outlined text-3xl">check_circle</span>
          </div>
        </div>
      </section>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <KPICard title="Total Revenue" value="$842.5k" trend="+12.4%" icon="payments" />
        <KPICard title="Pending Approval" value="24" trend="-2h avg." icon="pending_actions" />
        <KPICard title="Service Queue" value="118" trend="Active" icon="handyman" />
      </div>

      {/* Tables and Analytics Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Listings Approval Queue */}
        <div className="xl:col-span-8 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h4 className="text-xl font-bold text-slate-800">Listings Approval Queue</h4>
            <button className="text-sm font-bold text-emerald-600 hover:underline">View All</button>
          </div>
          <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-slate-100">
            <table className="w-full">
              <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <tr>
                  <th className="px-8 py-5 text-left">Machine</th>
                  <th className="px-8 py-5 text-left">Seller</th>
                  <th className="px-8 py-5 text-left">Price</th>
                  <th className="px-8 py-5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <TableRow 
                  name="Ducati Panigale V4" 
                  details="2023 • 1.2k mi" 
                  seller="Alex Rossi" 
                  price="$21,500" 
                  img="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=100&h=100&fit=crop" 
                />
                <TableRow 
                  name="BMW S1000RR M" 
                  details="2022 • 400 mi" 
                  seller="Sarah Weber" 
                  price="$24,900" 
                  img="https://images.unsplash.com/photo-1622185135505-2d795003994a?q=80&w=100&h=100&fit=crop" 
                />
                <TableRow 
                  name="Triumph Street 765" 
                  details="2021 • 3.5k mi" 
                  seller="Marc Miller" 
                  price="$9,200" 
                  img="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=100&h=100&fit=crop" 
                />
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Analytics */}
        <div className="xl:col-span-4 space-y-6">
          <h4 className="text-xl font-bold text-slate-800 px-2">Inventory Analytics</h4>
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 h-full">
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Market Trend</p>
                <p className="text-2xl font-black text-slate-800">Upward <br />Momentum</p>
              </div>
              <div className="bg-emerald-100 text-emerald-600 text-[10px] font-black px-3 py-1 rounded-full">+8% Vol.</div>
            </div>
            
            {/* Chart Simulation */}
            <div className="flex items-end justify-between h-48 gap-3 mb-6">
              <div className="flex-1 bg-slate-100 rounded-2xl h-[30%]"></div>
              <div className="flex-1 bg-slate-100 rounded-2xl h-[50%]"></div>
              <div className="flex-1 bg-slate-100 rounded-2xl h-[40%]"></div>
              <div className="flex-1 velocity-gradient rounded-2xl h-[90%] relative">
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[11px] font-bold text-emerald-600">24</span>
              </div>
              <div className="flex-1 bg-slate-100 rounded-2xl h-[45%]"></div>
            </div>
            <div className="flex justify-between text-[9px] font-bold text-slate-300 uppercase tracking-widest">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-components for clean code
function KPICard({ title, value, trend, icon }: { title: string, value: string, trend: string, icon: string }) {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow card-swoosh">
      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{title}</p>
      <div className="flex items-baseline gap-3">
        <h3 className="text-4xl font-black text-slate-800 tracking-tight">{value}</h3>
        <span className={`text-[11px] font-bold ${trend.includes('+') ? 'text-emerald-500' : 'text-orange-500'}`}>
          {trend}
        </span>
      </div>
    </div>
  );
}

function TableRow({ name, details, seller, price, img }: any) {
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-sm">
            <Image src={img} alt={name} fill className="object-cover" />
          </div>
          <div>
            <p className="font-bold text-slate-800 text-sm leading-tight">{name}</p>
            <p className="text-xs text-slate-400 font-medium">{details}</p>
          </div>
        </div>
      </td>
      <td className="px-8 py-6 text-sm font-semibold text-slate-600">{seller}</td>
      <td className="px-8 py-6 text-sm font-black text-emerald-600">{price}</td>
      <td className="px-8 py-6">
        <div className="flex justify-center gap-2">
          <button className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center hover:bg-emerald-200 transition-colors">
            <span className="material-symbols-outlined text-lg">check</span>
          </button>
          <button className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center hover:bg-orange-200 transition-colors">
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      </td>
    </tr>
  );
}