"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className=" 
    fixed 
      top-0 
      left-0
      z-50
      w-full 
      h-[80px] 
      flex items-center 
      justify-between
      px-4 md:px-16 
      bg-[#040B37]
    ">
      
      {/* LEFT — LOGO */}
      <div className="flex items-center">
        <Image
          src="/logo.svg"
          alt="CDS Logo"
          width={54}
          height={54}
          className="w-[60px] h-auto"
        />
      </div>

      {/* CENTER NAV — hidden on mobile */}
      <div className="hidden md:flex items-center gap-[40px] text-white/80 text-sm md:text-base">
        <a href="#" className="hover:text-white/100 transition">Our Story</a>
        <a href="#" className="hover:text-white/100 transition">Gift Packs</a>
        <a href="#" className="hover:text-white/100 transition">Why Choose Us</a>
        <a href="#" className="hover:text-white/100 transition">Contact</a>
      </div>

      {/* CTA BUTTON — visible both desktop + mobile */}
      <button
        className="
          text-white text-[14px]
          border border-white
          rounded-full
          px-6 py-2
          hover:bg-white/10 transition
        "
      >
        Start Your Order
      </button>
    </nav>
  );
}
