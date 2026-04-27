"use client";

import React from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShoppingBag, 
  CreditCard, 
  Calendar,
  Filter
} from 'lucide-react';

const recentSales = [
  { id: 'TXN-9021', machine: 'Ducati Panigale V4', buyer: 'Lorenzo V.', amount: '$31,200', date: 'Oct 24', status: 'Completed' },
  { id: 'TXN-8842', machine: 'BMW S1000RR', buyer: 'Marcus A.', amount: '$26,500', date: 'Oct 23', status: 'Processing' },
  { id: 'TXN-7731', machine: 'Triumph Street RS', buyer: 'Sarah J.', amount: '$14,200', date: 'Oct 23', status: 'Completed' },
  { id: 'TXN-6620', machine: 'Kawasaki H2R', buyer: 'Ghost Rider', amount: '$56,000', date: 'Oct 22', status: 'Failed' },
];

export default function SalesPage() {
  return (
    <div className="space-y-10">
      {/* Sales Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <p className="text-[11px] font-bold text-[#006a2d] uppercase tracking-[0.2em] mb-2">Revenue Streams</p>
          <h1 className="text-[48px] font-black text-slate-900 leading-none tracking-tight font-headline">
            Sales <span className="text-[#006a2d]">Performance</span>
          </h1>
        </div>
        
        <div className="flex gap-3">
          <button className="bg-white px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Calendar className="w-4 h-4" /> Export Report
          </button>
          <button className="bg-[#006a2d] text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-[#006a2d]/20 flex items-center gap-2 hover:opacity-90 transition-all">
            <Filter className="w-4 h-4" /> Filter Data
          </button>
        </div>
      </header>

      {/* Sales Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Sales" value="$1.2M" trend="+14.2%" isUp={true} icon={<ShoppingBag />} />
        <StatCard title="Avg. Order" value="$24.5k" trend="+5.1%" isUp={true} icon={<TrendingUp />} />
        <StatCard title="Conversion" value="3.42%" trend="-0.4%" isUp={false} icon={<ArrowUpRight />} />
        <StatCard title="Pending" value="$84.2k" trend="Static" isUp={null} icon={<CreditCard />} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Transaction Table */}
        <div className="xl:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-slate-800 px-2 font-headline">Recent Transactions</h3>
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="px-8 py-5">Transaction</th>
                  <th className="px-8 py-5">Buyer</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <p className="font-bold text-slate-800 text-sm">{sale.machine}</p>
                      <p className="text-[11px] text-slate-400 font-medium">#{sale.id}</p>
                    </td>
                    <td className="px-8 py-6 text-sm font-semibold text-slate-600">{sale.buyer}</td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider 
                        ${sale.status === 'Completed' ? 'bg-[#7afbb7] text-[#00492c]' : 
                          sale.status === 'Failed' ? 'bg-red-100 text-red-600' : 'bg-[#00e0fd]/20 text-[#005561]'}`}>
                        {sale.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right font-black text-slate-900">{sale.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Growth Forecast Card */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-800 px-2 font-headline">Targeting</h3>
          <div className="bg-zinc-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2">Q4 Goal</p>
              <h4 className="text-3xl font-black mb-6 leading-tight">82% of Target <br/> Reached</h4>
              
              <div className="space-y-4">
                <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full velocity-gradient w-[82%] rounded-full shadow-[0_0_20px_rgba(107,255,143,0.3)]" />
                </div>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                  You are <span className="text-white font-bold">$18,400</span> away from your monthly precision milestone.
                </p>
              </div>
            </div>
            {/* Background Accent */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#006a2d]/20 rounded-full blur-3xl group-hover:bg-[#006a2d]/40 transition-all duration-700" />
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Top Region</p>
             <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">North America</span>
                <span className="text-emerald-600 font-black">42%</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, isUp, icon }: any) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#006a2d] group-hover:text-white transition-all duration-300">
          {icon}
        </div>
        {isUp !== null && (
          <div className={`flex items-center text-[11px] font-black ${isUp ? 'text-emerald-500' : 'text-red-500'}`}>
            {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
    </div>
  );
}