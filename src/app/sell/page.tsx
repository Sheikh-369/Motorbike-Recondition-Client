'use client';

import React, { useState } from 'react';
// Corrected import paths based on your previous message
import IdentityForm from "./components/IdentityForm";
import SellActions from "./components/SellActions";
import SellHeader from "./components/SellHeader";
import SellingStrategy from "./components/SellingStrategy";
import SellProgress from "./components/SellProgress";
import VisualCatalog from "./components/VisualCatalog";
import ServiceLedger from "./components/ServiceLedger"; 
import ReviewListing from './components/ReviewListing';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
// Added a placeholder for Step 3 to prevent errors if step becomes 3

export default function SellPage() {
  const [step, setStep] = useState(1);

  // Logic to determine the sub-label for the progress bar
  const getStepLabel = () => {
    switch (step) {
      case 1: return "Motorcycle Identity";
      case 2: return "Service Ledger";
      case 3: return "Final Review";
      default: return "";
    }
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="bg-[#f6f6ff] font-body text-[#272e42] antialiased">
        <Navbar/>
        <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto relative min-h-screen">
      
      {/* Background Accent - Mechanical Texture */}
      <div className="fixed bottom-0 right-0 w-1/3 h-2/3 -z-10 pointer-events-none opacity-10">
        <img 
          alt="Motorcycle Detail" 
          className="w-full h-full object-cover rounded-tl-full grayscale" 
          src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80"
        />
      </div>

      {/* Progress Component with Dynamic Label */}
      <SellProgress 
        step={step} 
        total={3} 
        label={getStepLabel()} 
      />
      
      {/* Dynamic Header based on Step */}
      <SellHeader 
        title={step === 1 ? "Bring your machine to life." : step === 2 ? "Prove the pedigree." : "Verify & Deploy."}
        description={
          step === 1 
            ? "Precision starts with details. Provide the core specifications of your motorcycle to begin the valuation and listing process." 
            : step === 2 
            ? "A machine's value is in its history. Upload your maintenance and ownership records to verify the build."
            : "Review your technical specs and visual assets before publishing to the Moto Kinetic network."
        }
      />

      <div className="space-y-24">
        {/* Step 1: Initial Discovery */}
        {step === 1 && (
          <>
            <IdentityForm />
            <VisualCatalog />
            <SellingStrategy />
          </>
        )}

        {/* Step 2: Documentation */}
        {step === 2 && (
          <ServiceLedger />
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <ReviewListing />
        )}

        {/* Global Action Bar */}
        <SellActions 
          step={step} 
          onNext={nextStep} 
          onBack={prevStep} 
        />
      </div>
    </main>
    <Footer/>
    </div>
    
  );
}