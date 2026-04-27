"use client";

interface SidebarProps {
  filters: {
    minPrice: number;
    maxPrice: number;
    brands: string[];
    type: string;
  };
  setFilters: React.Dispatch<React.SetStateAction<any>>;
}

export default function Sidebar({ filters, setFilters }: SidebarProps) {
  
  const handleBrandToggle = (brand: string) => {
    const updatedBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    
    setFilters({ ...filters, brands: updatedBrands });
  };

  const handleTypeToggle = (type: string) => {
    setFilters({ ...filters, type: filters.type === type ? "" : type });
  };

  return (
    <div className="lg:bg-surface-container-low lg:p-8 lg:rounded-xl lg:sticky lg:top-36 lg:max-h-[80vh] lg:overflow-y-auto">
      {/* Desktop Header - Hidden on Mobile */}
      <div className="hidden lg:flex items-center justify-between mb-8">
        <span className="font-headline font-bold text-xl tracking-tight text-zinc-800">Refine</span>
        <span className="material-symbols-outlined text-[#006a2d]">tune</span>
      </div>

      {/* Filter Rows Wrapper */}
      <div className="flex flex-col gap-4 lg:gap-0">
        
        {/* Row 1: Architecture (Horizontal scroll on mobile, Vertical on PC) */}
        <div className="lg:mb-10">
          <label className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Architecture</label>
          <div className="flex flex-nowrap lg:flex-wrap gap-2 overflow-x-auto lg:overflow-visible no-scrollbar pb-1 lg:pb-0">
            {['Superbike', 'Naked', 'Adventure'].map(type => (
              <button 
                key={type}
                type="button"
                onClick={() => handleTypeToggle(type)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${filters.type === type ? 'bg-[#dbe4ff] text-[#006a2d]' : 'bg-zinc-100 text-zinc-500'}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Manufacturers (Horizontal scroll on mobile, Vertical list on PC) */}
        <div className="lg:mb-10">
          <label className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Manufacturer</label>
          <div className="flex flex-nowrap lg:flex-col gap-2 lg:gap-3 overflow-x-auto lg:overflow-visible no-scrollbar pb-1 lg:pb-0">
            {['Ducati', 'BMW', 'Kawasaki', 'Yamaha', 'Honda', 'Triumph'].map((brand) => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-none text-[#006a2d] focus:ring-transparent bg-[#f0f3ff] cursor-pointer"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                />
                <span className={`text-sm font-medium transition-colors whitespace-nowrap ${filters.brands.includes(brand) ? 'text-[#006a2d]' : 'text-zinc-700'}`}>
                  {brand}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Inputs - Stays at bottom for both */}
        <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:w-full lg:mb-10">
          <label className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Price Range</label>
          <div className="flex items-center gap-2 w-full lg:flex-row">
             <input 
              className="w-full bg-[#f0f3ff] rounded-full lg:rounded-md p-2.5 lg:p-3 text-xs outline-none border-none" 
              placeholder="Min $" 
              type="number"
              onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) || 0 })} 
            />
            <div className="w-4 h-px bg-zinc-200 flex-shrink-0"></div>
            <input 
              className="w-full bg-[#f0f3ff] rounded-full lg:rounded-md p-2.5 lg:p-3 text-xs outline-none border-none" 
              placeholder="Max $" 
              type="number"
              onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) || 100000 })} 
            />
          </div>
        </div>
      </div>

      {/* Desktop Only Live Indicator */}
      <div className="hidden lg:flex pt-6 border-t border-zinc-100 items-center justify-center gap-2">
         <div className="w-1.5 h-1.5 rounded-full bg-[#006a2d] animate-pulse"></div>
         <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Live Results</p>
      </div>
    </div>
  );
}