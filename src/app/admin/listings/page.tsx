"use client";

import React from 'react';
import Image from 'next/image';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Edit3, 
  Eye, 
  Trash2, 
  MoreVertical,
  Receipt 
} from 'lucide-react';

const listings = [
  { id: 'PC-88291-D', model: 'Panigale V4 S', brand: 'Ducati', status: 'Approved', price: '$28,450', img: '6' },
  { id: 'PC-11023-B', model: 'R NineT Pure', brand: 'BMW Motorrad', status: 'Pending', price: '$14,200', img: '7' },
  { id: 'PC-99381-K', model: 'Ninja H2R', brand: 'Kawasaki', status: 'Sold', price: '$55,000', img: '8' },
  { id: 'PC-44512-T', model: 'Street Triple RS', brand: 'Triumph', status: 'Approved', price: '$12,750', img: '9' },
];

export default function ListingsManagement() {
  return (
    <div className="flex-1 p-12 overflow-y-auto">
      {/* Header */}
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-[3.5rem] leading-none font-headline font-extrabold tracking-tight text-slate-900 mb-2">
            Listing <span className="text-[#006a2d]">Management</span>
          </h1>
          <p className="text-slate-500 font-body text-lg">
            Oversee and validate every precision machine in the gallery.
          </p>
        </div>
        
        <div className="flex items-center gap-4 bg-[#eef0ff] p-2 rounded-xl">
          <div className="px-4 py-2 bg-white rounded-md shadow-sm flex items-center gap-2">
            <span className="text-[#006a2d] font-bold">124</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Active</span>
          </div>
          <div className="px-4 py-2 flex items-center gap-2">
            <span className="text-slate-700 font-bold">12</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Pending</span>
          </div>
        </div>
      </header>

      {/* Filters Section */}
      <section className="bg-[#eef0ff] rounded-xl p-8 mb-8 flex flex-wrap gap-6 items-center">
        <FilterSelect label="Manufacturer" options={['All Manufacturers', 'Ducati', 'BMW Motorrad', 'Kawasaki', 'Triumph']} />
        <FilterSelect label="Condition" options={['All Conditions', 'Showroom Grade', 'Excellent', 'Used - Verified']} />
        
        <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
          <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 px-1">Search Listing</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              className="w-full bg-white border-none rounded-md pl-10 pr-4 py-3 focus:ring-2 focus:ring-[#006a2d]/40 text-slate-800" 
              placeholder="VIN, Model or Owner..." 
              type="text"
            />
          </div>
        </div>

        <button className="self-end mb-1 bg-[#006a2d] text-white px-8 py-3 rounded-md font-bold hover:opacity-90 transition-all shadow-md">
          Apply Filters
        </button>
      </section>

      {/* Table Section */}
      <section className="bg-white rounded-xl overflow-hidden shadow-xl shadow-slate-200/50">
        <div className="grid grid-cols-12 bg-slate-900 text-white p-6 text-[10px] uppercase tracking-widest font-bold">
          <div className="col-span-4">Motorcycle Details</div>
          <div className="col-span-2">Manufacturer</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Price</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        <div className="divide-y divide-slate-100">
          {listings.map((item) => (
            <ListingRow key={item.id} {...item} />
          ))}
        </div>
      </section>

      {/* Pagination */}
      <div className="mt-8 flex justify-between items-center px-4">
        <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Showing 4 of 124 results</p>
        <div className="flex gap-2">
          <PaginationButton icon={<ChevronLeft className="w-5 h-5" />} />
          <PaginationButton label="1" active />
          <PaginationButton label="2" />
          <PaginationButton label="3" />
          <PaginationButton icon={<ChevronRight className="w-5 h-5" />} />
        </div>
      </div>
    </div>
  );
}

// Internal Components
function FilterSelect({ label, options }: { label: string, options: string[] }) {
  return (
    <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
      <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 px-1">{label}</label>
      <select className="bg-white border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-[#006a2d]/40 text-slate-800">
        {options.map(opt => <option key={opt}>{opt}</option>)}
      </select>
    </div>
  );
}

function ListingRow({ id, model, brand, status, price, img }: any) {
  const isSold = status === 'Sold';
  const isPending = status === 'Pending';

  return (
    <div className={`grid grid-cols-12 items-center p-6 border-b border-slate-100 hover:bg-slate-50 transition-colors group ${isPending ? 'bg-slate-50/40' : ''}`}>
      <div className="col-span-4 flex items-center gap-4">
        <div className={`w-20 h-14 bg-slate-200 rounded-lg overflow-hidden relative ${isSold ? 'grayscale' : ''}`}>
          <Image 
            src={`http://googleusercontent.com/profile/picture/${img}`} 
            alt={model} 
            fill 
            className={`object-cover ${isSold ? 'opacity-60' : ''}`} 
          />
        </div>
        <div className={isSold ? 'opacity-60' : ''}>
          <h4 className="font-headline font-bold text-slate-900">{model}</h4>
          <p className="text-xs text-slate-400 font-body">ID: {id}</p>
        </div>
      </div>
      
      <div className={`col-span-2 font-body text-slate-700 ${isSold ? 'opacity-60' : ''}`}>{brand}</div>
      
      <div className="col-span-2">
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider 
          ${isPending ? 'bg-[#00e0fd] text-[#004b56]' : isSold ? 'bg-slate-200 text-slate-500' : 'bg-[#7afbb7] text-[#005e3a]'}`}>
          {status}
        </span>
      </div>
      
      <div className={`col-span-2 font-headline font-extrabold text-slate-900 ${isSold ? 'opacity-60' : ''}`}>{price}</div>
      
      <div className="col-span-2 flex justify-end gap-2 transition-opacity duration-200">
        {isPending ? (
          <button className="bg-[#006a2d] text-white px-4 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform">
            Approve
          </button>
        ) : (
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <ActionButton icon={<Edit3 className="w-4 h-4" />} />
            <ActionButton icon={<Eye className="w-4 h-4" />} />
            {isSold ? <ActionButton icon={<Receipt className="w-4 h-4" />} /> : <ActionButton icon={<Trash2 className="w-4 h-4" />} color="text-red-500" />}
          </div>
        )}
        {isPending && <ActionButton icon={<MoreVertical className="w-4 h-4" />} />}
      </div>
    </div>
  );
}

function ActionButton({ icon, color = "text-slate-600" }: any) {
  return (
    <button className={`p-2 hover:bg-slate-200 rounded-md transition-colors ${color}`}>
      {icon}
    </button>
  );
}

function PaginationButton({ label, icon, active }: any) {
  return (
    <button className={`w-10 h-10 flex items-center justify-center rounded-lg border border-slate-100 transition-all
      ${active ? 'bg-[#006a2d] text-white shadow-md' : 'bg-white hover:bg-slate-100 text-slate-600'}`}>
      {label || icon}
    </button>
  );
}