"use client";

import Image from "next/image";
export default function Hero2() {
  return (
    <section className="relative w-full flex
     items-center bg-white overflow-hidden min-h-screen ">
      
      {/* =========== DESKTOP IMAGE (ABSOLUTE) =========== */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[70%] pointer-events-none">
        <div className="relative w-full h-full">
          <Image
            src="/combined-gift-artwork.svg"
            alt="Gift box artwork"
            fill
            className="object-contain object-right "
            priority
          />
        </div>
      </div>

      {/* =========== MAIN CONTENT =========== */}
      <div
        className="
          relative z-20
          flex flex-col md:flex-row
          items-start
          justify-between
          gap-12 md:gap-0
          px-4 md:px-16 py-8
        "
      >
        {/* =========== LEFT TEXT =========== */}
        <div className="md:w-2/3 text-left">
          <h1
            className="
              font-semibold text-black leading-[1.05]
              text-5xl md:text-5xl
            "
          >
            The best gifts <br />
            don’t expire, <br />
            <span className="text-[#2F6BFF]">they echo.</span>
          </h1>

          <p className="mt-5 text-base md:text-lg text-black leading-normal 
          md:w-[75%]">
            Every December, Companies Spend Millions Sending Out Gifts That
            Fade Before January. The Rice Finishes. The Drinks Are Gone. The
            Memory Disappears.
          </p>

          <p className="mt-7 text-base md:text-lg text-black leading-normal md:w-[85%]">
            But Somewhere, In Another Office… A Mug Still Warms A Hand. A
            Notebook Still Opens To Your Logo. A Shirt Still Walks Into New
            Meetings, Carrying Your Story.
          </p>

          <div className="mt-7 md:mt-8 flex justify-start">
            <button
              className="
                w-full md:w-auto
                px-8 md:px-8 py-3 rounded-full bg-[#2F6BFF] text-white text-[15px]
                font-medium shadow-[0_8px_30px_rgba(47,107,255,0.25)]
                hover:bg-[#2554d6] transition block 
              "
            >
              Start Your Order
            </button>
          </div>
        </div>

        {/* =========== MOBILE IMAGE (FLEX COL) =========== */}
        {/* Mobile image: small and centered under the CTA */}
        <div className="md:hidden w-full flex justify-center items-center ">
          <Image
            src="/combined-gift-artwork2.svg"
            alt="Gift box artwork"
            width={380}
            height={420}
            className="object-cover w-full max-w-full"
            priority
          />
        </div>
      </div>
    </section>
  );
}
