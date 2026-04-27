"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Bikes", href: "/bikes" },
    { name: "Services", href: "/services" },
    { name: "Sell", href: "/sell" },
    { name: "About", href: "/about" },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-[100] bg-white/70 backdrop-blur-xl shadow-[0px_20px_40px_rgba(39,46,66,0.06)]">
        <nav className="flex justify-between items-center px-6 md:px-12 py-5 max-w-[1920px] mx-auto">
          
          {/* Logo */}
          <Link
            href="/"
            className="text-xl md:text-2xl font-black tracking-tighter text-zinc-900 font-headline uppercase shrink-0"
          >
            MOTO KINETIC
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`${
                    isActive
                      ? "text-green-700 font-bold border-b-2 border-green-600"
                      : "text-zinc-600 font-medium hover:text-green-600"
                  } transition-colors duration-300 font-headline tracking-tight py-1 text-sm lg:text-base`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-6">
            
            {/* Search */}
            <button className="material-symbols-outlined text-zinc-800 hover:text-green-600 transition-colors p-2">
              search
            </button>

            {/* Sign In */}
            <button className="hidden sm:block bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white px-6 md:px-8 py-2.5 rounded-md font-bold text-sm tracking-tight hover:scale-95 transition-all">
              Sign In
            </button>

            {/* ✅ FIXED: Hamburger (force hidden on md and up) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center material-symbols-outlined text-zinc-900 p-2 select-none md:!hidden"
            >
              {isOpen ? "close" : "menu"}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <div
          className={`
            fixed inset-x-0 top-[72px] bg-white border-t border-zinc-100 shadow-xl 
            transition-all duration-300 ease-in-out md:hidden z-[101]
            ${
              isOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-full opacity-0 pointer-events-none"
            }
          `}
        >
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`text-xl font-headline font-bold uppercase italic tracking-tighter ${
                  pathname === link.href
                    ? "text-green-600"
                    : "text-zinc-800"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <button className="sm:hidden w-full bg-gradient-to-r from-[#006a2d] to-[#6bff8f] text-white py-4 rounded-xl font-black uppercase tracking-widest text-sm">
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[90] md:hidden"
          onClick={closeMenu}
        />
      )}
    </>
  );
}