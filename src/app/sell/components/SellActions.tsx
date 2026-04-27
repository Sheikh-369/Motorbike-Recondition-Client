import React from 'react';

interface SellActionsProps {
  step: number;
  onNext: () => void;
  onBack: () => void;
}

export default function SellActions({ step, onNext, onBack }: SellActionsProps) {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-zinc-200 mt-20 gap-8">
      {/* Label Section: Centers on mobile, left-aligned on desktop */}
      <div className="text-center md:text-left">
        <p className="text-sm text-zinc-500 font-medium italic">
          <span className="font-black text-zinc-900 uppercase not-italic mr-2">
            {step === 3 ? "Final Step:" : "Next Step:"}
          </span> 
          <span className="block sm:inline">
            {step === 1 ? "Documentation & History" : step === 2 ? "Review & Submit" : "Broadcast to Network"}
          </span>
        </p>
      </div>
      
      {/* Button Group: Stacks on mobile, side-by-side on desktop */}
      <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
        {step > 1 && (
          <button 
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto px-10 py-5 rounded-xl text-zinc-600 font-black text-xs uppercase tracking-widest bg-zinc-100 hover:bg-zinc-200 transition-colors order-2 sm:order-1"
          >
            Back
          </button>
        )}
        
        <button 
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white px-12 py-5 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[0.98] active:scale-95 transition-all shadow-xl shadow-green-900/10 order-1 sm:order-2"
        >
          {step === 3 ? "Submit Listing" : "Continue"}
        </button>
      </div>
    </footer>
  );
}