export default function SellProgress({ step, total, label }: { step: number; total: number; label: string }) {
  const percentage = (step / total) * 100;
  
  return (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-6 max-w-md">
        <span className="text-xs font-bold tracking-[0.2em] text-green-700 uppercase">
          Step 0{step} / 0{total}
        </span>
        <span className="text-sm font-medium text-zinc-500 font-headline uppercase italic">
          {label} {/* Now dynamic */}
        </span>
      </div>
      <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#006a2d] to-[#6bff8f] transition-all duration-700 ease-out" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}