"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface CategoryItem {
  title: string;
  img: string;
  list: string[];
}

const items: CategoryItem[] = [
  {
    title: "Lifestyle & Apparel",
    img: "/hoodie.svg",
    list: ["Branded T-shirts", "Hoodies", "Tote bags", "Caps", "Employee kits"],
  },
  {
    title: "Executive Desk Essentials",
    img: "/desk.svg",
    list: ["Luxury notebooks", "Signature pens", "Custom mugs", "Premium calendars"],
  },
  {
    title: "Luxury Gift Boxes",
    img: "/giftbox2.svg",
    list: ["Curated premium boxes", "Personalized cards", "Nationwide delivery support"],
  },
];

export default function FeaturedCategories() {
  const [active, setActive] = useState(1);
  const len = items.length;

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % len);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Desktop indices
  const leftIndex = (active - 1 + len) % len;
  const centerIndex = active;
  const rightIndex = (active + 1) % len;
  const cardOrder = [leftIndex, centerIndex, rightIndex];

  return (
    <section className="w-full py-14 bg-white px-4 sm:px-6 lg:px-20">

      {/* TITLE */}
      <h2 className="text-center text-black font-semibold md:text-lg tracking-wide mb-10">
        FEATURED GIFT CATEGORIES
      </h2>

      {/* ================= DESKTOP CAROUSEL ================= */}
      <div className="hidden md:flex justify-center items-center gap-2 overflow-hidden scrollbar-hide">
        {cardOrder.map((itemIndex, position) => {
          const item = items[itemIndex];
          const isCenter = position === 1;
          const isEdgeCard = position !== 1;

          return (
            <div
              key={position}
              className={`
                relative rounded-3xl overflow-hidden shadow-xl 
                flex flex-col p-4 
                ${isCenter ? "w-90 h-[470px]" : "w-80 h-[440px]"}
              `}
              style={{ backgroundColor: "#010625" }}
            >
              {/* BACKGROUND IMAGE */}
              <div
                className="absolute inset-0 bg-cover bg-bottom z-0"
                style={{ backgroundImage: `url(${item.img})` }}
              ></div>

              {isEdgeCard && <div className="absolute inset-0 bg-[#010625]/60 z-0"></div>}
              {isCenter && <div className="absolute inset-0 bg-[#010625]/80 z-0"></div>}

              {/* IMAGE */}
              <div className="relative rounded-3xl overflow-hidden w-full h-56 md:h-56 min-h-56">
                <Image src={item.img} alt={item.title} fill className="object-cover" />

                {isEdgeCard && <div className="absolute inset-0 bg-[#1A1B1E]/50" />}
                {isCenter && <div className="absolute inset-0 bg-[#1A1B1E]/10" />}
              </div>

              {/* CONTENT */}
              <div className="relative p-0 sm:p-6 text-white rounded-b-2xl flex-1 flex flex-col">
                <h3 className="font-semibold text-lg mb-2 sm:mb-3">{item.title}</h3>

                <ul className="text-sm space-y-1 opacity-90">
                  {item.list.map((line, j) => (
                    <li key={j}>• {line}</li>
                  ))}
                </ul>
              </div>

              {/* BORDER */}
              <div className="absolute inset-2 rounded-2xl border-2 border-[#FFFFFF]/40 pointer-events-none"></div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP PAGINATION */}
      <div className="hidden md:flex justify-center gap-2 mt-6">
        {items.map((_, i) => (
          <span
            key={i}
            className={`
              w-3 h-3 rounded-full transition-all 
              ${active === i ? "bg-[#040B37] scale-110" : "bg-gray-300"}
            `}
          />
        ))}
      </div>

      {/* ================= MOBILE CAROUSEL ================= */}
      <div className="md:hidden w-full">
        
        <div className="flex flex-col items-center overflow-hidden">
          {/* ACTIVE CARD */}
          <div
            className="relative w-80 h-[460px] rounded-3xl overflow-hidden shadow-xl p-4"
            style={{ backgroundColor: "#010625" }}
          >
            {/* BACKGROUND IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-bottom z-0"
              style={{ backgroundImage: `url(${items[active].img})` }}
            ></div>

            <div className="absolute inset-0 bg-[#010625]/80 z-0"></div>

            {/* IMAGE */}
            <div className="relative rounded-3xl overflow-hidden w-full h-56 min-h-56">
              <Image
                src={items[active].img}
                alt={items[active].title}
                fill
                className="object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="relative p-4 text-white flex-1 flex flex-col">
              <h3 className="font-semibold text-lg mb-2">{items[active].title}</h3>

              <ul className="text-sm space-y-1 opacity-90">
                {items[active].list.map((line: string, j: number) => (
                  <li key={j}>• {line}</li>
                ))}
              </ul>
            </div>

            {/* BORDER */}
            <div className="absolute inset-2 rounded-2xl border-2 border-[#FFFFFF]/40 pointer-events-none"></div>
          </div>
        </div>

        {/* MOBILE PAGINATION */}
        <div className="flex justify-center gap-2 mt-6">
          {items.map((_, i) => (
            <span
              key={i}
              className={`
                w-3 h-3 rounded-full transition-all 
                ${active === i ? "bg-[#040B37] scale-110" : "bg-gray-300"}
              `}
            />
          ))}
        </div>

      </div>

    </section>
  );
}
