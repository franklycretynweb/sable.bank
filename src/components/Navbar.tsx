"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent py-4 md:py-5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="w-[150px] relative z-50">
            <a href="#" className="text-white font-bold text-[28px] tracking-tight leading-none">
              sable.
            </a>
          </div>

          {/* Desktop Nav - Centered */}
          <div className="hidden md:flex items-center justify-center gap-10">
            {[
              { name: "KREDYT", dot: true },
              { name: "KONTO", dot: false },
              { name: "APLIKACJA", dot: false },
              { name: "WIĘCEJ +", dot: false }
            ].map((item) => (
              <a
                key={item.name}
                href="#"
                className="relative text-[11px] text-white/50 hover:text-white transition-colors duration-200 font-semibold tracking-[0.2em] uppercase"
              >
                {item.name}
                {item.dot && (
                  <span className="absolute -top-[2px] -right-[8px] w-[4px] h-[4px] bg-[#ff3b30] rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex justify-end w-[150px]">
            <a
              href="#"
              className="bg-white text-black text-[11px] font-bold tracking-[0.1em] px-5 py-2.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              OTWÓRZ KONTO
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/50 p-2 relative z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              ) : (
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-0 left-0 right-0 h-screen bg-[#0a0a0a] pt-24 px-6 pb-5 flex flex-col gap-6 z-40">
          {["KREDYT", "KONTO", "APLIKACJA", "WIĘCEJ +"].map((item) => (
            <a key={item} href="#" className="text-[14px] text-white/50 hover:text-white font-semibold tracking-[0.1em] uppercase">{item}</a>
          ))}
          <a href="#" className="bg-white text-black text-[12px] font-bold tracking-[0.1em] px-6 py-3 rounded-full text-center mt-6">
            OTWÓRZ KONTO
          </a>
        </div>
      )}
    </nav>
  );
}
