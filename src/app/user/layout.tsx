"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const userMenuItems = [
  { icon: 'grid_view', label: 'My Journey', path: '/user' },
  { icon: 'motorcycle', label: 'Explore Bikes', path: '/explore' },
  { icon: 'calendar_month', label: 'Reservations', path: '/my-bookings' },
  { icon: 'favorite', label: 'Wishlist', path: '/favorites' },
  { icon: 'account_balance_wallet', label: 'Payments', path: '/billing' },
];

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#f6f6ff] text-[#272e42] antialiased">
      {/* Sidebar - Identical to Admin for consistency */}
      <aside className="w-64 flex flex-col p-6 gap-4 bg-zinc-50 dark:bg-zinc-900 rounded-r-[3rem] h-screen sticky top-0 shrink-0 border-r border-zinc-100">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 rounded-full bg-[#006a2d] flex items-center justify-center text-white shadow-md">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              speed
            </span>
          </div>
          <div>
            <h1 className="text-lg font-black text-zinc-900 dark:text-zinc-50 font-headline leading-none">The Cycle</h1>
            <p className="font-manrope uppercase tracking-widest text-[0.6875rem] font-bold text-zinc-500">Member Hub</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {userMenuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.label}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-[1.5rem] transition-all duration-300 ${
                  isActive 
                  ? 'bg-[#006a2d] text-white shadow-lg translate-x-1' 
                  : 'text-zinc-500 hover:bg-zinc-200'
                }`}
              >
                <span 
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span className="font-manrope uppercase tracking-widest text-[0.6875rem] font-bold">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="p-4 bg-white rounded-2xl border border-zinc-100 shadow-sm">
             <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Loyalty Tier</p>
             <p className="text-sm font-black text-[#006a2d]">Elite Rider</p>
          </div>
          <Link 
            href="/login" 
            className="flex items-center gap-3 px-4 py-3 text-zinc-500 hover:bg-zinc-200 rounded-[1.5rem] transition-all"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-manrope uppercase tracking-widest text-[0.6875rem] font-bold">Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header - Matching Admin UI */}
        <header className="h-20 bg-white/70 backdrop-blur-xl flex justify-between items-center px-8 shadow-sm shrink-0 z-50">
          <div className="flex items-center gap-8">
            <div className="text-2xl font-black italic tracking-tighter text-[#006a2d] font-headline">The Precision Cycle</div>
            <nav className="hidden lg:flex items-center gap-6">
              {['Market', 'Routes', 'Community', 'Support'].map((link, i) => (
                <Link 
                  key={link} 
                  href={`/${link.toLowerCase()}`} 
                  className="text-zinc-500 hover:text-[#006a2d] pb-1 font-manrope tracking-tight font-bold transition-all"
                >
                  {link}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button className="p-2 hover:bg-zinc-100 rounded-xl transition-all">
                <span className="material-symbols-outlined text-zinc-600">notifications</span>
              </button>
              <button className="p-2 hover:bg-zinc-100 rounded-xl transition-all">
                <span className="material-symbols-outlined text-zinc-600">favorite</span>
              </button>
            </div>
            {/* User Profile Action */}
            <div className="flex items-center gap-3 pl-4 border-l border-zinc-100">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-zinc-900 leading-none">Zunaid Ahmed</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase">Verified</p>
              </div>
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#6bff8f] shadow-md">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQJfRlMU8oZM2R_uziJdc0Aeh9KMvyR4nuxXk9q_y9TXoBz2YRbQWpd9V0nfngtmWhRd8aAtNc8efOGQD3SXKVqjgIJPWPGmSH3NQ9PYr62UGIvLHaQQM_eNA6U-uY3xcPcmqrivXKZQ0MNd6jsPqE_wONLAsMuyM3pU4DM8cNbaEqx5QpXSRZclZq6LqbU9PmlEuwshsuE8yn2pb185inA9TE8_izUMjdqc7fuhjxbwxfZ3ivCrI6W5hqa9qBgh7mvzqLmHwwGYAi" 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#f6f6ff]">
          <div className="p-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}