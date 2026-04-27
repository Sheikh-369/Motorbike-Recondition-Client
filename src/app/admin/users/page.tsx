"use client";

import React from 'react';
import Image from 'next/image';
import { 
  UserPlus, 
  ShieldCheck, 
  Mail, 
  MoreHorizontal, 
  Circle, 
  Search,
  Filter
} from 'lucide-react';

const users = [
  { id: 'USR-001', name: 'Zunaid Ahmed', email: 'zunaid@precision.dev', role: 'Super Admin', status: 'Active', avatar: '1' },
  { id: 'USR-102', name: 'Lorenzo Rossi', email: 'lorenzo@ducati.it', role: 'Vendor', status: 'Active', avatar: '2' },
  { id: 'USR-205', name: 'Sarah Miller', email: 'sarah.m@garage.com', role: 'Editor', status: 'Offline', avatar: '3' },
  { id: 'USR-312', name: 'Marcus Weber', email: 'weber@bmw-m.de', role: 'Vendor', status: 'Away', avatar: '4' },
];

export default function UsersPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <p className="text-[11px] font-bold text-[#006a2d] uppercase tracking-[0.2em] mb-2">Access Control</p>
          <h1 className="text-[48px] font-black text-slate-900 leading-none tracking-tight font-headline">
            User <span className="text-[#006a2d]">Registry</span>
          </h1>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search users..." 
              className="bg-white border border-slate-200 pl-11 pr-6 py-3 rounded-2xl text-sm focus:ring-2 focus:ring-[#006a2d]/20 outline-none w-64 transition-all"
            />
          </div>
          <button className="bg-[#006a2d] text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-[#006a2d]/20 flex items-center gap-2 hover:opacity-90 transition-all">
            <UserPlus className="w-4 h-4" /> Add Member
          </button>
        </div>
      </header>

      {/* User Metrics Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Platform Reach</p>
            <h3 className="text-4xl font-black text-slate-900">12,482</h3>
            <p className="text-xs text-emerald-600 font-bold">+12% from last month</p>
          </div>
          <div className="flex -space-x-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden">
                <img src={`http://googleusercontent.com/profile/picture/${i + 5}`} alt="User" className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-white bg-[#6bff8f] flex items-center justify-center text-[#004a1d] text-xs font-black">
              +4k
            </div>
          </div>
        </div>

        <div className="bg-[#006a2d] p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
          <div className="relative z-10">
            <ShieldCheck className="w-8 h-8 mb-4 text-[#6bff8f]" />
            <h4 className="text-xl font-bold mb-1 tracking-tight">Security Protocol</h4>
            <p className="text-emerald-100/70 text-xs leading-relaxed">
              All administrative actions are currently being logged under verified session tokens.
            </p>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-20">
             <Circle className="w-24 h-24 stroke-[10px]" />
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <h3 className="font-black text-slate-800 font-headline">Active Personnel</h3>
          <button className="p-2 hover:bg-slate-100 rounded-xl transition-all">
            <Filter className="w-4 h-4 text-slate-400" />
          </button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white">
              <th className="px-8 py-5">Identity</th>
              <th className="px-8 py-5">Privileges</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl overflow-hidden shadow-sm">
                      <img src={`http://googleusercontent.com/profile/picture/${user.avatar}`} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{user.name}</p>
                      <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${user.role === 'Super Admin' ? 'bg-[#006a2d]' : 'bg-slate-300'}`} />
                    <span className="text-sm font-semibold text-slate-600">{user.role}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider 
                    ${user.status === 'Active' ? 'bg-[#7afbb7] text-[#00492c]' : 'bg-slate-100 text-slate-400'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="p-2 hover:bg-slate-200 rounded-xl transition-all text-slate-400 hover:text-slate-900">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}