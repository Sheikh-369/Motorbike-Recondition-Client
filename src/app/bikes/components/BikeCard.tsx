import Link from "next/link";

interface BikeProps {
  id: string | number; // Added id to interface
  name: string;
  price: string;
  year: number;
  engine: string;
  mileage: string;
  weight: string;
  condition: string;
  image: string;
  isNew?: boolean;
}

export default function BikeCard({ id, name, price, year, engine, mileage, weight, condition, image, isNew }: BikeProps) {
  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden p-4 shadow-sm border border-zinc-100 w-full">
      {/* Image Container */}
      <div className="relative h-64 rounded-[2rem] overflow-hidden mb-8">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-zinc-200/80 backdrop-blur-sm text-zinc-700 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">Certified</span>
          {isNew && (
            <span className="bg-[#006a2d] text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">New Entry</span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 pb-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-headline font-extrabold text-zinc-800 leading-tight max-w-[200px]">{name}</h3>
          <span className="text-2xl font-headline font-black text-zinc-800">{price}</span>
        </div>
        <p className="text-[#006a2d] font-bold text-sm mb-8">{year} • Engineering Masterpiece</p>

        {/* Spec Grid */}
        <div className="grid grid-cols-2 gap-px rounded-[1.5rem] overflow-hidden mb-8 bg-zinc-50 border border-zinc-50">
          <div className="bg-[#f0f3ff] p-5 flex flex-col gap-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Engine</span>
            <span className="font-bold text-zinc-800 text-sm">{engine}</span>
          </div>
          <div className="bg-[#f0f3ff] p-5 flex flex-col gap-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Mileage</span>
            <span className="font-bold text-zinc-800 text-sm">{mileage}</span>
          </div>
          <div className="bg-[#f0f3ff] p-5 flex flex-col gap-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Condition</span>
            <span className="font-bold text-zinc-800 text-sm">{condition}</span>
          </div>
          <div className="bg-[#f0f3ff] p-5 flex flex-col gap-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Weight</span>
            <span className="font-bold text-zinc-800 text-sm">{weight}</span>
          </div>
        </div>

        {/* Redirection Link */}
        <Link href={`/bikes/${id}`} className="block w-full">
          <button className="w-full py-4 bg-[#dbe4ff] text-[#006a2d] font-bold rounded-xl hover:bg-[#ccd9ff] transition-colors text-sm">
            View Technical Specifications
          </button>
        </Link>
      </div>
    </div>
  );
}