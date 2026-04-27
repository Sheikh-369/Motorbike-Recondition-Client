export default function Footer() {
  return (
    <footer className="w-full rounded-t-[2rem] bg-zinc-50 dark:bg-zinc-900 mt-24 border-t border-zinc-200/50 dark:border-zinc-800">
      <div className="max-w-[1920px] mx-auto px-6 md:px-16 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
          
          {/* Brand Section */}
          <div className="w-full md:w-auto">
            <div className="text-xl font-black text-zinc-900 dark:text-zinc-50 font-headline uppercase mb-4 tracking-tighter">
              MOTO KINETIC
            </div>
            <p className="text-zinc-500 font-body text-xs md:text-sm uppercase tracking-[0.2em] leading-loose">
              © 2024 MOTO KINETIC.<br className="md:hidden" /> Precision Engineered.
            </p>
          </div>

          {/* Navigation Links - Centered on mobile, Right-aligned on desktop */}
          <div className="w-full md:w-auto flex flex-wrap gap-x-8 gap-y-4 md:gap-x-12">
            {["Terms", "Privacy", "Support", "Contact"].map((item) => (
              <a 
                key={item} 
                className="text-zinc-500 hover:text-[#006a2d] dark:hover:text-[#6bff8f] transition-all text-xs md:text-sm uppercase tracking-widest font-bold" 
                href="#"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Social/Utility Icons */}
          <div className="flex gap-6 w-full md:w-auto justify-start md:justify-end border-t border-zinc-200 md:border-none pt-8 md:pt-0">
            {["public", "verified_user", "motorcycle"].map((icon) => (
              <span 
                key={icon} 
                className="material-symbols-outlined text-zinc-400 cursor-pointer hover:text-[#006a2d] transition-colors text-2xl"
              >
                {icon}
              </span>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}