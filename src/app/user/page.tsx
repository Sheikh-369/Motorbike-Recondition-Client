"use client";

import React from 'react';
import { 
  Compass, 
  Heart, 
  Clock, 
  MapPin, 
  ChevronRight, 
  CalendarDays,
  Zap,
  ArrowUpRight
} from 'lucide-react';

const myReservations = [
  { id: 'RES-99', model: 'Ducati Panigale V4 S', date: 'Oct 28 - Oct 30', location: 'Brooklyn Hub', status: 'Confirmed' },
  { id: 'RES-104', model: 'BMW S1000RR', date: 'Nov 12 - Nov 15', location: 'Manhattan Garage', status: 'Pending' },
];

export default function UserDashboardPage() {
  return (
    <div className="space-y-10">
      {/* Dynamic Header */}
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#6bff8f] text-[#006a2d] text-[10px] font-black uppercase tracking-widest rounded-full">
              Elite Rider
            </span>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Member since 2024</span>
          </div>
          <h1 className="text-[56px] font-black text-zinc-900 leading-[0.9] tracking-tight font-headline">
            The Road <br /> <span className="text-[#006a2d]">Awaits You.</span>
          </h1>
        </div>
        
        <div className="bg-white p-4 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center gap-6">
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Reward Balance</p>
            <p className="text-xl font-black text-zinc-900">1,250 <span className="text-[#006a2d] font-bold text-sm">pts</span></p>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#f6f6ff] flex items-center justify-center text-[#006a2d]">
            <Zap className="w-6 h-6 fill-current" />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Main Section: Current Bookings */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h3 className="text-xl font-black text-zinc-800 font-headline">Upcoming Rides</h3>
            <button className="text-[11px] font-bold text-[#006a2d] uppercase tracking-widest flex items-center gap-1 hover:opacity-70 transition-all">
              Full History <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-4">
            {myReservations.map((ride) => (
              <div key={ride.id} className="bg-white rounded-[2.5rem] border border-zinc-100 p-6 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl hover:shadow-[#006a2d]/5 transition-all duration-500">
                <div className="w-full md:w-56 h-36 rounded-[1.5rem] bg-zinc-100 overflow-hidden relative shrink-0">
                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <img 
                    src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=400&h=300" 
                    alt={ride.model} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                   <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[9px] font-black uppercase shadow-sm">
                    {ride.status}
                   </div>
                </div>
                
                <div className="flex-1 space-y-3">
                  <h4 className="text-2xl font-black text-zinc-900 tracking-tight">{ride.model}</h4>
                  <div className="flex flex-wrap gap-5 text-zinc-400">
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-tight">
                      <CalendarDays className="w-4 h-4 text-[#006a2d]" /> {ride.date}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-tight">
                      <MapPin className="w-4 h-4 text-[#006a2d]" /> {ride.location}
                    </div>
                  </div>
                </div>

                <button className="w-full md:w-auto px-10 py-4 bg-zinc-900 text-white rounded-[1.5rem] font-bold text-[10px] uppercase tracking-widest hover:bg-[#006a2d] transition-all duration-300 shadow-lg shadow-zinc-200">
                  Manage Ride
                </button>
              </div>
            ))}
          </div>

          {/* Quick Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {['Sport', 'Cruiser', 'Adventure', 'Urban'].map((cat) => (
              <button key={cat} className="p-6 bg-white border border-zinc-100 rounded-[2rem] flex flex-col items-center gap-4 hover:border-[#006a2d] hover:-translate-y-1 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-[#6bff8f] group-hover:text-[#006a2d] transition-all">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar: Personal Insights */}
        <div className="space-y-8">
          
          {/* Wishlist Card */}
          <div className="bg-zinc-900 rounded-[3rem] p-8 text-white relative overflow-hidden group">
             <div className="relative z-10">
                <div className="flex justify-between items-center mb-10">
                  <Heart className="w-6 h-6 text-[#6bff8f] fill-[#6bff8f]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Dream Garage</span>
                </div>
                <h4 className="text-3xl font-black mb-3 font-headline leading-tight">Your Next <br /> Target</h4>
                <p className="text-xs text-zinc-400 mb-8 leading-relaxed max-w-[200px]">3 machines are waiting for your next precision ride.</p>
                
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-zinc-900 bg-zinc-800 overflow-hidden shadow-xl">
                        <img src="https://images.unsplash.com/photo-1622185135505-2d795003994a?w=100" alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <button className="w-12 h-12 rounded-full border-2 border-zinc-700 flex items-center justify-center hover:bg-[#006a2d] hover:border-[#006a2d] transition-all">
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
             </div>
             <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#006a2d]/20 rounded-full blur-[80px]" />
          </div>

          {/* Timeline / Activity */}
          <div className="bg-white rounded-[3rem] p-8 border border-zinc-100 shadow-sm">
             <div className="flex items-center gap-3 mb-8">
                <Clock className="w-5 h-5 text-[#006a2d]" />
                <h4 className="font-black text-zinc-800 uppercase tracking-widest text-[10px]">Recent Activity</h4>
             </div>
             <div className="space-y-8 relative">
                {/* Vertical Line */}
                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-zinc-50" />
                
                <div className="relative pl-8">
                   <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-white bg-[#6bff8f] shadow-sm" />
                   <p className="text-[11px] font-black text-zinc-900 uppercase">Ride Confirmed</p>
                   <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight">Today • 10:24 AM</p>
                   <p className="text-xs text-zinc-500 mt-1">Ducati Panigale V4 S</p>
                </div>

                <div className="relative pl-8 opacity-50">
                   <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-white bg-zinc-200" />
                   <p className="text-[11px] font-black text-zinc-900 uppercase">Payment Success</p>
                   <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight">Oct 24 • 02:15 PM</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}