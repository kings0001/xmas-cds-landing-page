"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative w-full h-180 md:h-200 bg-[#020617] overflow-hidden font-normal
        md:bg-[url('/giftboxes.svg')]
        md:bg-no-repeat 
        md:bg-cover 
        md:bg-center
      "
    >
      <div className="absolute -top-50 left-2/5 h-100 w-100 blur-3xl rounded-full bg-[#1C4ED1]">
        {" "}
      </div>
      {/* NOISE OVERLAY */}
      <Image
        src="/noise.svg"
        alt="Noise overlay"
        fill
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 md:opacity-2"
        style={{ zIndex: 10 }}
      />

      {/* CONTENT WRAPPER */}
      <div className="relative z-20 mx-auto px-6 lg:px-16 pt-20 lg:pt-28 flex justify-start items-center h-full ">
        <div className="w-full  text-center md:text-left">
          {/* HEADLINE */}
          <h1
            className="
              text-white text-5xl md:text-5xl font-bold leading-[1.05]  tracking-normal md:tracking-tight
              md:max-w-[43%] w-full
            "
          >
             Every Brand <br className="flex md:hidden" /> Gives <br className="hidden md:flex" />
            Gifts.<br className="flex md:hidden" /> Only A Few <br className="hidden" />
            Stay<br className="hidden md:flex" /> <span className="text-[#2F6BFF]">Remembered.</span>
          </h1>

          {/* SUBTEXT */}
          <p
            className="
              text-gray-300 mt-5 text-base md:text-lg leading-relaxed md:leading-[1.55] md:max-w-[43%] w-full"
          >
            This Christmas, Don’t Settle For Forgettable Hampers Or Rice Bags.
            Choose Gifts That Speak Long After The Season. Gifts That Live On
            Desks, In Hands, And In Hearts.
          </p>

          {/* CTA BUTTON */}
          <div className="mt-7 flex justify-center md:justify-start">
            <div className="relative">
              <button
                className="px-8 py-2.5 rounded-full bg-[#2F6BFF] text-white font-medium text-base
                 shadow-[0_0_20px_rgba(47,107,255,0.45)]
                hover:bg-[#2958d9]
                transition
              "
              >
                Start Your Order
              </button>

              <div className=" ">
                <Image
                  src="/cursor.svg"
                  alt="cursor icon"
                  width={10}
                  height={10}
                  className="object-contain w-8 h-8 md:w-8 md:h-8 absolute -bottom-5 -right-7 animate-bounce"
                />
              </div>
            </div>
          </div>

          <div
            className=" relative flex justify-center md:justify-start gap-6 mt-30 md:mt-40 
            text-[#D4D4D4] text-sm md:text-xl border-t pt-4 md:px-28 border-[#D4D4D4C7] md:max-w-[53%]
            "
          >
            <div>
              <Image
                src="/small-gift.svg"
                alt="Small Gift Placeholder"
                width={50}
                height={50}
                className="absolute bottom-2 md:-bottom-2 -left-5 md:left-0 w-15 md:w-25 h-auto pointer-events-none "
              />
            </div>


            <div className=" flex items-center gap-10 md:gap-20">
              <span className="cursor-pointer hover:text-white transition">
                Mugs
              </span>
              <span className="cursor-pointer hover:text-white transition">
                Notebooks
              </span>
              <span className="cursor-pointer hover:text-white transition">
                Shirts
              </span>
              <span className="cursor-pointer hover:text-white transition">
                Etc.
              </span>
            </div>
          </div>
          

          <Image
            src="/ribbons.svg"
            alt="ribbons decoration"
            width={120}
            height={120}
            className="hidden md:block absolute -bottom-20 left-0  pointer-events-none w-40 h-auto "
          />
          
        </div>
      </div>
    </section>
  );
}
