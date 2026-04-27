import Image from "next/image";

interface BikeProps {
  category: string;
  name: string;
  price: string;
  displacement: string;
  performance: string;
  imageSrc: string;
}

export default function GalleryCard({ category, name, price, displacement, performance, imageSrc }: BikeProps) {
  return (
    <div className="bg-white rounded-[2.5rem] p-6 shadow-sm hover:shadow-xl transition-all duration-500 border border-transparent hover:border-surface-container">
      {/* Image Container with high rounding */}
      <div className="aspect-[4/3] overflow-hidden rounded-[2rem] mb-6 relative bg-surface-container-low">
        <Image 
          src={imageSrc} 
          alt={name} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-700" 
        />
      </div>

      {/* Title and Price Row */}
      <div className="px-2">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#006a2d] uppercase">
              {category}
            </span>
            <h3 className="text-[1.25rem] font-bold text-on-surface mt-1 font-headline">
              {name}
            </h3>
          </div>
          <p className="text-[1.25rem] font-black text-on-surface">
            {price}
          </p>
        </div>

        {/* Specs Row */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="bg-[#f0f4ff] p-4 rounded-2xl">
            <p className="text-[9px] text-[#535b71] font-bold uppercase tracking-tighter mb-1">
              Displacement
            </p>
            <p className="text-base font-bold text-[#272e42]">
              {displacement}
            </p>
          </div>
          <div className="bg-[#f0f4ff] p-4 rounded-2xl">
            <p className="text-[9px] text-[#535b71] font-bold uppercase tracking-tighter mb-1">
              Performance
            </p>
            <p className="text-base font-bold text-[#272e42]">
              {performance}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}