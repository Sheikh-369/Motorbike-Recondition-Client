"use client";

import React from 'react';
import { 
  History, 
  Terminal, 
  ShieldAlert, 
  Database, 
  Download,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

const logEntries = [
  { id: 'LOG-442', event: 'Database Migration', user: 'System/Drizzle', type: 'System', time: '2 mins ago', status: 'Success', detail: 'Applied schema update: add-vin-validation' },
  { id: 'LOG-441', event: 'Inventory Deleted', user: 'Zunaid Ahmed', type: 'Mutation', time: '14 mins ago', status: 'Warning', detail: 'Deleted Listing ID: PC-99381-K (Ninja H2R)' },
  { id: 'LOG-440', event: 'Failed Login', user: '192.168.1.45', type: 'Security', time: '1 hour ago', status: 'Critical', detail: 'Unauthorized access attempt on /admin/settings' },
  { id: 'LOG-439', event: 'Media Upload', user: 'Lorenzo V.', type: 'Action', time: '3 hours ago', status: 'Success', detail: 'Uploaded 4 high-res assets to Cloudinary (Panigale V4)' },
  { id: 'LOG-438', event: 'Sales Status Change', user: 'Sarah Miller', type: 'Mutation', time: '5 hours ago', status: 'Success', detail: 'Marked TXN-8842 as Completed' },
];

export default function LogsPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <p className="text-[11px] font-bold text-[#006a2d] uppercase tracking-[0.2em] mb-2">Audit Trail</p>
          <h1 className="text-[48px] font-black text-slate-900 leading-none tracking-tight font-headline">
            System <span className="text-[#006a2d]">Logs</span>
          </h1>
        </div>
        
        <div className="flex gap-3">
          <button className="bg-white px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Download className="w-4 h-4" /> Archive Logs
          </button>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search events or users..." 
              className="bg-white border border-slate-200 pl-11 pr-6 py-3 rounded-2xl text-sm focus:ring-2 focus:ring-[#006a2d]/20 outline-none w-64 transition-all"
            />
          </div>
        </div>
      </header>

      {/* Real-time Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#eef0ff] p-6 rounded-[2rem] flex items-center gap-5">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#006a2d] shadow-sm">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Listeners</p>
            <p className="text-xl font-black text-slate-900">4 Core Nodes</p>
          </div>
        </div>
        <div className="bg-zinc-900 p-6 rounded-[2rem] flex items-center gap-5 text-white">
          <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center text-[#6bff8f]">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-400/60 uppercase tracking-widest">DB Uptime</p>
            <p className="text-xl font-black">99.98%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center gap-5 shadow-sm">
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Security Flags</p>
            <p className="text-xl font-black text-slate-900">1 Critical</p>
          </div>
        </div>
      </div>

      {/* Logs Console Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30 font-headline">
          <div className="flex items-center gap-3">
             <History className="w-5 h-5 text-[#006a2d]" />
             <h3 className="font-black text-slate-800">Terminal Output</h3>
          </div>
          <button className="flex items-center gap-2 text-[11px] font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors">
            <Filter className="w-3 h-3" /> Filter by Type
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white">
              <tr className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] border-b border-slate-50">
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5">Event & Classification</th>
                <th className="px-8 py-5">Origin/User</th>
                <th className="px-8 py-5">Integrity</th>
                <th className="px-8 py-5 text-right">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-body">
              {logEntries.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span className="text-[11px] font-semibold">{log.time}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-bold text-slate-800 text-sm mb-0.5">{log.event}</p>
                    <span className="text-[9px] font-black uppercase tracking-tighter text-[#006a2d]/60">{log.type}</span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm font-semibold text-slate-600">{log.user}</p>
                    <p className="text-[10px] text-slate-400 truncate max-w-[200px]">{log.detail}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      {log.status === 'Success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : log.status === 'Critical' ? (
                        <XCircle className="w-4 h-4 text-red-500 animate-pulse" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-amber-500" />
                      )}
                      <span className={`text-[10px] font-black uppercase ${
                        log.status === 'Success' ? 'text-emerald-600' : 
                        log.status === 'Critical' ? 'text-red-600' : 'text-amber-600'
                      }`}>
                        {log.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-md">
                      {log.id}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}