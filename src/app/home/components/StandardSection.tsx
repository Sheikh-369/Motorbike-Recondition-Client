import Image from "next/image";

export default function StandardSection() {
  const steps = [
    { 
      icon: "verified", 
      title: "Master Tech Review", 
      desc: "Engine compression, fluid analysis, and electrical mapping by certified master technicians." 
    },
    { 
      icon: "build_circle", 
      title: "Precision Restoration", 
      desc: "Only OEM components are used to restore performance to factory specifications or better." 
    },
    { 
      icon: "shutter_speed", 
      title: "Dynamometer Verification", 
      desc: "Each bike is dyno-tested to ensure the power delivery curve is smooth and within tolerances." 
    },
  ];

  return (
    /* We use the hex code #060e20 directly to ensure it renders even if your tailwind config is missing the token */
    <section className="bg-[#060e20] py-32 rounded-t-[2.5rem] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        
        {/* Left Side: Visuals */}
        <div className="relative">
          {/* Decorative Blur Effect from your sample */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#006a2d]/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 aspect-square overflow-hidden rounded-xl shadow-2xl">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrKYYjFLyGeKGtp6jUdkzso-EaylEk4U4n1doMr4Kldgf_0G2h80wyVRmdFE-NLeoSOWP9k2jN2ZYVhC8JyuzSswmPLXBeP0qf2JT4t8Iiknl4fV97XqVdR0MLkGbn0PLPN8qE_8sZPtiBUMsdxXCjZ2uxTXOshpLRkVDMJTu8yWrhoErggxuSI9TdSCZN3WLeAnbH9G2oVGPqAtdLw-VO7whr1dYI_5yTa1kD0EAZ566lXkzLTRd8Dg9tjkonwVQAnlcX2rkZAmy9" 
              alt="Mechanic inspecting engine" 
              fill 
              className="object-cover"
            />
          </div>

          {/* Inspection Points Badge */}
          <div className="absolute -bottom-10 -right-10 bg-[#006a2d] p-12 rounded-xl z-20 hidden md:block shadow-2xl">
            <span className="text-5xl font-[900] text-[#ceffd0] font-headline italic block leading-none tracking-tighter">
              100+
            </span>
            <p className="text-[#6bff8f] text-xs font-bold mt-2 uppercase tracking-[0.2em] font-label">
              Inspection Points
            </p>
          </div>
        </div>

        {/* Right Side: Content */}
        <div>
          {/* The "Big" Title with tight tracking */}
          <h2 className="text-white text-[clamp(2.5rem,5.5vw,4.25rem)] font-[900] font-headline mb-8 leading-[0.9] tracking-[-0.05em] lg:whitespace-nowrap">
            The Moto Standard.
          </h2>
          
          <p className="text-[#959cb5] text-lg mb-12 leading-relaxed max-w-xl font-body">
            We don't just sell motorcycles; we certify legacies. Every machine enters a meticulous reconditioning phase where technical precision meets passion.
          </p>

          <div className="space-y-10">
            {steps.map((step) => (
              <div key={step.title} className="flex gap-6 items-start group">
                <div className="w-12 h-12 rounded-md bg-[#005d26] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[#6bff8f] text-2xl">
                    {step.icon}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-2 font-headline tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-[#959cb5] text-sm leading-relaxed max-w-md font-body">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}