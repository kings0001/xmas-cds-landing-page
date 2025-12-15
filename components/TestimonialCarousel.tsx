"use client";

import React, { useState, useRef, useEffect } from "react";

type Testimonial = {
  id: number;
  brand: string;
  brandLogo: string; // placeholder path
  avatar: string; // placeholder path
  name: string;
  role: string;
  stars: number;
  text: string;
};

const DATA: Testimonial[] = [
  {
    id: 1,
    brand: "Alexius Press",
    brandLogo: "/alexius.svg",
    avatar: "/ayo.svg",
    name: "Ayo B",
    role: "Brand Manager (Lagos)",
    stars: 5,
    text: "CDS Space Turned Our Corporate Gifting Into A Branding Experience — Our Mugs Still Sit On Client Desks Months Later.",
  },
  // duplicate sample items for carousel
  {
    ...{
      id: 2,
      brand: "Alexius Press",
      brandLogo: "/alexius.svg",
      avatar: "/ayo.svg",
      name: "Ayo B",
      role: "Brand Manager (Lagos)",
      stars: 5,
      text: "CDS Space Turned Our Corporate Gifting Into A Branding Experience — Our Mugs Still Sit On Client Desks Months Later.",
    },
  },
  {
    ...{
      id: 3,
      brand: "Alexius Press",
      brandLogo: "/alexius.svg",
      avatar: "/ayo.svg",
      name: "Ayo B",
      role: "Brand Manager (Lagos)",
      stars: 5,
      text: "CDS Space Turned Our Corporate Gifting Into A Branding Experience — Our Mugs Still Sit On Client Desks Months Later.",
    },
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const total = DATA.length;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 5000);
    return () => clearInterval(id);
  }, [total]);

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }
  function next() {
    setIndex((i) => (i + 1) % total);
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.touches[0].clientX;
  }
  function onTouchEnd() {
    if (touchStartX.current == null || touchEndX.current == null) return;
    const dx = touchStartX.current - touchEndX.current;
    if (Math.abs(dx) > 40) {
      if (dx > 0) next();
      else prev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  }

  return (
    <section className="w-full py-16 relative overflow-hidden bg-[url('/testimonial-bg.png')] bg-no-repeat bg-center bg-cover">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-sm md:text-base font-semibold mb-8">
          WHAT PEOPLE SAY
        </h2>

        {/* Carousel viewport */}
        <div className="relative">
          <div
            ref={trackRef}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            className="flex items-stretch transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {DATA.map((t) => (
              <div key={t.id} className="w-full flex-shrink-0 px-3 md:px-6">
                <div className="relative bg-gradient-to-b from-[#040B37] to-transparent rounded-2xl md:rounded-4xl p-6 md:p-10 shadow-[0_10px_30px_rgba(8,18,58,0.6)]">
                  {/* dotted overlay (placeholder card background) */}
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      backgroundImage: `url('/card-bg.svg')`,
                      backgroundSize: "cover",
                      mixBlendMode: "multiply",
                      opacity: 0.36,
                    }}
                  />

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    {/* left: brand + avatar */}
                    <div className="flex flex-col justify-between gap-4 items-start">
                      <div className="flex items-center gap-4">
                        <img
                          src={t.brandLogo}
                          alt="brand"
                          className="h-6 w-6 object-contain"
                        />
                        <div>
                          <p className="text-sm text-white font-semibold">
                            {t.brand}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-6 flex items-center gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={t.avatar}
                            alt={t.name}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white">
                              {t.name}
                            </p>
                            <p className="text-xs text-white/60">{t.role}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* middle: card content */}
                    <div className="md:col-span-2">
                      <div className="bg-[#040B37] rounded-xl p-6 md:p-8">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            {Array.from({ length: t.stars }).map((_, i) => (
                              <svg
                                key={i}
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="gold"
                                xmlns="http://www.w3.org/2000/svg"
                                className="inline-block"
                              >
                                <path d="M12 .587l3.668 7.431L24 9.75l-6 5.843L19.335 24 12 20.012 4.665 24 6 15.593 0 9.75l8.332-1.732L12 .587z" />
                              </svg>
                            ))}
                          </div>
                        </div>

                        <p className="text-sm md:text-base text-white leading-relaxed mb-6">
                          {t.text}
                        </p>

                        <div className="w-full flex items-end justify-end">
                          <button className="md:hidden bg-white text-[#061135] px-4 py-2 rounded-full text-sm font-medium">
                            Place Order
                          </button>

                          <button className="hidden md:inline-block bg-white text-[#061135] px-4 py-2 rounded-full text-sm  font-medium">
                            Place Order
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* pagination controls (centered) */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={prev}
              aria-label="previous"
              className="h-10 w-10 flex items-center justify-center rounded-full bg-white/90 shadow-lg"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="#0b2a6a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="next"
              className="h-10 w-10 flex items-center justify-center rounded-full bg-white/90 shadow-lg"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 6l6 6-6 6"
                  stroke="#0b2a6a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
